'use client';

import { useEffect, useState, type CSSProperties } from 'react';

export interface SkillLayer {
  area: string;
  tools: string[];
  color: string;
}

const TURN_EVERY_MS = 2600;

/** The toolkit as a stack of glass plates. Each plate lifts in turn, or when it is pointed at. */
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
      style={{ '--glow': layers[active].color } as CSSProperties}
      onPointerLeave={() => setIsHeld(false)}
    >
      <div aria-hidden className="plates">
        <div className="plates-tilt">
          {layers.map((layer, index) => (
            <span
              key={layer.area}
              className="plate"
              data-active={index === active}
              style={
                {
                  '--color': layer.color,
                  '--level': layers.length - 1 - index,
                } as CSSProperties
              }
            >
              <span className="hud">{layer.area}</span>
            </span>
          ))}
        </div>
      </div>

      <ul className="grid gap-1 sm:w-[17rem]">
        {layers.map((layer, index) => (
          <li key={layer.area}>
            <button
              type="button"
              className="skill"
              data-active={index === active}
              style={{ '--color': layer.color } as CSSProperties}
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
              <span className="flex items-center gap-3">
                <span aria-hidden className="skill-dot" />
                <span className="text-lead">{layer.area}</span>
              </span>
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
