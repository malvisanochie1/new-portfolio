import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Film } from '@/components/ui/Film';
import { Reveal } from '@/components/ui/Reveal';
import { projects } from '@/content/projects';

export function ProjectIndex() {
  return (
    <section id="work" className="shell py-24 md:py-36">
      <div className="grid gap-6 pb-14 md:grid-cols-[1fr_26rem] md:items-end md:pb-20">
        <h2 className="max-w-[12ch] text-[clamp(2.75rem,7vw,6rem)]">Every project, in full</h2>
        <p className="text-lg text-slate">
          Open any of these and you will find the problem, the features, why I chose each tool, what
          went wrong and how I fixed it.
        </p>
      </div>

      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
        {projects.map((project, index) => (
          <li key={project.slug} className={index === 0 ? 'md:col-span-2' : ''}>
            <Reveal>
              <Link href={`/work/${project.slug}`} className="group block">
                <Film
                  slug={project.slug}
                  label={`${project.name} in use`}
                  className="rounded-3xl bg-mist"
                />
                <div className="flex items-start justify-between gap-6 pt-6">
                  <div className="grid gap-2">
                    <h3 className="text-[clamp(1.75rem,3vw,2.5rem)]">{project.name}</h3>
                    <p className="max-w-[46ch] text-slate">{project.summary}</p>
                    <p className="text-[0.95rem]">
                      {project.kind}. {project.status}.
                    </p>
                  </div>
                  <span className="mt-1 grid size-12 shrink-0 place-items-center rounded-full bg-mist transition-colors duration-500 ease-calm group-hover:bg-ink group-hover:text-snow">
                    <ArrowRight size={19} aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
