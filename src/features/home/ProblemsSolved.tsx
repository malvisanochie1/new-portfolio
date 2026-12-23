import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { highlights } from '@/content/home';
import { findProject } from '@/content/projects';

export function ProblemsSolved() {
  return (
    <section id="solved" className="bg-mist py-24 md:py-36">
      <div className="shell grid gap-14 md:gap-20">
        <div className="grid gap-6">
          <h2 className="max-w-[15ch] text-[clamp(2.75rem,7vw,6rem)]">
            What broke, and what I did about it
          </h2>
          <p className="max-w-[52ch] text-lg text-slate">
            Six problems I would happily talk about for an hour. Each one opens at the full
            explanation.
          </p>
        </div>
        <ul className="border-b border-ink/15">
          {highlights.map((highlight) => {
            const project = findProject(highlight.slug);
            if (!project) return null;
            return (
              <li key={highlight.slug} className="border-t border-ink/15">
                <Reveal>
                  <Link
                    href={`/work/${project.slug}#challenges`}
                    className="group grid gap-3 py-8 md:grid-cols-[1fr_24rem] md:items-center md:gap-12"
                  >
                    <h3 className="text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.08] transition-transform duration-700 ease-calm md:group-hover:translate-x-3">
                      {project.challenges[highlight.challenge].title}
                    </h3>
                    <div className="grid gap-1">
                      <p>{highlight.result}</p>
                      <p className="text-link w-fit text-slate">{project.name}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
