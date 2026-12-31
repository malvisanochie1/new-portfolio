import type { StackPose } from './stack.types';

const REST = 0.22;

function smooth(value: number): number {
  const bounded = Math.min(1, Math.max(0, value));
  return bounded * bounded * bounded * (bounded * (bounded * 6 - 15) + 10);
}

/** Turns even scrolling into rests and glides. Whole numbers are the stops. */
export function restAtStops(progress: number): number {
  const stop = Math.floor(progress);
  return stop + smooth((progress - stop - REST) / (1 - REST * 2));
}

/** Keeps every pose facing the same way, but takes out the full turns between them. */
export function withoutSpins(poses: StackPose[]): StackPose[] {
  return poses.map((pose) => ({
    ...pose,
    turn: Math.atan2(Math.sin(pose.turn), Math.cos(pose.turn)),
  }));
}

export function blendPoses(poses: StackPose[], position: number): StackPose {
  const from = poses[Math.min(poses.length - 1, Math.max(0, Math.floor(position)))];
  const to = poses[Math.min(poses.length - 1, Math.max(0, Math.floor(position) + 1))];
  const share = position - Math.floor(position);
  const mix = (key: keyof StackPose) => from[key] + (to[key] - from[key]) * share;
  return {
    open: mix('open'),
    recline: mix('recline'),
    turn: mix('turn'),
    x: mix('x'),
    y: mix('y'),
    scale: mix('scale'),
    focus: share < 0.5 ? from.focus : to.focus,
    screen: mix('screen'),
    orb: mix('orb'),
  };
}
