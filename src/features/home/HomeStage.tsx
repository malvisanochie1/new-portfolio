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
const HEADLINE = 'I build the screen people touch, and everything behind it.';
const FIRST_PROJECT_STOP = approach.length + 1;
const STOP_LENGTH = 0.95;
const FULL_TURN = Math.PI * 2;

function createPoses(projectCount: number, isPortrait: boolean): StackPose[] {
  const upright: StackPose = isPortrait
    ? { open: 0.03, recline: 0, turn: -0.46, x: 0, y: 0.94, scale: 0.75, focus: -1, screen: 0 }
    : { open: 0.03, recline: 0, turn: -0.46, x: 0, y: 0.2, scale: 1.04, focus: -1, screen: 0 };
  const apart: StackPose = isPortrait
    ? { ...upright, open: 0.92, recline: 1, x: -0.72, y: 1.1, scale: 0.54 }
    : { ...upright, open: 1, recline: 1, x: -2.25, y: 0, scale: 0.94 };
  // The opening keeps the device to the right, so the headline has the left half to itself.
  const opening: StackPose = isPortrait ? upright : { ...upright, x: 1.85, y: 0.05, scale: 0.98 };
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
  return `transition-[opacity,transform] ease-land ${isHere ? 'duration-[1200ms] delay-200' : 'pointer-events-none translate-y-6 opacity-0 duration-500'}`;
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
      <div className="studio sticky top-0 h-svh overflow-hidden [--glow:inherit]">
        {hasFailed && isNameShown && (
          <FlatScreen screen={screens[Math.max(0, stop - FIRST_PROJECT_STOP + 1)]} />
        )}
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

        <div inert={stop !== 0} className={`absolute inset-0 ${appear(stop === 0)}`}>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[64%] bg-[linear-gradient(to_top,#141517_30%,rgb(20_21_23/0.8)_72%,transparent)] md:hidden"
          />
          <div className="shell grid-page relative h-full content-end pb-9 md:content-center md:pb-0">
            <div className="grid gap-7 md:gap-9 lg:col-span-7">
              <p className="text-white/65">{site.role} who builds the full stack</p>
              <h1 className="max-w-[16ch] text-[clamp(2.4rem,9.6vw,3.2rem)] leading-[1.06] md:text-[clamp(3rem,5.4vw,5.75rem)] md:leading-[1.03]">
                <RisingText text={HEADLINE} start={350} />
              </h1>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => goTo(1)} className="button button-white">
                  Take it apart
                </button>
                <a href="#work" className="button button-line">
                  See every project
                </a>
              </div>
            </div>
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
