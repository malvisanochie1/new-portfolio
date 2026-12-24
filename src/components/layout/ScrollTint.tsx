'use client';

import { useEffect } from 'react';

const NEUTRAL = 'rgb(125 129 138 / 0.6)';

/** Colours the scrollbar to match whatever is in the middle of the screen. */
export function ScrollTint() {
  useEffect(() => {
    const root = document.documentElement;
    let request = 0;
    let shown = '';

    const tint = () => {
      request = 0;
      const middle = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const coloured = middle?.closest<HTMLElement>('.studio, .work-card');
      const style = coloured ? getComputedStyle(coloured) : undefined;
      const next =
        style?.getPropertyValue('--accent').trim() ||
        style?.getPropertyValue('--glow').trim() ||
        NEUTRAL;
      if (next === shown) return;
      shown = next;
      root.style.setProperty('--bar', next);
    };
    const schedule = () => {
      if (!request) request = requestAnimationFrame(tint);
    };
    tint();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return null;
}
