/**
 * `full`: everything moves.
 * `gentle`: a phone that asks for less motion. The device turns only with the finger, and words fade.
 * `still`: any other screen that asks for less motion. One picture per stop.
 */
export type MotionMode = 'full' | 'gentle' | 'still';

export function isTouchScreen(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

export function getMotionMode(): MotionMode {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'full';
  return isTouchScreen() ? 'gentle' : 'still';
}
