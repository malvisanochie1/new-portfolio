'use client';

import { useEffect, useState } from 'react';
import { SECTIONS, type SectionId } from './sections';

/** Marks the part being read. A sidebar on wide screens, a sliding strip on small ones. */
export function SectionNav() {
  const [current, setCurrent] = useState<SectionId>('problem');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setCurrent(visible.target.id as SectionId);
      },
      { rootMargin: '-30% 0px -65% 0px' },
    );
    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <ul className="sticky top-32 grid gap-1">
        {SECTIONS.map(({ id, label }) => {
          const isCurrent = id === current;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isCurrent ? 'location' : undefined}
                className={`flex items-center gap-3 py-1.5 transition-colors duration-500 ease-calm ${isCurrent ? 'text-ink' : 'text-slate hover:text-ink'}`}
              >
                <span
                  className={`h-0.5 rounded-full bg-[var(--accent)] transition-[width] duration-500 ease-calm ${isCurrent ? 'w-7' : 'w-0'}`}
                />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
