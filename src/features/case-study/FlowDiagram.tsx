import type { CSSProperties } from 'react';
import type { TitledText } from '@/content/project.types';

const LOOP_SECONDS = 9;

/** The journey of one request or order, with a light moving from step to step. */
export function FlowDiagram({ steps }: { steps: TitledText[] }) {
  return (
    <ol
      className="grid md:grid-cols-[repeat(var(--count),1fr)]"
      style={{ '--count': steps.length } as CSSProperties}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative grid grid-cols-[1.5rem_1fr] gap-5 pb-8 md:block md:pb-0"
        >
          {index < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute top-3 bottom-[-0.75rem] left-[0.7rem] w-0.5 bg-line md:top-[0.7rem] md:right-0 md:bottom-auto md:left-3 md:h-0.5 md:w-full"
            />
          )}
          <span
            aria-hidden
            className="relative block size-6 rounded-full border-2 border-[var(--accent)] bg-white"
            style={{
              animation: `node-glow ${LOOP_SECONDS}s var(--ease-calm) ${(index * LOOP_SECONDS) / steps.length}s infinite`,
            }}
          />
          <div className="grid gap-1 md:pt-5 md:pr-5">
            <h3 className="text-lg leading-snug tracking-tight">{step.title}</h3>
            <p className="text-slate">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
