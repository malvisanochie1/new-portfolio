'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface HallProject {
  slug: string;
  name: string;
  summary: string;
  kind: string;
  accent: string;
}

/** Distance between two frames, and from the door to the first one, in pixels of depth. */
const SPACING = 900;
const LEAD = 1250;
/** How far ahead a frame starts to appear, and how close it gets before it slips past. */
const FAR = 2700;
const NEAR = 440;
/** A narrow screen has room for one frame at a time, so the next one waits its turn. */
const NARROW_FAR = 1080;
const NARROW_NEAR = 330;

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** A hall you walk down by scrolling. Each project hangs on a wall and opens its own room. */
export function ProjectHall({ projects }: { projects: HallProject[] }) {
  const trackRef = useRef<HTMLElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = projects.length;

  useEffect(() => {
    const track = trackRef.current;
    const world = worldRef.current;
    if (!track || !world) return;
    const frames = [...world.querySelectorAll<HTMLElement>('[data-frame]')];
    const travel = (count - 1) * SPACING + LEAD - 260;
    let request = 0;

    const walk = () => {
      request = 0;
      const rect = track.getBoundingClientRect();
      const walked = clamp(-rect.top / (rect.height - window.innerHeight)) * travel;
      world.style.transform = `translate3d(0, 0, ${walked.toFixed(1)}px)`;
      if (floorRef.current) floorRef.current.style.backgroundPositionY = `${walked.toFixed(1)}px`;
      if (introRef.current) introRef.current.style.opacity = clamp(1 - walked / 300).toFixed(3);
      // Nothing hangs in view until the visitor has stepped past the opening words.
      const isNarrow = window.innerWidth < 1024;
      const far = isNarrow ? NARROW_FAR : FAR;
      const near = isNarrow ? NARROW_NEAR : NEAR;
      const entered = clamp((walked - 260) / 420);
      let nearest = 0;
      let smallestGap = Infinity;
      frames.forEach((frame, index) => {
        const distance = walked - (LEAD + index * SPACING);
        const arriving = clamp((distance + far) / (isNarrow ? 380 : 1100));
        const leaving = clamp((near - distance) / 300);
        frame.style.opacity = (Math.min(arriving, leaving) * entered).toFixed(3);
        frame.style.pointerEvents = distance > 320 ? 'none' : '';
        const gap = Math.abs(distance + 300);
        if (gap < smallestGap) {
          smallestGap = gap;
          nearest = index;
        }
      });
      setCurrent(nearest);
    };
    const schedule = () => {
      if (!request) request = requestAnimationFrame(walk);
    };
    walk();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [count]);

  return (
    <section
      ref={trackRef}
      id="work"
      aria-label="Every project"
      className="studio hall relative motion-reduce:hidden"
      style={
        { height: `${count * 62 + 110}svh`, '--glow': projects[current].accent } as CSSProperties
      }
    >
      <div className="sticky top-0 h-svh overflow-hidden [perspective:1000px]">
        <div ref={floorRef} aria-hidden className="hall-floor" />
        <div aria-hidden className="hall-floor hall-ceiling" />

        <div
          ref={introRef}
          className="shell pointer-events-none absolute inset-0 grid content-center justify-items-center gap-6 text-center"
        >
          <p className="hud text-white/60">The hall</p>
          <h2 className="max-w-[14ch] text-title">Every project has a room.</h2>
          <p className="max-w-[36ch] text-lead text-white/65">
            Walk down the hall. Step into any room to see what it is for, what broke and how I fixed
            it.
          </p>
        </div>

        <div ref={worldRef} className="absolute inset-0 [transform-style:preserve-3d]">
          {projects.map((project, index) => {
            const side = index % 2 ? 1 : -1;
            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                data-frame
                className="hall-frame group"
                style={
                  {
                    '--accent': project.accent,
                    transform: `translate(-50%, -50%) translate3d(calc(var(--reach) * ${side}), 0, ${-(LEAD + index * SPACING)}px) rotateY(calc(var(--angle) * ${-side}))`,
                  } as CSSProperties
                }
              >
                <span className="hud flex items-center justify-between text-white/55">
                  <span>Room {String(index + 1).padStart(2, '0')}</span>
                  <span>{project.kind}</span>
                </span>
                <span className="hall-picture">
                  {/* eslint-disable-next-line @next/next/no-img-element -- sized by its frame, inside a 3D scene */}
                  <img
                    src={`/projects/${project.slug}/poster.webp`}
                    alt=""
                    loading="lazy"
                    className="block aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-land group-hover:scale-[1.04]"
                  />
                </span>
                <span className="grid gap-2">
                  <span className="text-heading">{project.name}</span>
                  <span className="max-w-[44ch] text-white/65">{project.summary}</span>
                </span>
                <span className="hud flex items-center gap-3">
                  <span
                    aria-hidden
                    className="h-px w-5 bg-white transition-[width] duration-500 ease-land group-hover:w-10"
                  />
                  Enter the room
                </span>
              </Link>
            );
          })}
        </div>

        <div className="hud shell pointer-events-none absolute inset-x-0 bottom-7 flex items-center justify-between gap-6 text-white/60">
          <p>
            {String(current + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </p>
          <div aria-hidden className="h-px flex-1 bg-white/15">
            <div
              className="h-px bg-white transition-[width] duration-500 ease-land"
              style={{ width: `${((current + 1) / count) * 100}%` }}
            />
          </div>
          <p className="text-white">{projects[current].name}</p>
        </div>
      </div>
    </section>
  );
}
