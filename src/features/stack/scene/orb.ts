import {
  AdditiveBlending,
  BackSide,
  CustomBlending,
  OneFactor,
  ZeroFactor,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  Points,
  PointsMaterial,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  type Texture,
} from 'three';

const RIM_VERTEX = `
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-viewPosition.xyz);
  gl_Position = projectionMatrix * viewPosition;
}`;

/** Glass is brightest where it turns away from the eye, so only the rim is drawn. */
const RIM_FRAGMENT = `
uniform vec3 uColor;
uniform float uStrength;
uniform float uPower;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  float facing = abs(dot(normalize(vNormal), normalize(vView)));
  gl_FragColor = vec4(uColor * pow(1.0 - facing, uPower) * uStrength, 1.0);
}`;

/** Adds light without making the canvas opaque, so the page still shows through the glass. */
const LIGHT_ONLY = {
  blending: CustomBlending,
  blendSrc: OneFactor,
  blendDst: OneFactor,
  blendSrcAlpha: ZeroFactor,
  blendDstAlpha: OneFactor,
} as const;

const DUST_COUNT = 110;
const ZOOM = 8;

export interface Orb {
  group: Group;
  /** `amount` is 1 when the orb is seen from outside, and 0 once the visitor is inside it. */
  update: (radius: number, amount: number, time: number, accent: Color) => void;
  dispose: () => void;
}

function createRim(power: number, isInside: boolean): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: RIM_VERTEX,
    fragmentShader: RIM_FRAGMENT,
    uniforms: { uColor: { value: new Color() }, uStrength: { value: 1 }, uPower: { value: power } },
    transparent: true,
    depthWrite: false,
    ...LIGHT_ONLY,
    side: isInside ? BackSide : 0,
  });
}

/** Dust hanging inside the glass. Seeded, so every visitor sees the same sky. */
function createDust(): BufferGeometry {
  const positions = new Float32Array(DUST_COUNT * 3);
  let state = 11;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  for (let index = 0; index < DUST_COUNT; index += 1) {
    const distance = 0.35 + Math.cbrt(random()) * 0.55;
    const angle = random() * Math.PI * 2;
    const lift = random() * 2 - 1;
    const flat = Math.sqrt(1 - lift * lift);
    positions.set(
      [Math.cos(angle) * flat * distance, lift * distance, Math.sin(angle) * flat * distance],
      index * 3,
    );
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  return geometry;
}

/** A glass world around the device: a bright rim, studio reflections, dust and two orbits. */
export function createOrb(studio: Texture): Orb {
  const group = new Group();
  const sphere = new SphereGeometry(1, 72, 48);
  const rim = createRim(3.4, false);
  const depth = createRim(2.2, true);
  const gloss = new MeshPhysicalMaterial({
    color: '#000000',
    roughness: 0.04,
    envMap: studio,
    envMapIntensity: 0.3,
    transparent: true,
    depthWrite: false,
    ...LIGHT_ONLY,
  });
  const back = new Mesh(sphere, depth);
  back.renderOrder = -1;
  const front = new Mesh(sphere, rim);
  front.renderOrder = 10;
  const shine = new Mesh(sphere, gloss);
  shine.renderOrder = 11;

  const dustMaterial = new PointsMaterial({
    size: 0.022,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const dust = new Points(createDust(), dustMaterial);

  const lineMaterial = new MeshBasicMaterial({ transparent: true, depthWrite: false });
  const orbit = new Group();
  orbit.rotation.set(1.22, 0.18, 0);
  const track = new Mesh(new TorusGeometry(1.13, 0.0028, 6, 200), lineMaterial);
  const moon = new Mesh(new SphereGeometry(0.02, 16, 12), lineMaterial);
  moon.position.x = 1.13;
  const turning = new Group();
  turning.add(moon);
  orbit.add(track, turning);
  group.add(back, dust, front, shine, orbit);

  return {
    group,
    update(radius, amount, time, accent) {
      group.visible = amount > 0.004;
      if (!group.visible) return;
      const away = 1 - amount;
      group.scale.setScalar(radius * (1 + away * away * ZOOM));
      const fade = Math.min(1, amount / 0.45);
      rim.uniforms.uColor.value.set('#ffffff').lerp(accent, 0.3);
      rim.uniforms.uStrength.value = 0.8 * fade;
      depth.uniforms.uColor.value.copy(accent);
      depth.uniforms.uStrength.value = 0.14 * fade;
      gloss.opacity = fade;
      dustMaterial.opacity = 0.55 * fade * fade;
      lineMaterial.opacity = 0.45 * fade * fade * fade;
      turning.rotation.z = time * 0.35;
      dust.rotation.y = time * 0.04;
    },
    dispose() {
      group.traverse((object) => {
        if (!(object instanceof Mesh) && !(object instanceof Points)) return;
        object.geometry.dispose();
        [object.material].flat().forEach((material) => material.dispose());
      });
    },
  };
}
