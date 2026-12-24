import { Mended } from '@/components/ui/Mended';
import type { Challenge } from '@/content/project.types';

/** Jagged lines across the broken wall. They scale with the panel and keep a hairline stroke. */
const CRACKS = [
  'M63 0 L59 13 L67 22 L56 37 L62 47 L49 62 L54 74 L45 100',
  'M67 22 L81 27 L88 37 L100 40',
  'M56 37 L39 42 L31 53 L15 56 L0 66',
  'M49 62 L63 70 L71 83 L84 88',
  'M31 53 L27 68 L33 79',
];

/** One problem told as two walls of a room: the one that cracked, and the one that was rebuilt. */
export function ChallengeStory({ challenge }: { challenge: Challenge }) {
  return (
    <article className="grid gap-8 md:gap-12">
      <h3 className="max-w-[20ch] text-[clamp(1.875rem,4vw,4.25rem)] leading-[1.08]">
        <Mended text={challenge.title} />
      </h3>
      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <section className="wall wall-broken">
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            {CRACKS.map((path) => (
              <path key={path} d={path} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <p className="hud relative text-white/55">The cracked wall</p>
          <dl className="relative grid gap-8">
            <div className="grid gap-2">
              <dt className="text-lead">What went wrong</dt>
              <dd className="text-white/65">{challenge.problem}</dd>
            </div>
            <div className="grid gap-2">
              <dt className="text-lead">Why it happened</dt>
              <dd className="text-white/65">{challenge.cause}</dd>
            </div>
            {challenge.before && (
              <div className="grid gap-2 border-t border-white/15 pt-6">
                <dt className="hud text-white/55">Before</dt>
                <dd className="text-lead text-white/45 line-through decoration-1">
                  {challenge.before}
                </dd>
              </div>
            )}
          </dl>
        </section>
        <section className="wall wall-mended">
          <p className="hud relative text-white/70">The wall, rebuilt</p>
          <dl className="relative grid gap-8">
            <div className="grid gap-2">
              <dt className="text-lead">How I fixed it</dt>
              <dd className="text-white/80">{challenge.fix}</dd>
            </div>
            {challenge.after && (
              <div className="grid gap-2 border-t border-white/20 pt-6">
                <dt className="hud text-white/70">After</dt>
                <dd className="text-lead text-[color-mix(in_srgb,var(--accent)_55%,white)]">
                  {challenge.after}
                </dd>
              </div>
            )}
          </dl>
        </section>
      </div>
    </article>
  );
}
