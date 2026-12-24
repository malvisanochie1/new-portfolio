'use client';

import { useEffect, useState, type CSSProperties } from 'react';

export interface SkillLayer {
  area: string;
  tools: string[];
}

const TURN_EVERY_MS = 2600;

/** The toolkit as a stack of clear plates. Each plate lifts in turn, or when it is pointed at. */
export function SkillStack({ layers }: { layers: SkillLayer[] }) {
  const [active, setActive] = useState(0);
  const [isHeld, setIsHeld] = useState(false);

  useEffect(() => {
    if (isHeld || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % layers.length),
      TURN_EVERY_MS,
    );
    return () => window.clearInterval(timer);
  }, [isHeld, layers.length]);

  return (
    <div
      className="grid items-center gap-10 sm:grid-cols-[1fr_auto] lg:gap-6"
      onPointerLeave={() => setIsHeld(false)}
    >
      <div aria-hidden className="plates">
        <div className="plates-tilt">
          {layers.map((layer, index) => (
            <span
              key={layer.area}
              className="plate"
              data-active={index === active}
              style={{ '--level': layers.length - 1 - index } as CSSProperties}
            >
              <span className="hud">{layer.area}</span>
            </span>
          ))}
        </div>
      </div>

      <ul className="grid sm:w-[17rem]">
        {layers.map((layer, index) => (
          <li key={layer.area}>
            <button
              type="button"
              className="skill"
              data-active={index === active}
              onPointerEnter={() => {
                setIsHeld(true);
                setActive(index);
              }}
              onFocus={() => {
                setIsHeld(true);
                setActive(index);
              }}
              onClick={() => setActive(index)}
            >
              <span className="text-lead">{layer.area}</span>
              <span className="skill-tools">
                <span>{layer.tools.join(' · ')}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
