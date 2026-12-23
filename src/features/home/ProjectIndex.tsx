import Link from 'next/link';
import { Film } from '@/components/ui/Film';
import { projects } from '@/content/projects';

export function ProjectIndex() {
  return (
    <section id="work" className="shell pt-section">
      <div className="grid-page gap-y-8 pb-block">
        <h2 className="text-title lg:col-span-7">Every project, in full</h2>
        <p className="max-w-[44ch] self-end text-lead text-quiet lg:col-span-4 lg:col-start-9">
          Open any of these and you will find the problem, the features, why I chose each tool, what
          went wrong and how I fixed it.
        </p>
      </div>

      <ul className="grid gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-block md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} className={index % 2 ? 'md:translate-y-[9vw]' : ''}>
            <Link href={`/work/${project.slug}`} className="group block">
              <div className="overflow-hidden">
                <Film
                  slug={project.slug}
                  label={`${project.name} in use`}
                  className="transition-transform duration-[1400ms] ease-land group-hover:scale-[1.035]"
                />
              </div>
              <div className="grid gap-3 pt-7">
                <h3 className="w-fit text-heading">
                  <span className="drawn pb-1 group-hover:bg-[length:100%_1px] group-hover:bg-left-bottom">
                    {project.name}
                  </span>
                </h3>
                <p className="max-w-[50ch] text-quiet">{project.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
