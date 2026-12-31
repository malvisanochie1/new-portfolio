import {
  AdditiveBlending,
  Color,
  CylinderGeometry,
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
  TorusGeometry,
  Vector3,
  WebGLRenderer,
  type Texture,
} from 'three';
import type { MotionMode } from '../motion-mode';
import type { LabelPosition, LayerKind, StackPose, StackScreen } from '../stack.types';
import { createArtwork, createGlow, createSheen } from './artwork';
import { createBand, createFace, createPill, createPlate } from './shapes';
import { createOrb } from './orb';
import { createStudio } from './studio';

const HEIGHT = 4.4;
const LANDSCAPE_WIDTH = 5.4;
const PLATE_DEPTH = 0.085;
const PLATE_GAP = 0.045;
const BODY_DEPTH = 0.15;
const BAND = 0.045;
const OPEN_GAP = 1.02;
const BEZEL = 0.085;
const SLOW_FRAME_MS = 27;
const MAX_PIXEL_RATIO = 1.8;
const MAX_PIXEL_RATIO_LIGHT = 1.4;
/** How long a phone keeps drawing after the last change, so every easing can finish. */
const REST_AFTER_MS = 1600;
/** The glass world's radius, measured in device scales. */
const ORB_RADIUS = 3.4;

export interface StackSceneOptions {
  screens: StackScreen[];
  layers: LayerKind[];
  /** Width divided by height of the screen images. */
  aspect: number;
  motion?: MotionMode;
  /** Saves power on phones: fewer pixels, and no drawing while nothing changes. */
  isLight?: boolean;
  onLabels?: (labels: LabelPosition[], open: number) => void;
}

export interface StackScene {
  setPose: (pose: StackPose) => void;
  /** Skips the easing, for the first frame and for still pictures. */
  settle: () => void;
  setPointer: (x: number, y: number) => void;
  /** Turns the device by hand. Distances are fractions of the window. */
  drag: (x: number, y: number) => void;
  release: () => void;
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
  { screens, layers: kinds, aspect, motion = 'full', isLight = false, onLabels }: StackSceneOptions,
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
    const texture = loader.load(screen.src, () => wake());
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

  const isWide = aspect > 1;
  const titanium = new MeshStandardMaterial({
    color: '#4b4e57',
    metalness: 1,
    roughness: 0.34,
    envMap: studio,
    envMapIntensity: 0.95,
  });
  const blackGlass = new MeshPhysicalMaterial({
    color: '#030305',
    roughness: 0.06,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMap: studio,
    envMapIntensity: 0.5,
  });
  const backGlass = new MeshPhysicalMaterial({
    color: '#1d1f24',
    metalness: 0.25,
    roughness: 0.42,
    clearcoat: 0.6,
    clearcoatRoughness: 0.3,
    envMap: studio,
    envMapIntensity: 0.9,
  });

  const body = new Group();
  const front = BODY_DEPTH / 2;
  // A titanium band, with black glass across the front and frosted glass on the back.
  body.add(new Mesh(createBand(outerWidth, outerHeight, outerRadius, BAND, BODY_DEPTH), titanium));
  const glassFace = createFace(
    outerWidth - BAND * 0.9,
    outerHeight - BAND * 0.9,
    outerRadius - BAND * 0.45,
  );
  const frontGlass = new Mesh(glassFace, blackGlass);
  frontGlass.position.z = front - 0.012;
  const back = new Mesh(glassFace, backGlass);
  back.position.z = -front + 0.012;
  back.rotation.y = Math.PI;
  body.add(frontGlass, back);

  const screenMaterial = new MeshBasicMaterial({ map: maps[0], toneMapped: false });
  const screenFace = new Mesh(createFace(width, height, radius), screenMaterial);
  screenFace.position.z = front - 0.008;
  body.add(screenFace);

  if (!isWide) {
    const cutout = new Mesh(
      createPill(width * 0.28, height * 0.03),
      new MeshBasicMaterial({ color: '#050506' }),
    );
    cutout.position.set(0, height / 2 - height * 0.036, front - 0.006);
    body.add(cutout);
  }

  // A light that slides across the glass as the device turns, like a reflection in a window.
  const sheenTexture = createSheen();
  const sheenMaterial = new MeshBasicMaterial({
    map: sheenTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    blending: AdditiveBlending,
    opacity: 0.13,
  });
  const sheen = new Mesh(createFace(width, height, radius), sheenMaterial);
  sheen.position.z = front - 0.004;
  body.add(sheen);

  // Side buttons, so the outline reads as a real phone from any angle.
  const buttons = isWide
    ? [{ side: 1, y: outerHeight * 0.34, length: 0.5 }]
    : [
        { side: -1, y: outerHeight * 0.3, length: 0.2 },
        { side: -1, y: outerHeight * 0.17, length: 0.42 },
        { side: -1, y: outerHeight * 0.03, length: 0.42 },
        { side: 1, y: outerHeight * 0.2, length: 0.62 },
      ];
  for (const button of buttons) {
    const key = new Mesh(
      createPlate(0.05, button.length, 0.022, BODY_DEPTH * 0.42, 0.01),
      titanium,
    );
    key.position.set(button.side * (outerWidth / 2 + 0.006), button.y, 0);
    body.add(key);
  }

  // The camera island on the back, seen when the device spins between projects.
  const island = new Group();
  const islandSize = Math.min(outerWidth, outerHeight) * (isWide ? 0.2 : 0.44);
  island.add(
    new Mesh(createPlate(islandSize, islandSize, islandSize * 0.27, 0.03, 0.01), backGlass),
  );
  const lensRadius = islandSize * 0.17;
  const lensSpots = isWide
    ? [[0, 0]]
    : [
        [-0.22, 0.22],
        [-0.22, -0.22],
        [0.22, 0],
      ];
  const lensGeometry = new CylinderGeometry(lensRadius, lensRadius, 0.03, 40);
  const ringGeometry = new TorusGeometry(lensRadius * 1.04, lensRadius * 0.1, 12, 48);
  for (const [x, y] of lensSpots) {
    const lens = new Mesh(lensGeometry, blackGlass);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x * islandSize, y * islandSize, -0.012);
    const ring = new Mesh(ringGeometry, titanium);
    ring.position.set(x * islandSize, y * islandSize, -0.01);
    island.add(lens, ring);
  }
  island.position.set(
    outerWidth / 2 - islandSize / 2 - outerWidth * 0.07,
    outerHeight / 2 - islandSize / 2 - outerWidth * 0.07,
    -front - 0.005,
  );
  body.add(island);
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
    orb: 0,
  };
  const current: StackPose = { ...target };
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  const spin = { yaw: 0, pitch: 0, speed: 0, isHeld: false };
  const orb = createOrb(studio);
  scene.add(orb.group);
  const anchor = new Vector3();
  const white = new Color('#ffffff');
  const tint = new Color();
  let shownScreen = 0;
  let isActive = false;
  let frameId = 0;
  let lastFrameAt = 0;
  let slowFrames = 0;
  let pixelRatio = 1;
  let awakeUntil = 0;
  let isAsleep = false;
  let screenLevel = 1;
  let drawnWidth = 0;
  let drawnHeight = 0;

  /** Without spins, the screen dims and wakes again to hide the moment its picture changes. */
  function getScreenDip(): number {
    if (motion !== 'gentle') return 1;
    const fromChange = Math.abs(current.screen - Math.floor(current.screen) - 0.5);
    return MathUtils.smoothstep(fromChange, 0.02, 0.3);
  }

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
    screenLevel += (dim - screenLevel) * ease;
    screenMaterial.color.setScalar(screenLevel * getScreenDip());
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
      MathUtils.lerp(current.turn, 0, recline) + spin.yaw * current.orb,
      MathUtils.lerp(-0.03, 0.62, recline),
      'XYZ',
    );
    tilt.rotation.set(pointer.easedY * 0.12 + spin.pitch * current.orb, pointer.easedX * 0.2, 0);
    sheenTexture.offset.x = device.rotation.y * 0.55 + pointer.easedX * 0.25 + 0.2;
    const driftAmount = motion !== 'full' ? 0 : isLight ? current.orb : 1;
    const drift = Math.sin(time * 0.7) * 0.045 * driftAmount;
    tilt.position.set(current.x, current.y + drift, 0);
    tilt.scale.setScalar(current.scale);
    orb.group.position.copy(tilt.position);
    orb.group.rotation.y = spin.yaw * 0.4 * current.orb;
    orb.update(current.scale * ORB_RADIUS, current.orb, motion === 'gentle' ? 0 : time, accent);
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
    for (const key of ['open', 'recline', 'turn', 'x', 'y', 'scale', 'screen', 'orb'] as const) {
      current[key] += (target[key] - current[key]) * ease;
    }
    pointer.easedX += (pointer.x - pointer.easedX) * ease * 0.6;
    pointer.easedY += (pointer.y - pointer.easedY) * ease * 0.6;
    showScreen(Math.round(current.screen));
    accent.lerp(accents[MathUtils.clamp(Math.round(current.screen), 0, accents.length - 1)], ease);
    if (spin.isHeld) return;
    // Let go, the device keeps turning for a moment, then levels itself.
    spin.yaw += spin.speed;
    spin.speed *= 0.94;
    spin.pitch -= spin.pitch * ease * 0.5;
    if (Math.abs(spin.speed) < 0.0004)
      spin.yaw = Math.atan2(Math.sin(spin.yaw), Math.cos(spin.yaw));
  }

  /** Lowers the resolution on devices that cannot keep up, instead of dropping frames. */
  function protectFrameRate(elapsed: number) {
    slowFrames = elapsed > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames < 40 || pixelRatio <= 0.85) return;
    slowFrames = 0;
    pixelRatio = Math.max(0.85, pixelRatio * 0.8);
    renderer.setPixelRatio(pixelRatio);
  }

  function canRest(now: number): boolean {
    const isGlassWorldTurning = motion === 'full' && current.orb > 0.01;
    return isLight && now > awakeUntil && !isGlassWorldTurning && !spin.isHeld;
  }

  function wake() {
    awakeUntil = performance.now() + REST_AFTER_MS;
    if (!isActive || !isAsleep) return;
    isAsleep = false;
    lastFrameAt = 0;
    frameId = requestAnimationFrame(renderFrame);
  }

  function renderFrame(now: number) {
    isAsleep = canRest(now);
    if (isActive && !isAsleep) frameId = requestAnimationFrame(renderFrame);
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
    // A phone reports a new window size each time its address bar moves. The canvas is the same.
    if (isLight && clientWidth === drawnWidth && clientHeight === drawnHeight) return;
    drawnWidth = clientWidth;
    drawnHeight = clientHeight;
    pixelRatio = Math.min(
      window.devicePixelRatio,
      isLight ? MAX_PIXEL_RATIO_LIGHT : MAX_PIXEL_RATIO,
    );
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    wake();
  }
  resize();

  return {
    setPose(pose) {
      Object.assign(target, pose);
      wake();
    },
    settle() {
      Object.assign(current, target);
      wake();
      plates.forEach((plate, index) => {
        plate.light = target.focus < 0 || target.focus === index + 1 ? 1 : 0.16;
      });
      accent.copy(accents[MathUtils.clamp(Math.round(target.screen), 0, accents.length - 1)]);
    },
    setPointer(x, y) {
      if (motion !== 'full') return;
      pointer.x = x;
      pointer.y = y;
    },
    drag(x, y) {
      if (motion === 'still') return;
      wake();
      spin.isHeld = true;
      spin.speed = x * 3.4;
      spin.yaw += spin.speed;
      spin.pitch = MathUtils.clamp(spin.pitch + y * 1.8, -0.55, 0.55);
    },
    release() {
      spin.isHeld = false;
      wake();
    },
    setActive(nextActive) {
      if (nextActive === isActive) return;
      isActive = nextActive;
      lastFrameAt = 0;
      isAsleep = false;
      awakeUntil = performance.now() + REST_AFTER_MS;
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
      [...maps, ...artworks.values(), glowTexture, sheenTexture, studio].forEach((item) =>
        item?.dispose(),
      );
      orb.dispose();
      renderer.dispose();
    },
  };
}
