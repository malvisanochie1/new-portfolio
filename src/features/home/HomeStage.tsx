'use client';

import Link from 'next/link';
import { useCallback, useRef, type CSSProperties } from 'react';
import { RisingText } from '@/components/ui/RisingText';
import { site } from '@/config/site';
import { approach } from '@/content/home';
import { FlatScreen } from '@/features/stack/FlatScreen';
import { LayerLabels, placeLabels } from '@/features/stack/LayerLabels';
import type {
  LabelPosition,
  LayerKind,
  StackPose,
  StackScreen,
} from '@/features/stack/stack.types';
import { useStackStage } from '@/features/stack/use-stack-stage';

export interface StageProject {
  slug: string;
  name: string;
  summary: string;
  kind: string;
  status: string;
  accent: string;
  liveUrl?: string;
}

interface HomeStageProps {
  projects: StageProject[];
  screens: StackScreen[];
  aspect: number;
}

const LAYERS: LayerKind[] = ['interface', 'logic', 'data', 'infrastructure'];
const LABELS = [
  { name: 'What people see' },
  { name: 'The interface' },
  { name: 'The rules' },
  { name: 'The data' },
  { name: 'The machine' },
];
/** The layer in the light while each way of working is described. */
const APPROACH_FOCUS = [0, 3, 4, -1];
const WORDMARK = 'Malvis';
const FACTS = [
  { label: 'Role', value: 'Front end, full stack' },
  { label: 'Base', value: 'Port Harcourt' },
  { label: 'Mode', value: 'Remote' },
];
const FIRST_PROJECT_STOP = approach.length + 1;
const STOP_LENGTH = 0.95;
const FULL_TURN = Math.PI * 2;

function createPoses(projectCount: number, isPortrait: boolean): StackPose[] {
  const upright: StackPose = isPortrait
    ? {
        open: 0.03,
        recline: 0,
        turn: -0.46,
        x: 0,
        y: 0.94,
        scale: 0.75,
        focus: -1,
        screen: 0,
        orb: 0,
      }
    : {
        open: 0.03,
        recline: 0,
        turn: -0.46,
        x: 0,
        y: 0.2,
        scale: 1.04,
        focus: -1,
        screen: 0,
        orb: 0,
      };
  const apart: StackPose = isPortrait
    ? { ...upright, open: 0.92, recline: 1, x: -0.72, y: 1.1, scale: 0.54 }
    : { ...upright, open: 1, recline: 1, x: -2.25, y: 0, scale: 0.94 };
  // The opening holds the device inside a glass world. Scrolling carries the visitor into it.
  const opening: StackPose = isPortrait
    ? { ...upright, orb: 1, open: 0.14, turn: -0.52, y: 0.5, scale: 0.37 }
    : { ...upright, orb: 1, open: 0.2, turn: -0.56, x: 0.3, y: 0.06, scale: 0.6 };
  return [
    opening,
    ...APPROACH_FOCUS.map((focus) => ({ ...apart, focus })),
    ...Array.from({ length: projectCount }, (_, index) => ({
      ...upright,
      turn: FULL_TURN * (index + 1) + (index % 2 ? 0.46 : -0.46),
      screen: index + 1,
    })),
  ];
}

function appear(isHere: boolean): string {
  return `stage-words transition-[opacity,transform] ease-land ${isHere ? 'duration-[1200ms] delay-200' : 'pointer-events-none translate-y-6 opacity-0 duration-500'}`;
}

export function HomeStage({ projects, screens, aspect }: HomeStageProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLUListElement>(null);
  const projectCount = projects.length;
  const getPoses = useCallback(
    (isPortrait: boolean) => createPoses(projectCount, isPortrait),
    [projectCount],
  );
  const onLabels = useCallback((positions: LabelPosition[], open: number) => {
    placeLabels(labelsRef.current, positions, open);
  }, []);
  const { isReady, hasFailed, stop } = useStackStage({
    trackRef,
    canvasRef,
    screens,
    layers: LAYERS,
    aspect,
    getPoses,
    stopLength: STOP_LENGTH,
    onLabels,
  });

  const lastStop = FIRST_PROJECT_STOP + projectCount - 1;
  const currentProject = projects[stop - FIRST_PROJECT_STOP];
  const isNameShown = Boolean(currentProject);

  function goTo(target: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop + target * window.innerHeight * STOP_LENGTH;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  return (
    <section
      ref={trackRef}
      aria-label="Introduction and six projects"
      className="studio"
      style={
        {
          height: `${(lastStop * STOP_LENGTH + 2) * 100}svh`,
          '--glow': currentProject?.accent ?? '#4c7dff',
        } as CSSProperties
      }
    >
      <div className="studio sticky top-0 h-svh touch-pan-y overflow-hidden [--glow:inherit]">
        {hasFailed && (stop === 0 || isNameShown) && (
          <FlatScreen screen={screens[Math.max(0, stop - FIRST_PROJECT_STOP + 1)]} />
        )}
        {/* The name sits behind the device, so the device really passes in front of it. */}
        <p
          aria-hidden
          className={`wordmark shell absolute inset-x-0 top-[12svh] transition-[opacity,transform] duration-1000 ease-land ${stop === 0 ? '' : '-translate-y-8 opacity-0'}`}
        >
          {WORDMARK}
        </p>
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 size-full transition-opacity duration-[1400ms] ease-land ${isReady ? '' : 'opacity-0'}`}
        />
        <LayerLabels containerRef={labelsRef} labels={LABELS} />

        {/* Darkens the foot of the device, so the name in front of it is always readable. */}
        <div
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,#141517_22%,rgb(20_21_23/0.82)_46%,transparent)] transition-opacity duration-1000 md:h-[58%] md:bg-[linear-gradient(to_top,#141517_8%,rgb(20_21_23/0.66)_44%,transparent)] ${isNameShown ? '' : 'opacity-0'}`}
        />

        <div
          inert={stop !== 0}
          className={`absolute inset-0 cursor-grab select-none active:cursor-grabbing ${appear(stop === 0)}`}
        >
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[40%] bg-[linear-gradient(to_top,#141517_45%,transparent)] md:hidden"
          />
          <div className="relative h-full">
            <span aria-hidden className="tick top-[10svh] left-(--edge)" />
            <span aria-hidden className="tick right-(--edge) bottom-7 rotate-180" />

            <button
              type="button"
              onClick={() => goTo(1)}
              className="hud group absolute top-[calc(12svh+10.4vw)] left-(--edge) hidden w-[21vw] items-center justify-between border-b border-white/30 pb-3 text-left md:flex"
            >
              <span className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="h-px w-5 bg-white transition-[width] duration-500 ease-land group-hover:w-9"
                />
                Step inside
              </span>
              <span className="text-white/50">05 layers</span>
            </button>

            <div className="absolute top-[13svh] right-(--edge) hidden w-[16.5rem] gap-8 lg:grid">
              <div className="flex items-center gap-5">
                <div className="relative grid size-16 place-items-center">
                  <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
                    <circle cx="32" cy="32" r="30" className="fill-none stroke-white/20" />
                    <circle
                      cx="32"
                      cy="32"
                      r="30"
                      pathLength="100"
                      className="gauge fill-none stroke-white"
                    />
                  </svg>
                  <span className="hud text-[0.9375rem] tracking-normal">13</span>
                </div>
                <p className="hud text-white/60">
                  Projects,
                  <br />
                  told in full
                </p>
              </div>
              <p className="text-white/75">
                {site.role}. Four years of web and mobile products, each written up with what broke
                and how I fixed it.
              </p>
              <dl className="hud grid gap-2">
                {FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex justify-between gap-6 border-t border-white/15 pt-2"
                  >
                    <dt className="text-white/50">{fact.label}</dt>
                    <dd className="text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="absolute inset-x-(--edge) bottom-7 grid gap-6 md:right-auto md:bottom-9 md:w-[min(30vw,28rem)]">
              <h1 className="text-[clamp(1.75rem,7.6vw,2.4rem)] leading-[1.1] md:text-[clamp(1.6rem,2.35vw,2.6rem)] md:leading-[1.12]">
                <RisingText text="I build the screen people touch," start={500} />{' '}
                <span className="text-white/45">
                  <RisingText text="and everything behind it." start={1300} />
                </span>
              </h1>
              <div className="flex flex-wrap gap-3 md:hidden">
                <button type="button" onClick={() => goTo(1)} className="button button-white">
                  Step inside
                </button>
                <a href="#work" className="button button-line">
                  See every project
                </a>
              </div>
            </div>

            <div className="hud absolute bottom-9 left-[calc(50%+2.1svh)] hidden -translate-x-1/2 justify-items-center gap-4 md:grid">
              <p className="flex items-center gap-3 text-white/55">
                Drag to turn
                <span aria-hidden className="size-1 rotate-45 bg-white/70" />
                Scroll to enter
              </p>
              <div className="flex items-center gap-2">
                <a href="#work" className="chip">
                  Work
                </a>
                <a href="#solved" className="chip">
                  What broke
                </a>
                <a href="#about" className="chip">
                  About
                </a>
              </div>
            </div>

            <a
              href="#contact"
              className="notch hud absolute right-(--edge) bottom-9 hidden items-center gap-3 bg-white py-4 pr-8 pl-6 text-ink md:flex"
            >
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              Open to remote roles
            </a>
          </div>
        </div>

        {approach.map((item, index) => {
          const isHere = stop === index + 1;
          return (
            <div key={item.title} inert={!isHere} className={`absolute inset-0 ${appear(isHere)}`}>
              <div className="shell grid-page h-full content-end pb-[9svh] lg:content-center lg:pb-0">
                <div className="grid gap-5 md:gap-7 lg:col-span-5 lg:col-start-8">
                  <h2 className="text-[clamp(2rem,3.7vw,4rem)] leading-[1.06]">{item.title}</h2>
                  <p className="max-w-[40ch] text-lead text-white/70">{item.body}</p>
                </div>
              </div>
            </div>
          );
        })}

        {projects.map((project, index) => {
          const isHere = stop === FIRST_PROJECT_STOP + index;
          return (
            <div
              key={project.slug}
              inert={!isHere}
              className={`absolute inset-0 ${appear(isHere)}`}
            >
              <div className="shell flex h-full flex-col justify-end gap-6 pb-8 md:gap-0 md:pb-8">
                <h2 className="order-1 text-center text-[17.5vw] leading-[0.95] whitespace-nowrap md:order-2 md:text-display">
                  {isHere && <RisingText text={project.name} start={250} />}
                </h2>
                <div className="order-2 flex flex-col justify-between gap-6 md:order-1 md:mb-[8vh] md:flex-row md:items-end">
                  <p className="text-white/80 md:max-w-[27ch] md:text-lead md:text-white">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-3 md:flex-col md:items-end">
                    <Link href={`/work/${project.slug}`} className="button button-white">
                      Read the full story
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button button-line"
                      >
                        Open it
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
