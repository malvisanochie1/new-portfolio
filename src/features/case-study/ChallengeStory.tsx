import { ArrowRight } from 'lucide-react';
import type { Challenge } from '@/content/project.types';

export function ChallengeStory({ challenge }: { challenge: Challenge }) {
  const parts = [
    { label: 'What went wrong', text: challenge.problem },
    { label: 'Why it happened', text: challenge.cause },
    { label: 'How I fixed it', text: challenge.fix },
  ];

  return (
    <article className="grid gap-7 rounded-3xl bg-white p-6 shadow-[inset_0_0_0_1px_rgb(12_20_36/0.08)] md:gap-9 md:p-10">
      <h3 className="max-w-[24ch] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1]">
        {challenge.title}
      </h3>
      <dl className="grid gap-6">
        {parts.map((part) => (
          <div key={part.label} className="grid gap-1.5 md:grid-cols-[10rem_1fr] md:gap-6">
            <dt className="font-semibold">{part.label}</dt>
            <dd className="max-w-[62ch] text-slate">{part.text}</dd>
          </div>
        ))}
      </dl>
      {challenge.before && challenge.after && (
        <div className="grid items-stretch gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
          <div className="grid content-center gap-1 rounded-2xl bg-mist p-5">
            <span className="text-sm text-slate">Before</span>
            <span className="font-display text-lg leading-snug font-medium text-slate line-through decoration-1">
              {challenge.before}
            </span>
          </div>
          <ArrowRight
            className="mx-auto rotate-90 self-center text-[var(--accent)] sm:rotate-0"
            aria-hidden
          />
          <div className="grid content-center gap-1 rounded-2xl bg-[color-mix(in_srgb,var(--accent)_16%,white)] p-5">
            <span className="text-sm text-slate">After</span>
            <span className="font-display text-lg leading-snug font-medium">{challenge.after}</span>
          </div>
        </div>
      )}
    </article>
  );
}
