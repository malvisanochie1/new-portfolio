import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
  type Material,
  type Object3D,
  type Texture,
} from 'three';
import type { Station, StationScreen } from '../journey.types';
import { createGateGeometry, createScreenGeometry, createSlabGeometry } from './geometry';
import { blendStops, STATION_SPACING, stationZ, walkPosition } from './path';

const MIST = new Color('#e6ecf2');
const GATE_SPACING = STATION_SPACING / 2;
const DUST_COUNT = 160;
const SLOW_FRAME_MS = 26;
/** The mist closes in once the walk starts, so the next stop never competes with the text. */
const FOG_AT_ENTRANCE = 36;
const FOG_ON_THE_WALK = 25;

interface Slab {
  group: Group;
  baseY: number;
  phase: number;
}

export interface World {
  setProgress: (progress: number) => void;
  setPointer: (x: number, y: number) => void;
  setActive: (isActive: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

/** Builds the walk. Throws if the device cannot provide WebGL, so the caller can fall back. */
export function createWorld(canvas: HTMLCanvasElement, stations: Station[]): World {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 90);
  const loader = new TextureLoader();
  const textures: Texture[] = [];
  const slabs: Slab[] = [];

  const tone = MIST.clone();
  const accentNow = new Color(stations[0].accent);
  scene.background = tone;
  const fog = new Fog(tone, 9, FOG_AT_ENTRANCE);
  scene.fog = fog;
  scene.add(new HemisphereLight('#ffffff', '#c3cedb', 2.5));
  const sun = new DirectionalLight('#ffffff', 1.5);
  sun.position.set(4, 9, 6);
  scene.add(sun);

  const gateMaterial = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
  const lightMaterial = new MeshBasicMaterial({ color: accentNow, toneMapped: false });
  const phoneMaterial = new MeshStandardMaterial({
    color: '#10182a',
    roughness: 0.32,
    metalness: 0.4,
  });
  const panelMaterial = new MeshStandardMaterial({ color: '#fbfcfd', roughness: 0.4 });

  const world = new Group();
  const reflection = new Group();
  reflection.scale.y = -1;
  scene.add(world, reflection);

  /** Adds an object above the floor and its mirror image below it. */
  function addMirrored(object: Object3D): Object3D {
    const mirrored = object.clone();
    world.add(object);
    reflection.add(mirrored);
    return mirrored;
  }

  const gateGeometry = createGateGeometry(11, 6.6, 0.3, 0.45);
  const lightGeometry = createGateGeometry(10.36, 6.28, 0.035, 0.03);
  const corridorEnd = stationZ(stations.length);
  const gates: Object3D[] = [];
  for (let z = -2.4; z > corridorEnd - GATE_SPACING * 3; z -= GATE_SPACING) {
    const gate = new Group();
    gate.add(new Mesh(gateGeometry, gateMaterial), new Mesh(lightGeometry, lightMaterial));
    gate.position.z = z;
    gates.push(gate, addMirrored(gate));
  }

  function createSlab(screen: StationScreen): Group {
    const isPhone = screen.frame === 'phone';
    const aspect = screen.width / screen.height;
    const height = isPhone ? 3.3 : Math.min(3.6, 4.5 / aspect);
    const width = height * aspect;
    const margin = isPhone ? 0.075 : 0.05;
    const radius = isPhone ? 0.26 : 0.1;

    const texture = loader.load(screen.src);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    textures.push(texture);

    const body = new Mesh(
      createSlabGeometry(width + margin * 2, height + margin * 2, radius + margin, 0.09),
      isPhone ? phoneMaterial : panelMaterial,
    );
    const face = new Mesh(
      createScreenGeometry(width, height, radius),
      new MeshBasicMaterial({ map: texture, toneMapped: false }),
    );
    face.position.z = 0.072;
    const slab = new Group();
    slab.add(body, face);
    return slab;
  }

  const stationGroups = stations.map((station, index) => {
    const side = index % 2 === 0 ? 1 : -1;
    const group = new Group();
    const mirrored = new Group();
    for (const parent of [group, mirrored]) parent.position.z = stationZ(index);

    station.screens.forEach((screen, order) => {
      const slab = createSlab(screen);
      const isLone = station.screens.length === 1;
      const isPhonePair = station.screens.every((item) => item.frame === 'phone');
      const isBehind = isPhonePair && order === 1;
      const baseY = order === 0 ? 2.5 : isPhonePair ? 2.2 : 1.85;
      const offset = isPhonePair ? [-0.8, 0.95][order] : [-0.1, 1.42][order];
      slab.position.set(isLone ? 0 : offset * side, baseY, isBehind ? -0.7 : order * 0.8);
      slab.rotation.y = -0.3 * side;
      if (order === 1 && !isPhonePair) slab.scale.setScalar(0.78);
      const twin = slab.clone();
      group.add(slab);
      mirrored.add(twin);
      const phase = index * 1.7 + order * 1.1;
      slabs.push({ group: slab, baseY, phase }, { group: twin, baseY, phase });
    });
    world.add(group);
    reflection.add(mirrored);
    return { group, mirrored, side };
  });

  const floorMaterial = new MeshBasicMaterial({ color: tone, transparent: true, opacity: 0.8 });
  const floor = new Mesh(new PlaneGeometry(120, 220), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -70;
  scene.add(floor);
  reflection.renderOrder = -1;

  const dustPositions = new Float32Array(DUST_COUNT * 3);
  for (let index = 0; index < DUST_COUNT; index += 1) {
    dustPositions[index * 3] = (Math.random() - 0.5) * 15;
    dustPositions[index * 3 + 1] = Math.random() * 6.5;
    dustPositions[index * 3 + 2] = 2 + Math.random() * (corridorEnd - 10);
  }
  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute('position', new BufferAttribute(dustPositions, 3));
  const dustMaterial = new PointsMaterial({
    color: '#ffffff',
    size: 0.045,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const dust = new Points(dustGeometry, dustMaterial);
  scene.add(dust);

  const accents = stations.map((station) => new Color(station.accent));
  const pointer = { x: 0, y: 0, easedX: 0, easedY: 0 };
  let targetProgress = 0;
  let easedProgress = 0;
  let isActive = false;
  let isPortrait = false;
  let pixelRatio = 1;
  let frameId = 0;
  let startedAt = 0;
  let lastFrameAt = 0;
  let slowFrames = 0;
  let cameraStops: number[] = [];
  let swayStops: number[] = [];

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    isPortrait = width / height < 0.9;
    pixelRatio = Math.min(window.devicePixelRatio, isPortrait ? 1.6 : 1.75);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = isPortrait ? 52 : 42;
    camera.updateProjectionMatrix();

    const distance = isPortrait ? 9.6 : 7.6;
    cameraStops = [4, ...stations.map((_, index) => stationZ(index) + distance), corridorEnd + 5];
    swayStops = [
      isPortrait ? 0 : -1.5,
      ...stationGroups.map(({ side }) => (isPortrait ? 0 : side * -0.35)),
      0,
    ];
    for (const gate of gates) gate.scale.set(isPortrait ? 0.6 : 1.84, isPortrait ? 1.3 : 1.12, 1);
    for (const { group, mirrored, side } of stationGroups) {
      const offset = isPortrait ? 0 : side * Math.min(2.05, camera.aspect * 1.18);
      const lift = isPortrait ? 2 : 0;
      group.position.x = offset;
      mirrored.position.x = offset;
      group.position.y = lift;
      mirrored.position.y = lift;
      group.scale.setScalar(isPortrait ? 0.84 : 1);
      mirrored.scale.setScalar(isPortrait ? 0.84 : 1);
    }
  }

  function updateTone(position: number, blend: number) {
    const nearest = Math.min(accents.length - 1, Math.max(0, Math.round(position) - 1));
    accentNow.lerp(accents[nearest], blend);
    const strength = Math.min(1, position) * 0.13;
    tone.copy(MIST).lerp(accentNow, strength);
    lightMaterial.color.copy(accentNow);
    floorMaterial.color.copy(tone);
    fog.color.copy(tone);
    fog.far = FOG_AT_ENTRANCE + (FOG_ON_THE_WALK - FOG_AT_ENTRANCE) * Math.min(1, position);
  }

  /** Lowers the resolution on devices that cannot keep up, instead of dropping frames. */
  function protectFrameRate(elapsed: number) {
    slowFrames = elapsed > SLOW_FRAME_MS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames < 45 || pixelRatio <= 0.9) return;
    slowFrames = 0;
    pixelRatio = Math.max(0.9, pixelRatio * 0.8);
    renderer.setPixelRatio(pixelRatio);
  }

  function renderFrame(now: number) {
    frameId = requestAnimationFrame(renderFrame);
    if (!startedAt) startedAt = now;
    const elapsed = Math.min(100, now - (lastFrameAt || now));
    lastFrameAt = now;
    if (elapsed > 0 && elapsed < 100) protectFrameRate(elapsed);

    const time = now / 1000;
    const follow = 1 - Math.exp(-elapsed / 190);
    easedProgress += (targetProgress - easedProgress) * follow;
    pointer.easedX += (pointer.x - pointer.easedX) * follow * 0.5;
    pointer.easedY += (pointer.y - pointer.easedY) * follow * 0.5;

    const position = walkPosition(easedProgress);
    const arrival = 1 - Math.pow(1 - Math.min(1, (now - startedAt) / 3200), 4);
    camera.position.set(
      blendStops(swayStops, position) + pointer.easedX * 0.32,
      2.45 - pointer.easedY * 0.16,
      blendStops(cameraStops, position) + (1 - arrival) * 7,
    );
    camera.lookAt(blendStops(swayStops, position) * 0.4, 2.45, camera.position.z - 10);

    for (const slab of slabs) {
      slab.group.position.y = slab.baseY + Math.sin(time * 0.55 + slab.phase) * 0.055;
    }
    dust.position.y = Math.sin(time * 0.12) * 0.35;
    updateTone(position, follow * 0.7);
    renderer.render(scene, camera);
  }

  resize();

  return {
    setProgress(progress) {
      targetProgress = progress;
    },
    setPointer(x, y) {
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
      cancelAnimationFrame(frameId);
      scene.traverse((object) => {
        if (!(object instanceof Mesh || object instanceof Points)) return;
        object.geometry.dispose();
        (object.material as Material).dispose();
      });
      textures.forEach((texture) => texture.dispose());
      renderer.dispose();
    },
  };
}
