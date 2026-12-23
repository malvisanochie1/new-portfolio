import Link from 'next/link';
import { Mended } from '@/components/ui/Mended';
import { highlights } from '@/content/home';
import { findProject } from '@/content/projects';

export function ProblemsSolved() {
  return (
    <section id="solved" className="shell overflow-x-clip pt-section">
      <div className="grid-page gap-y-8 pb-block">
        <h2 className="text-title lg:col-span-8">
          <Mended text="What broke, and what I did about it" />
        </h2>
        <p className="max-w-[40ch] self-end text-lead text-quiet lg:col-span-4 lg:col-start-9">
          Six problems I would happily talk about for an hour. Each one opens at the full
          explanation.
        </p>
      </div>
      <ul className="group/list">
        {highlights.map((highlight) => {
          const project = findProject(highlight.slug);
          if (!project) return null;
          return (
            <li key={highlight.slug} className="border-t border-line last:border-b">
              <Link
                href={`/work/${project.slug}#challenges`}
                className="grid-page items-center gap-y-3 py-9 transition-opacity duration-500 md:py-12 [@media(hover:hover)]:group-hover/list:opacity-35 [@media(hover:hover)]:hover:!opacity-100"
              >
                <h3 className="text-heading lg:col-span-7">
                  {project.challenges[highlight.challenge].title}
                </h3>
                <p className="text-quiet lg:col-span-4 lg:col-start-9">
                  <span className="block text-ink">{project.name}</span>
                  {highlight.result}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
