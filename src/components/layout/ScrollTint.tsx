'use client';

import { useEffect } from 'react';

/** On a phone the colour waits for the scroll to rest, so it never competes with the finger. */
const REST_MS = 140;
const NEUTRAL = 'rgb(125 129 138 / 0.6)';

/** Colours the scrollbar to match whatever is in the middle of the screen. */
export function ScrollTint() {
  useEffect(() => {
    const root = document.documentElement;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let timer = 0;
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
      if (isTouch) {
        window.clearTimeout(timer);
        timer = window.setTimeout(tint, REST_MS);
        return;
      }
      if (!request) request = requestAnimationFrame(tint);
    };
    tint();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return null;
}
