import { CanvasTexture, SRGBColorSpace } from 'three';
import type { LayerKind } from '../stack.types';

const WIDTH = 720;

type Draw = (context: CanvasRenderingContext2D, width: number, height: number) => void;

/** A small seeded generator, so every visitor sees the same engraving. */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function box(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  isFilled = false,
) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  if (isFilled) context.fill();
  else context.stroke();
}

/** The parts of a screen before the colour goes on: bars, cards and buttons. */
const drawInterface: Draw = (context, width, height) => {
  const edge = width * 0.1;
  const inner = width - edge * 2;
  box(context, edge, edge, inner * 0.42, 34, 17, true);
  box(context, width - edge - 62, edge - 14, 62, 62, 31);
  box(context, edge, height * 0.12, inner, height * 0.24, 34);
  box(context, edge + 36, height * 0.12 + 40, inner * 0.6, 26, 13, true);
  box(context, edge + 36, height * 0.12 + 92, inner * 0.4, 26, 13, true);
  box(context, edge + 36, height * 0.36 - 96, inner * 0.36, 60, 30);
  const half = (inner - 28) / 2;
  for (const row of [0, 1]) {
    for (const column of [0, 1]) {
      const x = edge + column * (half + 28);
      const y = height * 0.395 + row * (height * 0.185);
      box(context, x, y, half, height * 0.165, 30);
      box(context, x + 28, y + 30, 52, 52, 26, row === column);
      box(context, x + 28, y + height * 0.165 - 54, half * 0.6, 20, 10, true);
    }
  }
  const bar = Math.min(92, height * 0.075);
  box(context, edge, height * 0.79, inner, bar, bar / 2, true);
  box(context, edge, height * 0.88, inner, height * 0.07, 40);
};

/** Requests entering at the top, being checked, and splitting into separate answers. */
const drawLogic: Draw = (context, width, height) => {
  const random = createRandom(7);
  const columns = [0.2, 0.4, 0.6, 0.8].map((value) => value * width);
  const rows = Array.from({ length: 9 }, (_, index) => height * (0.08 + index * 0.105));
  const route = (fromX: number, fromY: number, toX: number, toY: number) => {
    const middle = (fromY + toY) / 2;
    context.beginPath();
    context.moveTo(fromX, fromY);
    context.bezierCurveTo(fromX, middle, toX, middle, toX, toY);
    context.stroke();
  };
  rows.forEach((y, row) => {
    columns.forEach((x, column) => {
      const isGate = (row + column) % 3 === 0;
      if (row < rows.length - 1) {
        route(x, y, x, rows[row + 1]);
        const next = columns[column + (random() > 0.5 ? 1 : -1)];
        if (next && random() > 0.35) route(x, y, next, rows[row + 1]);
      }
      context.save();
      context.globalCompositeOperation = 'destination-out';
      box(context, x - 30, y - 30, 60, 60, isGate ? 18 : 30, true);
      context.restore();
      if (isGate) box(context, x - 26, y - 26, 52, 52, 14, true);
      else box(context, x - 17, y - 17, 34, 34, 17);
    });
  });
};

/** Tables: rows of records, with the key column solid. */
const drawData: Draw = (context, width, height) => {
  const random = createRandom(23);
  const edge = width * 0.1;
  const inner = width - edge * 2;
  const tables = [
    { top: 0.06, rows: 7 },
    { top: 0.4, rows: 5 },
    { top: 0.66, rows: 6 },
  ];
  for (const table of tables) {
    const y = height * table.top;
    const rowHeight = height * 0.04;
    box(context, edge, y, inner, rowHeight * (table.rows + 1), 24);
    for (let row = 0; row <= table.rows; row += 1) {
      const line = y + row * rowHeight;
      if (row > 0) {
        context.beginPath();
        context.moveTo(edge, line);
        context.lineTo(edge + inner, line);
        context.stroke();
      }
      const middle = line + rowHeight / 2;
      box(context, edge + 26, middle - 11, 22, 22, 11, true);
      let x = edge + 84;
      for (const share of [0.24, 0.3, 0.16]) {
        box(context, x, middle - 8, inner * share * (0.5 + random() * 0.45), 16, 8, true);
        x += inner * (share + 0.04);
      }
    }
  }
};

/** The machine underneath: one processor and the paths that feed it. */
const drawInfrastructure: Draw = (context, width, height) => {
  const centreX = width / 2;
  const centreY = height * 0.44;
  const size = width * 0.36;
  const half = size / 2;
  box(context, centreX - half, centreY - half, size, size, 38);
  box(context, centreX - half + 32, centreY - half + 32, size - 64, size - 64, 22, true);
  for (let index = 0; index < 7; index += 1) {
    const step = -half + 34 + index * ((size - 68) / 6);
    const spread = (index - 3) * 62;
    for (const direction of [-1, 1]) {
      const reach = direction < 0 ? height * 0.055 : height * 0.93;
      const bend = centreY + direction * (half + 60 + Math.abs(index - 3) * 34);
      context.beginPath();
      context.moveTo(centreX + step, centreY + direction * half);
      context.lineTo(centreX + step, bend);
      context.lineTo(centreX + step + (spread - step), bend + direction * Math.abs(spread - step));
      context.lineTo(centreX + spread, reach);
      context.stroke();
      box(context, centreX + spread - 11, reach - 11, 22, 22, 11, true);
    }
    for (const direction of [-1, 1]) {
      const endX = direction < 0 ? width * 0.09 : width * 0.91;
      if (index % 2) continue;
      context.beginPath();
      context.moveTo(centreX + direction * half, centreY + step);
      context.lineTo(endX, centreY + step);
      context.stroke();
      box(context, endX - 9, centreY + step - 9, 18, 18, 9, true);
    }
  }
};

const DRAWINGS: Record<LayerKind, Draw> = {
  interface: drawInterface,
  logic: drawLogic,
  data: drawData,
  infrastructure: drawInfrastructure,
};

export function createArtwork(kind: LayerKind, aspect: number): CanvasTexture {
  const canvas = document.createElement('canvas');
  const isWide = aspect > 1;
  canvas.width = isWide ? WIDTH * 2 : WIDTH;
  canvas.height = Math.round(canvas.width / aspect);
  const context = canvas.getContext('2d');
  if (context) {
    context.strokeStyle = '#ffffff';
    context.fillStyle = '#ffffff';
    context.lineWidth = 4;
    context.lineJoin = 'round';
    const draw = DRAWINGS[kind];
    if (!isWide) {
      draw(context, canvas.width, canvas.height);
    } else if (kind === 'interface' || kind === 'data') {
      // Text and tables stay upright, so a wide layer holds two of them side by side.
      draw(context, WIDTH, canvas.height);
      context.translate(WIDTH, 0);
      draw(context, WIDTH, canvas.height);
    } else {
      context.translate(canvas.width, 0);
      context.rotate(Math.PI / 2);
      draw(context, canvas.height, canvas.width);
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** A soft pool of light in the shape of the device. */
export function createGlow(aspect: number): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = Math.round(256 / aspect);
  const context = canvas.getContext('2d');
  if (context) {
    const inset = 62;
    context.filter = 'blur(26px)';
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.roundRect(inset, inset, canvas.width - inset * 2, canvas.height - inset * 2, 30);
    context.fill();
  }
  return new CanvasTexture(canvas);
}

/** A soft diagonal streak of light, for the reflection that crosses the glass. */
export function createSheen(): CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (context) {
    const streak = context.createLinearGradient(0, 256, 256, 0);
    streak.addColorStop(0.3, 'rgb(255 255 255 / 0)');
    streak.addColorStop(0.5, 'rgb(255 255 255 / 0.9)');
    streak.addColorStop(0.58, 'rgb(255 255 255 / 0.25)');
    streak.addColorStop(0.74, 'rgb(255 255 255 / 0)');
    context.fillStyle = streak;
    context.fillRect(0, 0, 256, 256);
  }
  return new CanvasTexture(canvas);
}
