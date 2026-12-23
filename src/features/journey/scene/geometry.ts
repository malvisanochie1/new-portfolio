import { ExtrudeGeometry, Path, Shape, ShapeGeometry, type BufferGeometry } from 'three';

function traceRoundedRect(path: Path, width: number, height: number, radius: number) {
  const x = -width / 2;
  const y = -height / 2;
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0, false);
  path.lineTo(x + width, y + height - radius);
  path.absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2, false);
  path.lineTo(x + radius, y + height);
  path.absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI, false);
  path.lineTo(x, y + radius);
  path.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, false);
}

/** A flat rounded rectangle whose texture coordinates run from 0 to 1. */
export function createScreenGeometry(
  width: number,
  height: number,
  radius: number,
): BufferGeometry {
  const shape = new Shape();
  traceRoundedRect(shape, width, height, radius);
  const geometry = new ShapeGeometry(shape, 10);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let index = 0; index < position.count; index += 1) {
    uv.setXY(index, position.getX(index) / width + 0.5, position.getY(index) / height + 0.5);
  }
  return geometry;
}

/** A thin slab with softened edges, centred on its own depth. */
export function createSlabGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number,
): BufferGeometry {
  const shape = new Shape();
  traceRoundedRect(shape, width, height, radius);
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function traceArch(path: Path, width: number, height: number, radius: number) {
  const x = width / 2;
  path.moveTo(-x, 0);
  path.lineTo(-x, height - radius);
  path.absarc(-x + radius, height - radius, radius, Math.PI, Math.PI / 2, true);
  path.lineTo(x - radius, height);
  path.absarc(x - radius, height - radius, radius, Math.PI / 2, 0, true);
  path.lineTo(x, 0);
}

/** An open gateway standing on the floor. Its reflection completes it into a ring. */
export function createGateGeometry(
  width: number,
  height: number,
  thickness: number,
  depth: number,
): BufferGeometry {
  const radius = 1.7;
  const shape = new Shape();
  traceArch(shape, width, height, radius);
  const innerX = width / 2 - thickness;
  const innerRadius = radius - thickness;
  const innerTop = height - thickness;
  shape.lineTo(innerX, 0);
  shape.lineTo(innerX, innerTop - innerRadius);
  shape.absarc(innerX - innerRadius, innerTop - innerRadius, innerRadius, 0, Math.PI / 2, false);
  shape.lineTo(-innerX + innerRadius, innerTop);
  shape.absarc(
    -innerX + innerRadius,
    innerTop - innerRadius,
    innerRadius,
    Math.PI / 2,
    Math.PI,
    false,
  );
  shape.lineTo(-innerX, 0);
  const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 24 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}
