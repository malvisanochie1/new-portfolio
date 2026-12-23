import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { DeviceFrame } from '@/components/ui/DeviceFrame';
import { Film } from '@/components/ui/Film';
import { Reveal } from '@/components/ui/Reveal';
import type { Project } from '@/content/project.types';
import { ChallengeStory } from './ChallengeStory';
import { FlowDiagram } from './FlowDiagram';
import { Section } from './Section';
import { SectionNav } from './SectionNav';

interface CaseStudyProps {
  project: Project;
  next: Project;
}

export function CaseStudy({ project, next }: CaseStudyProps) {
  const facts = [
    { label: 'My part', value: project.role },
    { label: 'Runs on', value: project.platforms },
    { label: 'Year', value: project.year },
    { label: 'Status', value: project.status },
  ];
  const wideScreens = project.screens.filter((screen) => screen.frame !== 'phone');
  const phoneScreens = project.screens.filter((screen) => screen.frame === 'phone');

  return (
    <main style={{ '--accent': project.accent } as CSSProperties}>
      <header className="bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--accent)_20%,var(--color-mist)),color-mix(in_srgb,var(--accent)_9%,var(--color-mist))_60%,var(--color-snow)_60%)] pt-32 md:pt-44">
        <div className="shell grid gap-10 md:gap-14">
          <div className="grid gap-5">
            <h1 className="text-[clamp(3.25rem,12vw,10.5rem)] leading-[0.88] tracking-[-0.055em]">
              {project.name}
            </h1>
            <p className="max-w-[28ch] font-display text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[1.12] tracking-tight">
              {project.tagline}
            </p>
          </div>
          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`button ${index === 0 ? 'button-solid' : 'button-soft'}`}
                >
                  {link.label} <ArrowUpRight size={18} aria-hidden />
                </a>
              ))}
            </div>
          )}
          <figure className="grid gap-4">
            <Film
              slug={project.slug}
              label={`A short film of ${project.name}. ${project.filmCaption}`}
              controllable
              className="rounded-2xl shadow-[0_60px_100px_-60px_rgb(12_20_36/0.55)] md:rounded-[2rem]"
            />
            <figcaption className="text-[0.95rem] text-slate">{project.filmCaption}</figcaption>
          </figure>
        </div>
      </header>

      <div className="shell grid gap-10 pt-16 md:pt-24 lg:grid-cols-[1fr_24rem] lg:gap-20">
        <div className="grid content-start gap-4">
          <h2 className="text-lg tracking-tight">The short version</h2>
          <p className="max-w-[46ch] font-display text-[clamp(1.4rem,2.5vw,2.1rem)] leading-[1.3] tracking-tight">
            {project.brief}
          </p>
        </div>
        <dl className="grid h-fit border-b border-line">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-4"
            >
              <dt className="text-slate">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="shell grid gap-16 py-24 md:py-32 lg:grid-cols-[12rem_1fr] lg:gap-20">
        <SectionNav />
        <div className="grid min-w-0 gap-24 md:gap-32">
          <Section id="problem" title="The problem">
            <div className="grid max-w-[62ch] gap-5 text-lg">
              {project.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="overview" title={`What ${project.name} is`}>
            <div className="grid max-w-[62ch] gap-5 text-lg">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="screens" title="See it">
            <div className="grid gap-12">
              {wideScreens.map((screen) => (
                <figure key={screen.file} className="grid gap-4">
                  <div className={screen.height > screen.width ? 'max-w-lg' : ''}>
                    <DeviceFrame slug={project.slug} screen={screen} />
                  </div>
                  <figcaption className="text-[0.95rem] text-slate">{screen.caption}</figcaption>
                </figure>
              ))}
              {phoneScreens.length > 0 && (
                <ul className="-mx-5 flex snap-x gap-6 overflow-x-auto px-5 pb-10 md:mx-0 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
                  {phoneScreens.map((screen) => (
                    <li
                      key={screen.file}
                      className="w-[62vw] shrink-0 snap-center sm:w-64 md:w-auto"
                    >
                      <figure className="grid gap-4">
                        <DeviceFrame slug={project.slug} screen={screen} />
                        <figcaption className="text-[0.95rem] text-slate">
                          {screen.caption}
                        </figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Section>

          <Section id="features" title="What it does">
            <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature.title} className="grid content-start gap-1.5">
                  <h3 className="text-xl leading-snug tracking-tight">{feature.title}</h3>
                  <p className="text-slate">{feature.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="flow" title="How it works">
            <FlowDiagram steps={project.flow} />
          </Section>

          <Section id="decisions" title="The decisions, and why">
            <ul className="border-b border-line">
              {project.decisions.map((decision) => (
                <li
                  key={decision.chose}
                  className="grid gap-3 border-t border-line py-7 md:grid-cols-2 md:gap-12"
                >
                  <h3 className="text-xl leading-snug tracking-tight md:text-2xl">
                    {decision.chose}
                    <span className="block pt-1 font-sans text-base font-normal tracking-normal text-slate">
                      instead of {decision.over.charAt(0).toLowerCase() + decision.over.slice(1)}
                    </span>
                  </h3>
                  <p className="text-slate">{decision.why}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="stack" title="The tools, and why each one">
            <dl className="border-b border-line">
              {project.stack.map((item) => (
                <div
                  key={item.name}
                  className="grid gap-2 border-t border-line py-6 md:grid-cols-2 md:gap-12"
                >
                  <dt>
                    <span className="font-display text-xl leading-snug font-semibold tracking-tight">
                      {item.name}
                    </span>
                    <span className="block text-slate">{item.role}</span>
                  </dt>
                  <dd className="text-slate">{item.why}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="challenges" title="What broke, and how I fixed it">
            <div className="grid gap-6">
              {project.challenges.map((challenge) => (
                <Reveal key={challenge.title}>
                  <ChallengeStory challenge={challenge} />
                </Reveal>
              ))}
            </div>
          </Section>

          <Section id="answers" title="Questions I would expect">
            <dl className="grid gap-9">
              {project.answers.map((item) => (
                <div key={item.question} className="grid max-w-[62ch] gap-2">
                  <dt className="font-display text-xl leading-snug font-semibold tracking-tight">
                    {item.question}
                  </dt>
                  <dd className="text-slate">{item.answer}</dd>
                </div>
              ))}
              <div className="grid max-w-[62ch] gap-2">
                <dt className="font-display text-xl leading-snug font-semibold tracking-tight">
                  Where does it stand today?
                </dt>
                <dd className="text-slate">{project.standing}</dd>
              </div>
            </dl>
          </Section>
        </div>
      </div>

      <Link
        href={`/work/${next.slug}`}
        className="group block bg-[color-mix(in_srgb,var(--next)_16%,var(--color-mist))]"
        style={{ '--next': next.accent } as CSSProperties}
      >
        <span className="shell flex items-center justify-between gap-8 py-16 md:py-24">
          <span className="grid gap-3">
            <span className="text-slate">Next project</span>
            <span className="font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
              {next.name}
            </span>
          </span>
          <ArrowRight
            className="size-9 shrink-0 transition-transform duration-700 ease-calm group-hover:translate-x-3 md:size-14"
            strokeWidth={1.5}
            aria-hidden
          />
        </span>
      </Link>
    </main>
  );
}
