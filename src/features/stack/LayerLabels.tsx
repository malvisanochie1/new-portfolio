import type { RefObject } from 'react';
import type { LabelPosition } from './stack.types';

export interface LayerLabel {
  name: string;
  detail?: string;
}

interface LayerLabelsProps {
  containerRef: RefObject<HTMLUListElement | null>;
  labels: LayerLabel[];
}

/** Moves the labels with their layers. Runs every frame, so it writes styles directly. */
export function placeLabels(
  container: HTMLUListElement | null,
  positions: LabelPosition[],
  open: number,
) {
  if (!container) return;
  const strength = Math.max(0, (open - 0.72) / 0.28);
  container.style.opacity = strength.toFixed(3);
  positions.forEach((position, index) => {
    const label = container.children[index];
    if (!(label instanceof HTMLElement)) return;
    label.style.transform = `translate3d(${position.x.toFixed(1)}px, ${position.y.toFixed(1)}px, 0)`;
  });
}

export function LayerLabels({ containerRef, labels }: LayerLabelsProps) {
  return (
    <ul ref={containerRef} className="pointer-events-none absolute inset-0 opacity-0">
      {labels.map((label) => (
        <li key={label.name} className="absolute top-0 left-0 flex items-center gap-2.5 md:gap-3">
          <span aria-hidden className="h-px w-4 shrink-0 bg-white/60 md:w-12" />
          <span className="w-max max-w-32 -translate-y-px text-[0.8125rem] leading-tight md:max-w-52 md:text-[0.875rem]">
            {label.name}
            {label.detail && <span className="hidden text-white/55 md:block">{label.detail}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
