import {
  BoxGeometry,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  Scene,
  type Texture,
  type WebGLRenderer,
} from 'three';

/** Softboxes around the device, as in a product photograph. Their reflections give it its shape. */
const LIGHTS = [
  { position: [0, 7, 2], size: [9, 0.2, 5], strength: 7 },
  { position: [-7, 1.5, 3], size: [0.2, 9, 2.2], strength: 9 },
  { position: [7.5, 0, 0.5], size: [0.2, 8, 1.2], strength: 6 },
  { position: [-3.2, 5.5, 9], size: [5, 2.2, 0.2], strength: 1.6 },
  { position: [0, -7, 0], size: [8, 0.2, 8], strength: 0.5 },
] as const;

export function createStudio(renderer: WebGLRenderer): Texture {
  const room = new Scene();
  const walls = new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: '#0b0c0e' }));
  walls.material.side = 1;
  room.add(walls);
  for (const light of LIGHTS) {
    const [width, height, depth] = light.size;
    const material = new MeshBasicMaterial();
    material.color.setScalar(light.strength);
    const mesh = new Mesh(new BoxGeometry(width, height, depth), material);
    mesh.position.set(light.position[0], light.position[1], light.position[2]);
    room.add(mesh);
  }
  const generator = new PMREMGenerator(renderer);
  const texture = generator.fromScene(room, 0.02).texture;
  generator.dispose();
  room.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.geometry.dispose();
    object.material.dispose();
  });
  return texture;
}
