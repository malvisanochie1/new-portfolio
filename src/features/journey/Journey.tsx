'use client';

import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/config/site';
import type { Station } from './journey.types';
import type { World } from './scene/create-world';

interface JourneyProps {
  stations: Station[];
}

const SCREENS_PER_STOP = 1.05;

export function Journey({ stations }: JourneyProps) {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasWorld, setHasWorld] = useState(false);
  const [stop, setStop] = useState(0);
  const stopCount = stations.length;

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let world: World | undefined;
    let isCancelled = false;

    const readScroll = () => {
      const travelled = -track.getBoundingClientRect().top;
      const progress = travelled / (window.innerHeight * SCREENS_PER_STOP);
      const bounded = Math.min(stopCount, Math.max(0, progress));
      world?.setProgress(bounded);
      setStop(Math.round(bounded));
    };
    const readPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      world?.setPointer(
        (event.clientX / window.innerWidth) * 2 - 1,
        (event.clientY / window.innerHeight) * 2 - 1,
      );
    };
    const handleResize = () => {
      world?.resize();
      readScroll();
    };
    const visibility = new IntersectionObserver(([entry]) =>
      world?.setActive(entry.isIntersecting),
    );

    // The scene loads after the page is readable, so it never delays the first view.
    import('./scene/create-world')
      .then(({ createWorld }) => {
        if (isCancelled) return;
        world = createWorld(canvas, stations);
        setHasWorld(true);
        visibility.observe(track);
        readScroll();
      })
      .catch(() => setHasWorld(false));

    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', readPointer, { passive: true });
    return () => {
      isCancelled = true;
      visibility.disconnect();
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', readPointer);
      world?.dispose();
    };
  }, [stations, stopCount]);

  function walkTo(target: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.offsetTop + target * window.innerHeight * SCREENS_PER_STOP;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  return (
    <section
      ref={trackRef}
      aria-label="A walk through six projects"
      className="relative bg-mist"
      style={{ height: hasWorld ? `${(stopCount * SCREENS_PER_STOP + 1) * 100}svh` : '100svh' }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* A still of the entrance. It stays for visitors who prefer no motion or have no WebGL. */}
        <picture aria-hidden>
          <source media="(max-aspect-ratio: 9/10)" srcSet="/entrance-tall.webp" />
          <img
            src="/entrance-wide.webp"
            alt=""
            className="absolute inset-0 size-full object-cover"
            fetchPriority="high"
          />
        </picture>
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`absolute inset-0 size-full transition-opacity duration-[1600ms] ease-calm ${hasWorld ? 'opacity-100' : 'opacity-0'}`}
        />

        <div
          inert={stop !== 0}
          className={`shell relative flex h-full flex-col justify-between pt-28 pb-24 transition-[opacity,transform] duration-[900ms] ease-calm md:pt-36 ${stop === 0 ? '' : '-translate-y-10 opacity-0'}`}
        >
          <h1 className="text-[clamp(3.6rem,13.2vw,12.5rem)] leading-[0.86] tracking-[-0.055em]">
            Chisom
            <br />
            Malvis
          </h1>
          <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[31ch] text-xl leading-snug md:text-2xl">
              {site.role}. I build complete products, and I write down what broke and how I fixed
              it.
            </p>
            <div className="flex flex-wrap gap-3">
              {hasWorld && (
                <button type="button" onClick={() => walkTo(1)} className="button button-solid">
                  Walk through my work <ArrowDown size={18} aria-hidden />
                </button>
              )}
              <a href="#work" className={`button ${hasWorld ? 'button-soft' : 'button-solid'}`}>
                See every project
              </a>
            </div>
          </div>
        </div>

        {hasWorld &&
          stations.map((station, index) => {
            const isHere = stop === index + 1;
            const isTextLeft = index % 2 === 0;
            return (
              <div
                key={station.slug}
                inert={!isHere}
                className={`pointer-events-none absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-calm max-md:bg-[linear-gradient(to_top,rgb(238_242_246/0.94)_30%,transparent_58%)] ${isHere ? '' : 'translate-y-8 opacity-0'}`}
              >
                <div
                  className={`shell flex h-full items-end pb-24 md:items-center md:pb-0 ${isTextLeft ? '' : 'md:justify-end'}`}
                >
                  <div className="pointer-events-auto grid w-full gap-4 md:w-[min(27rem,38vw)] md:gap-6">
                    <p className="hidden text-[0.95rem] text-slate md:block">
                      {station.kind}. {station.status}.
                    </p>
                    <h2 className="text-[clamp(2.6rem,5.6vw,5.25rem)] leading-[0.95] tracking-[-0.045em]">
                      {station.name}
                    </h2>
                    <p className="max-w-[38ch] leading-normal md:text-lg">{station.summary}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Link href={`/work/${station.slug}`} className="button button-solid">
                        Read the full story <ArrowRight size={18} aria-hidden />
                      </Link>
                      {station.liveUrl && (
                        <a
                          href={station.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="button button-soft"
                        >
                          Open it <ArrowUpRight size={18} aria-hidden />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

        {hasWorld && (
          <div className="absolute inset-x-0 bottom-0 pb-5">
            <div className="shell flex items-center gap-5">
              <div className="flex flex-1 gap-1.5 md:gap-3">
                {stations.map((station, index) => (
                  <button
                    key={station.slug}
                    type="button"
                    onClick={() => walkTo(index + 1)}
                    aria-label={`Go to ${station.name}`}
                    aria-current={stop === index + 1}
                    className="group flex-1 py-3 text-left"
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-ink/12">
                      <span
                        className={`block h-full origin-left rounded-full bg-ink transition-transform duration-[900ms] ease-calm ${stop > index ? '' : 'scale-x-0'}`}
                      />
                    </span>
                    <span
                      className={`mt-2 hidden text-sm transition-colors duration-500 md:block ${stop === index + 1 ? 'text-ink' : 'text-slate group-hover:text-ink'}`}
                    >
                      {station.name}
                    </span>
                  </button>
                ))}
              </div>
              <a href="#work" className="text-link shrink-0 py-3 text-sm">
                Skip the walk
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
