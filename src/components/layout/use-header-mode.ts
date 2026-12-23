'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/**
 * `stage`: transparent, over the dark opening scene.
 * `hidden`: out of the way while someone reads down the page.
 * `bar`: back on a white bar as soon as they scroll up.
 */
export type HeaderMode = 'stage' | 'hidden' | 'bar';

const HEADER_HEIGHT = 80;
const DIRECTION_THRESHOLD = 6;

export function useHeaderMode(): HeaderMode {
  const pathname = usePathname();
  const [mode, setMode] = useState<HeaderMode>('stage');

  useEffect(() => {
    const sheet = document.querySelector('[data-sheet]');
    let lastY = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const isOverStage = sheet ? sheet.getBoundingClientRect().top > HEADER_HEIGHT : false;
      if (isOverStage) setMode('stage');
      else if (y < HEADER_HEIGHT) setMode('bar');
      else if (Math.abs(y - lastY) > DIRECTION_THRESHOLD) setMode(y > lastY ? 'hidden' : 'bar');
      else return;
      lastY = y;
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  return mode;
}
