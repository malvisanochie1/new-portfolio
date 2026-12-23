import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Film } from '@/components/ui/Film';
import { Mended } from '@/components/ui/Mended';
import type { Project } from '@/content/project.types';
import { deviceScreen, screenPath } from '@/features/stack/device-screen';
import { layerKindFor } from '@/features/stack/layer-kind';
import { ChallengeStory } from './ChallengeStory';
import { FlowDiagram } from './FlowDiagram';
import { ProjectStage } from './ProjectStage';
import { Screens } from './Screens';
import { Section } from './Section';

interface CaseStudyProps {
  project: Project;
  next: Project;
}

const JUMPS = [
  { href: '#problem', label: 'The problem' },
  { href: '#screens', label: 'See it' },
  { href: '#features', label: 'What it does' },
  { href: '#decisions', label: 'Decisions' },
  { href: '#stack', label: 'Tools and why' },
  { href: '#challenges', label: 'What broke' },
  { href: '#answers', label: 'Questions' },
];

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

export function CaseStudy({ project, next }: CaseStudyProps) {
  const screen = deviceScreen(project);
  const facts = [
    { label: 'My part', value: project.role },
    { label: 'Runs on', value: project.platforms },
    { label: 'Year', value: project.year },
    { label: 'Status', value: project.status },
  ];

  return (
    <main style={{ '--accent': project.accent } as CSSProperties}>
      <ProjectStage
        name={project.name}
        tagline={project.tagline}
        brief={project.brief}
        accent={project.accent}
        links={project.links}
        screens={[{ src: screenPath(project, screen.file), accent: project.accent }]}
        layers={project.stack.map((item) => layerKindFor(item.role))}
        labels={[
          { name: 'What people see' },
          ...project.stack.map((item) => ({ name: item.name, detail: item.role })),
        ]}
        aspect={screen.width / screen.height}
      />

      <div data-sheet className="relative -mt-[100svh] bg-white">
        <div className="shell grid gap-block pt-block">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="grid content-start gap-1.5">
                <dt className="text-quiet">{fact.label}</dt>
                <dd className="max-w-[26ch]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <figure className="grid gap-5">
            <Film
              slug={project.slug}
              label={`A short film of ${project.name}. ${project.filmCaption}`}
              controllable
            />
            <figcaption className="text-quiet">{project.filmCaption}</figcaption>
          </figure>
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-x-9 gap-y-3 text-lead">
              {JUMPS.map((jump) => (
                <li key={jump.href}>
                  <a href={jump.href} className="drawn drawn-on pb-0.5">
                    {jump.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="shell grid gap-section py-section">
          <Section id="problem" title="The problem">
            <div className="grid max-w-[34em] gap-7 text-heading leading-[1.36]">
              {project.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>
          <Section id="overview" title={`What ${project.name} is`}>
            <div className="grid max-w-[40em] gap-6 text-lead">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>
        </div>

        <Screens project={project} />

        <div className="shell grid gap-section py-section">
          <Section id="features" title="What it does">
            <ul className="grid gap-x-[clamp(2rem,5vw,6rem)] gap-y-12 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature.title} className="grid content-start gap-2.5">
                  <h3 className="text-lead leading-snug">{feature.title}</h3>
                  <p className="max-w-[42ch] text-quiet">{feature.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="flow" title="How it works">
            <FlowDiagram steps={project.flow} />
          </Section>

          <Section id="decisions" title="The decisions, and why">
            <ul className="grid gap-12">
              {project.decisions.map((decision) => (
                <li
                  key={decision.chose}
                  className="grid gap-3 sm:grid-cols-2 sm:gap-[clamp(2rem,5vw,6rem)]"
                >
                  <h3 className="text-lead leading-snug">
                    {decision.chose}
                    <span className="block text-quiet">instead of {lowerFirst(decision.over)}</span>
                  </h3>
                  <p className="max-w-[42ch] text-quiet">{decision.why}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="stack" title="The tools, and why each one">
            <dl className="grid gap-12">
              {project.stack.map((item) => (
                <div
                  key={item.name}
                  className="grid gap-3 sm:grid-cols-2 sm:gap-[clamp(2rem,5vw,6rem)]"
                >
                  <dt className="text-lead leading-snug">
                    {item.name}
                    <span className="block text-quiet">{item.role}</span>
                  </dt>
                  <dd className="max-w-[42ch] text-quiet">{item.why}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>

        <section
          id="challenges"
          className="studio overflow-x-clip py-section"
          style={{ '--glow': project.accent } as CSSProperties}
        >
          <div className="shell grid gap-section">
            <h2 className="max-w-[12ch] text-title">
              <Mended text="What broke, and how I fixed it" />
            </h2>
            {project.challenges.map((challenge) => (
              <ChallengeStory key={challenge.title} challenge={challenge} />
            ))}
          </div>
        </section>

        <div className="shell py-section">
          <Section id="answers" title="Questions I would expect">
            <dl className="grid gap-12">
              {[
                ...project.answers,
                { question: 'Where does it stand today?', answer: project.standing },
              ].map((item) => (
                <div key={item.question} className="grid max-w-[44em] gap-3">
                  <dt className="text-lead leading-snug">{item.question}</dt>
                  <dd className="text-quiet">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group block border-t border-line pt-9 pb-section md:pt-12"
        >
          <span className="shell grid gap-block">
            <span className="text-quiet">Next project</span>
            <span className="text-[clamp(3.5rem,13vw,15rem)] leading-none tracking-[-0.02em] transition-transform duration-1000 ease-weight group-hover:translate-x-[2vw]">
              {next.name}
            </span>
          </span>
        </Link>
      </div>
    </main>
  );
}
