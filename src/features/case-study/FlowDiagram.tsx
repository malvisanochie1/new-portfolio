import type { TitledText } from '@/content/project.types';

const LOOP_SECONDS = 9;

/** The path of one request or order, with a light passing from step to step. */
export function FlowDiagram({ steps }: { steps: TitledText[] }) {
  return (
    <ol className="grid">
      {steps.map((step, index) => (
        <li key={step.title} className="relative grid grid-cols-[1rem_1fr] gap-x-7 pb-10 last:pb-0">
          {index < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute top-3 bottom-[-0.75rem] left-[0.4375rem] w-px bg-line"
            />
          )}
          <span
            aria-hidden
            className="relative mt-2 size-[0.9375rem] rounded-full border border-[var(--accent)] bg-white"
            style={{
              animation: `pulse-along ${LOOP_SECONDS}s linear ${(index * LOOP_SECONDS) / steps.length}s infinite`,
            }}
          />
          <div className="grid gap-1 sm:grid-cols-2 sm:gap-8">
            <h3 className="text-lead">{step.title}</h3>
            <p className="self-center text-quiet">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
