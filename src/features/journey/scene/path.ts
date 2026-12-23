export const FIRST_STATION_Z = -17;
export const STATION_SPACING = 15;

const HOLD = 0.2;

export function stationZ(index: number): number {
  return FIRST_STATION_Z - index * STATION_SPACING;
}

function smooth(value: number): number {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * clamped * (clamped * (clamped * 6 - 15) + 10);
}

/**
 * Turns even scrolling into a walk: the visitor rests at each stop, then glides to the next.
 * Whole numbers are stops (0 is the entrance), so rests happen on both sides of them.
 */
export function walkPosition(progress: number): number {
  const stop = Math.floor(progress);
  return stop + smooth((progress - stop - HOLD) / (1 - HOLD * 2));
}

/** Blends a list of per-stop values at a fractional stop position. */
export function blendStops(values: number[], position: number): number {
  const start = Math.min(values.length - 1, Math.max(0, Math.floor(position)));
  const end = Math.min(values.length - 1, start + 1);
  return values[start] + (values[end] - values[start]) * (position - start);
}
