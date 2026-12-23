import { ExtrudeGeometry, Shape, ShapeGeometry, type BufferGeometry } from 'three';

function roundedRect(width: number, height: number, radius: number): Shape {
  const x = width / 2;
  const y = height / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return shape;
}

/** A flat face whose texture coordinates run from 0 to 1. */
export function createFace(width: number, height: number, radius: number): BufferGeometry {
  const geometry = new ShapeGeometry(roundedRect(width, height, radius), 20);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let index = 0; index < position.count; index += 1) {
    uv.setXY(index, position.getX(index) / width + 0.5, position.getY(index) / height + 0.5);
  }
  return geometry;
}

/** A plate centred on its own depth. Material 0 is the faces, material 1 the edge. */
export function createPlate(
  width: number,
  height: number,
  radius: number,
  depth: number,
  bevel: number,
): BufferGeometry {
  const inset = bevel;
  const geometry = new ExtrudeGeometry(
    roundedRect(width - inset * 2, height - inset * 2, radius - inset),
    {
      depth: depth - bevel * 2,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 4,
      curveSegments: 28,
    },
  );
  geometry.translate(0, 0, -(depth - bevel * 2) / 2);
  return geometry;
}
