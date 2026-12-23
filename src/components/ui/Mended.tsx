'use client';

import { useEffect, useRef } from 'react';

/** A title that arrives broken in two, then comes back together once it is read. */
export function Mended({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.6) return;

    element.dataset.state = 'broken';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.state = 'mended';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -16% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="mend">
      <span>{text}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}
