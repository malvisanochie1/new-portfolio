import { Mended } from '@/components/ui/Mended';
import type { Challenge } from '@/content/project.types';

export function ChallengeStory({ challenge }: { challenge: Challenge }) {
  const parts = [
    { label: 'What went wrong', text: challenge.problem },
    { label: 'Why it happened', text: challenge.cause },
    { label: 'How I fixed it', text: challenge.fix },
  ];

  return (
    <article className="grid gap-10 border-t border-white/15 pt-10 md:gap-16 md:pt-14">
      <h3 className="max-w-[20ch] text-[clamp(1.875rem,4vw,4.25rem)] leading-[1.08]">
        <Mended text={challenge.title} />
      </h3>
      <dl className="grid gap-9 md:grid-cols-3 md:gap-[clamp(1.5rem,4vw,5rem)]">
        {parts.map((part) => (
          <div key={part.label} className="grid content-start gap-3">
            <dt>{part.label}</dt>
            <dd className="text-white/65">{part.text}</dd>
          </div>
        ))}
      </dl>
      {challenge.before && challenge.after && (
        <dl className="grid gap-6 text-heading md:grid-cols-2 md:gap-[clamp(1.5rem,4vw,5rem)]">
          <div className="grid gap-2">
            <dt className="text-body text-white/50">Before</dt>
            <dd className="text-white/45 line-through decoration-1">{challenge.before}</dd>
          </div>
          <div className="grid gap-2">
            <dt className="text-body text-white/50">After</dt>
            <dd className="text-[color-mix(in_srgb,var(--accent)_62%,white)]">{challenge.after}</dd>
          </div>
        </dl>
      )}
    </article>
  );
}
