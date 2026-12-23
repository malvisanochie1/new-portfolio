import {
  AdditiveBlending,
  Color,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
  type Texture,
} from 'three';
import type { LabelPosition, LayerKind, StackPose, StackScreen } from '../stack.types';
import { createArtwork, createGlow } from './artwork';
import { createFace, createPlate } from './shapes';
import { createStudio } from './studio';

const HEIGHT = 4.4;
const LANDSCAPE_WIDTH = 5.4;
const PLATE_DEPTH = 0.085;
const PLATE_GAP = 0.045;
const BODY_DEPTH = 0.13;
const OPEN_GAP = 1.02;
const BEZEL = 0.075;
const SLOW_FRAME_MS = 27;

export interface StackSceneOptions {
  screens: StackScreen[];
  layers: LayerKind[];
  /** Width divided by height of the screen images. */
  aspect: number;
  /** Holds the device still, for visitors who ask for less motion. */
  isStill?: boolean;
  onLabels?: (labels: LabelPosition[], open: number) => void;
}

export interface StackScene {
  setPose: (pose: StackPose) => void;
  /** Skips the easing, for the first frame and for still pictures. */
  settle: () => void;
  setPointer: (x: number, y: number) => void;
  setActive: (isActive: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

interface Layer {
  group: Group;
  face: MeshPhysicalMaterial;
  edge: MeshBasicMaterial;
  art: MeshBasicMaterial;
  glow: MeshBasicMaterial;
  light: number;
}

export function createStackScene(
  canvas: HTMLCanvasElement,
  { screens, layers: kinds, aspect, isStill = false, onLabels }: StackSceneOptions,
): StackScene {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const studio = createStudio(renderer);
  const camera = new PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.z = 13;

  const width = aspect > 1 ? LANDSCAPE_WIDTH : HEIGHT * aspect;
  const height = aspect > 1 ? LANDSCAPE_WIDTH / aspect : HEIGHT;
  const radius = aspect > 1 ? 0.2 : 0.34;
  const outerWidth = width + BEZEL * 2;
  const outerHeight = height + BEZEL * 2;
  const outerRadius = radius + BEZEL;

  const loader = new TextureLoader();
  const maps: Texture[] = screens.map((screen) => {
    const texture = loader.load(screen.src);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return texture;
  });
  const accents = screens.map((screen) => new Color(screen.accent));
  const accent = accents[0].clone();

  const device = new Group();
  const tilt = new Group();
  tilt.add(device);
  scene.add(tilt);

  const bodyMaterial = new MeshStandardMaterial({
    color: '#22242a',
    metalness: 1,
    roughness: 0.26,
    envMap: studio,
    envMapIntensity: 1.5,
  });
  const body = new Group();
  const shell = new Mesh(
    createPlate(outerWidth, outerHeight, outerRadius, BODY_DEPTH, 0.028),
    bodyMaterial,
  );
  const screenMaterial = new MeshBasicMaterial({ map: maps[0], toneMapped: false });
  const screenFace = new Mesh(createFace(width, height, radius), screenMaterial);
  screenFace.position.z = BODY_DEPTH / 2 + 0.002;
  const glassMaterial = new MeshPhysicalMaterial({
    color: '#000000',
    roughness: 0.16,
    metalness: 0,
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    envMap: studio,
    envMapIntensity: 0.07,
  });
  const glass = new Mesh(createFace(width, height, radius), glassMaterial);
  glass.position.z = BODY_DEPTH / 2 + 0.006;
  body.add(shell, screenFace, glass);
  device.add(body);

  const plateGeometry = createPlate(outerWidth, outerHeight, outerRadius, PLATE_DEPTH, 0.012);
  const artGeometry = createFace(outerWidth, outerHeight, outerRadius);
  const glowTexture = createGlow(aspect);
  const glowGeometry = new PlaneGeometry(outerWidth * 1.9, outerHeight * 1.6);
  const artworks = new Map<LayerKind, Texture>();

  const plates: Layer[] = kinds.map((kind) => {
    if (!artworks.has(kind)) artworks.set(kind, createArtwork(kind, outerWidth / outerHeight));
    const face = new MeshPhysicalMaterial({
      transparent: true,
      opacity: 0.32,
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMap: studio,
      envMapIntensity: 0.7,
      depthWrite: false,
    });
    const edge = new MeshBasicMaterial({ transparent: true, toneMapped: false });
    const art = new MeshBasicMaterial({
      map: artworks.get(kind),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: AdditiveBlending,
    });
    const glow = new MeshBasicMaterial({
      map: glowTexture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: AdditiveBlending,
    });
    const group = new Group();
    const artFace = new Mesh(artGeometry, art);
    artFace.position.z = PLATE_DEPTH / 2 + 0.004;
    const glowFace = new Mesh(glowGeometry, glow);
    glowFace.position.z = -PLATE_DEPTH;
    group.add(new Mesh(plateGeometry, [face, edge]), artFace, glowFace);
    device.add(group);
    return { group, face, edge, art, glow, light: 1 };
  });

  const target: StackPose = {
    open: 0,
    recline: 0,
    turn: -0.5,
    x: 0,
    y: 0,
    scale: 1,
    focus: -1,
    screen: 0,
  };
  const current: StackPose = { ...target };
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  const anchor = new Vector3();
  const white = new Color('#ffffff');
  const tint = new Color();
  let shownScreen = 0;
  let isActive = false;
  let frameId = 0;
  let lastFrameAt = 0;
  let slowFrames = 0;
  let pixelRatio = 1;

  function placeLayers(ease: number) {
    const count = plates.length;
    const closedStep = PLATE_DEPTH + PLATE_GAP;
    const step = MathUtils.lerp(closedStep, OPEN_GAP, current.open);
    const middle = (count * step) / 2;
    body.position.z = middle + (BODY_DEPTH - PLATE_DEPTH) / 2;
    plates.forEach((plate, index) => {
      const isLit = target.focus < 0 || target.focus === index + 1;
      plate.light += ((isLit ? 1 : 0.16) - plate.light) * ease;
      plate.group.position.z = middle - (index + 1) * step;
      const light = plate.light;
      plate.face.color.copy(tint.copy(accent).lerp(white, 0.16));
      plate.face.opacity = MathUtils.lerp(0.62, 0.1 + light * 0.13, current.open);
      plate.edge.color
        .copy(tint.copy(accent).lerp(white, MathUtils.lerp(0.12, 0.42, current.open)))
        .multiplyScalar(0.4 + light * 0.75);
      plate.edge.opacity = MathUtils.lerp(0.95, 0.35 + light * 0.65, current.open);
      plate.art.color.copy(tint.copy(accent).lerp(white, 0.62));
      plate.art.opacity = current.open * (0.08 + light * 0.72);
      plate.glow.color.copy(accent);
      plate.glow.opacity = MathUtils.lerp(
        index === plates.length - 1 ? 0.42 : 0,
        0.02 + light * 0.15,
        current.open,
      );
    });
    const isScreenLit = target.focus <= 0;
    const dim = MathUtils.lerp(1, isScreenLit ? 1 : 0.34, current.open);
    const level = screenMaterial.color.r + (dim - screenMaterial.color.r) * ease;
    screenMaterial.color.setScalar(level);
  }

  function showScreen(index: number) {
    const bounded = MathUtils.clamp(index, 0, maps.length - 1);
    if (bounded === shownScreen) return;
    shownScreen = bounded;
    screenMaterial.map = maps[bounded];
  }

  function placeDevice(time: number) {
    const { recline } = current;
    device.rotation.set(
      MathUtils.lerp(0.1, -0.98, recline),
      MathUtils.lerp(current.turn, 0, recline),
      MathUtils.lerp(-0.03, 0.62, recline),
      'XYZ',
    );
    tilt.rotation.set(pointer.easedY * 0.12, pointer.easedX * 0.2, 0);
    const drift = isStill ? 0 : Math.sin(time * 0.7) * 0.045;
    tilt.position.set(current.x, current.y + drift, 0);
    tilt.scale.setScalar(current.scale);
  }

  function reportLabels() {
    if (!onLabels) return;
    const rect = { width: canvas.clientWidth, height: canvas.clientHeight };
    const project = (group: Group) => {
      anchor.set(outerWidth / 2, -outerHeight * 0.37, 0);
      group.localToWorld(anchor).project(camera);
      return { x: ((anchor.x + 1) / 2) * rect.width, y: ((1 - anchor.y) / 2) * rect.height };
    };
    onLabels([project(body), ...plates.map((plate) => project(plate.group))], current.open);
  }

  function advance(ease: number) {
    for (const key of ['open', 'recline', 'turn', 'x', 'y', 'scale', 'screen'] as const) {
      current[key] += (target[key] - current[key]) * ease;
    }
    pointer.easedX += (pointer.x - pointer.easedX) * ease * 0.6;
    pointer.easedY += (pointer.y - pointer.easedY) * ease * 0.6;
    showScreen(Math.round(current.screen));
    accent.lerp(accents[MathUtils.clamp(Math.round(current.screen), 0, accents.length - 1)], ease);
  }

  /** Lowers the resolution on devices that cannot keep up, instead of dropping frames. */
  function protectFrameRate(elapsed: number) {
    slowFrames = elapsed > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames < 40 || pixelRatio <= 0.85) return;
    slowFrames = 0;
    pixelRatio = Math.max(0.85, pixelRatio * 0.8);
    renderer.setPixelRatio(pixelRatio);
  }

  function renderFrame(now: number) {
    if (isActive) frameId = requestAnimationFrame(renderFrame);
    const elapsed = Math.min(80, lastFrameAt ? now - lastFrameAt : 16);
    lastFrameAt = now;
    if (elapsed < 80) protectFrameRate(elapsed);
    const ease = 1 - Math.exp(-elapsed / 210);
    advance(ease);
    placeLayers(ease);
    placeDevice(now / 1000);
    scene.updateMatrixWorld();
    reportLabels();
    renderer.render(scene, camera);
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    pixelRatio = Math.min(window.devicePixelRatio, 1.8);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  }
  resize();

  return {
    setPose(pose) {
      Object.assign(target, pose);
    },
    settle() {
      Object.assign(current, target);
      plates.forEach((plate, index) => {
        plate.light = target.focus < 0 || target.focus === index + 1 ? 1 : 0.16;
      });
      accent.copy(accents[MathUtils.clamp(Math.round(target.screen), 0, accents.length - 1)]);
    },
    setPointer(x, y) {
      if (isStill) return;
      pointer.x = x;
      pointer.y = y;
    },
    setActive(nextActive) {
      if (nextActive === isActive) return;
      isActive = nextActive;
      lastFrameAt = 0;
      if (isActive) frameId = requestAnimationFrame(renderFrame);
      else cancelAnimationFrame(frameId);
    },
    resize,
    dispose() {
      isActive = false;
      cancelAnimationFrame(frameId);
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        [object.material].flat().forEach((material) => material.dispose());
      });
      [...maps, ...artworks.values(), glowTexture, studio].forEach((item) => item?.dispose());
      renderer.dispose();
    },
  };
}
