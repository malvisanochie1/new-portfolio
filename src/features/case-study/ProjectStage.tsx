'use client';

import { useCallback, useRef, type CSSProperties } from 'react';
import { RisingText } from '@/components/ui/RisingText';
import type { ProjectLink } from '@/content/project.types';
import { FlatScreen } from '@/features/stack/FlatScreen';
import { LayerLabels, placeLabels, type LayerLabel } from '@/features/stack/LayerLabels';
import type {
  LabelPosition,
  LayerKind,
  StackPose,
  StackScreen,
} from '@/features/stack/stack.types';
import { useStackStage } from '@/features/stack/use-stack-stage';

interface ProjectStageProps {
  name: string;
  tagline: string;
  brief: string;
  accent: string;
  links: ProjectLink[];
  screens: StackScreen[];
  layers: LayerKind[];
  labels: LayerLabel[];
  aspect: number;
}

const STOP_LENGTH = 1;

function createPoses(layerCount: number, isWide: boolean, isPortrait: boolean): StackPose[] {
  const shared = { recline: 0, turn: -0.46, x: 0, focus: -1, screen: 0, orb: 0 };
  // More tools make a taller stack, so it steps back to stay in view.
  const fit = Math.min(1, 4.6 / layerCount);
  if (isPortrait) {
    return [
      { ...shared, open: 0.03, y: 0.94, scale: isWide ? 0.5 : 0.75 },
      {
        ...shared,
        open: 0.92,
        recline: 1,
        x: isWide ? -1.05 : -0.95,
        y: 1.05,
        scale: (isWide ? 0.4 : 0.52) * fit,
      },
    ];
  }
  return [
    { ...shared, open: 0.03, y: isWide ? 0.5 : 0.2, scale: isWide ? 0.84 : 1.04 },
    { ...shared, open: 1, recline: 1, x: -2.3, y: 0, scale: (isWide ? 0.72 : 0.94) * fit },
  ];
}

export function ProjectStage({
  name,
  tagline,
  brief,
  accent,
  links,
  screens,
  layers,
  labels,
  aspect,
}: ProjectStageProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLUListElement>(null);
  const layerCount = layers.length;
  const isWide = aspect > 1;
  const getPoses = useCallback(
    (isPortrait: boolean) => createPoses(layerCount, isWide, isPortrait),
    [layerCount, isWide],
  );
  const onLabels = useCallback((positions: LabelPosition[], open: number) => {
    placeLabels(labelsRef.current, positions, open);
  }, []);
  const { isReady, hasFailed, stop } = useStackStage({
    trackRef,
    canvasRef,
    screens,
    layers,
    aspect,
    getPoses,
    stopLength: STOP_LENGTH,
    onLabels,
  });
  const isClosed = stop === 0;
  const nameSize =
    name.length > 9 ? 'text-[13.5vw] md:text-[11.6vw]' : 'text-[17.5vw] md:text-display';

  return (
    <header
      ref={trackRef}
      className="studio"
      style={{ height: '300svh', '--glow': accent } as CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {hasFailed && stop === 0 && <FlatScreen screen={screens[0]} />}
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 size-full transition-opacity duration-[1400ms] ease-land ${isReady ? '' : 'opacity-0'}`}
        />
        <LayerLabels containerRef={labelsRef} labels={labels} />
        <div
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(to_top,#141517_22%,rgb(20_21_23/0.82)_46%,transparent)] transition-opacity duration-1000 md:h-[58%] md:bg-[linear-gradient(to_top,#141517_8%,rgb(20_21_23/0.66)_44%,transparent)] ${isClosed ? '' : 'opacity-0'}`}
        />

        <div
          inert={!isClosed}
          className={`stage-words absolute inset-0 transition-[opacity,transform] duration-700 ease-land ${isClosed ? '' : '-translate-y-6 opacity-0'}`}
        >
          <div className="shell flex h-full flex-col justify-end gap-6 pb-8 md:gap-0 md:pb-8">
            <h1
              className={`order-1 text-center leading-[0.98] whitespace-nowrap md:order-2 ${nameSize}`}
            >
              <RisingText text={name} start={200} />
            </h1>
            <div className="order-2 flex flex-col justify-between gap-6 md:order-1 md:mb-[8vh] md:flex-row md:items-end">
              <p className="text-lead md:max-w-[17ch] md:text-heading">{tagline}</p>
              {links.length > 0 && (
                <div className="flex flex-wrap gap-3 md:flex-col md:items-end">
                  {links.map((link, index) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`button ${index === 0 ? 'button-white' : 'button-line'}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className={`stage-words absolute inset-0 transition-[opacity,transform] ease-land ${isClosed ? 'pointer-events-none translate-y-6 opacity-0 duration-500' : 'delay-200 duration-[1200ms]'}`}
        >
          <div className="shell grid-page h-full content-end pb-[7svh] lg:content-center lg:pb-0">
            <div className="grid gap-4 md:gap-6 lg:col-span-4 lg:col-start-9">
              <h2 className="text-white/60">The short version</h2>
              <p className="text-[clamp(1.0625rem,1.45vw,1.5rem)] leading-[1.45]">{brief}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
