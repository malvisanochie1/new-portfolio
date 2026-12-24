import { projects } from '@/content/projects';
import { ProjectCard } from './ProjectCard';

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
            <ProjectCard
              index={index}
              slug={project.slug}
              name={project.name}
              summary={project.summary}
              kind={project.kind}
              status={project.status}
              platforms={project.platforms}
              accent={project.accent}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
