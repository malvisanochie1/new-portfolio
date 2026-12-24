'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useRef, type CSSProperties, type PointerEvent } from 'react';
import { Film } from '@/components/ui/Film';

interface ProjectCardProps {
  index: number;
  slug: string;
  name: string;
  summary: string;
  kind: string;
  status: string;
  platforms: string;
  accent: string;
}

/** How far the display leans toward the pointer, in degrees. */
const LEAN = 5;

/** A project shown as a small display that leans toward the pointer and catches the light. */
export function ProjectCard({
  index,
  slug,
  name,
  summary,
  kind,
  status,
  platforms,
  accent,
}: ProjectCardProps) {
  const displayRef = useRef<HTMLDivElement>(null);

  function lean(event: PointerEvent<HTMLAnchorElement>) {
    const display = displayRef.current;
    if (!display || event.pointerType !== 'mouse') return;
    const box = display.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width;
    const down = (event.clientY - box.top) / box.height;
    display.style.setProperty('--lean-x', `${((0.5 - down) * LEAN).toFixed(2)}deg`);
    display.style.setProperty('--lean-y', `${((across - 0.5) * LEAN).toFixed(2)}deg`);
    display.style.setProperty('--light-x', `${(across * 100).toFixed(1)}%`);
    display.style.setProperty('--light-y', `${(down * 100).toFixed(1)}%`);
  }

  function settle() {
    displayRef.current?.style.setProperty('--lean-x', '0deg');
    displayRef.current?.style.setProperty('--lean-y', '0deg');
  }

  return (
    <Link
      href={`/work/${slug}`}
      className="work-card group"
      style={{ '--accent': accent } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      <div className="hud flex items-center justify-between text-quiet">
        <span className="flex items-center gap-3">
          <span className="text-ink">{String(index + 1).padStart(2, '0')}</span>
          <span
            aria-hidden
            className="h-px w-6 bg-line transition-[width,background] duration-500 ease-land group-hover:w-12 group-hover:bg-(--accent)"
          />
          {kind}
        </span>
        <span className="hidden sm:block">{platforms}</span>
      </div>

      <div className="[perspective:1200px]">
        <div ref={displayRef} className="work-display">
          <Film slug={slug} label={`${name} in use`} className="rounded-[0.7rem]" />
          <span aria-hidden className="work-light" />
          <span className="hud work-status">
            <span aria-hidden className="size-1.5 rounded-full bg-(--accent)" />
            {status}
          </span>
          <span aria-hidden className="work-open">
            <ArrowUpRight strokeWidth={1.5} />
          </span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-8">
        <h3 className="text-heading">{name}</h3>
        <p className="max-w-[44ch] text-quiet sm:justify-self-end">{summary}</p>
      </div>
    </Link>
  );
}
