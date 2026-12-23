'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface FilmProps {
  slug: string;
  label: string;
  /** Shows a pause button. Off for small previews that sit inside a link. */
  controllable?: boolean;
  className?: string;
}

/** A silent looping film that loads and plays only while it is on screen. */
export function Film({ slug, label, controllable = false, className = '' }: FilmProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByVisitor.current) {
          // Autoplay can be refused, for example in battery saver. The poster stays.
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video
        ref={ref}
        className="block aspect-[8/5] w-full object-cover"
        src={`/projects/${slug}/film.mp4`}
        poster={`/projects/${slug}/poster.webp`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {controllable && (
        <button
          type="button"
          onClick={togglePlayback}
          className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-white/85 text-ink shadow-[0_8px_24px_-8px_rgb(12_20_36/0.4)] backdrop-blur transition-transform duration-500 ease-calm active:scale-95"
          aria-label={isPlaying ? 'Pause the film' : 'Play the film'}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
        </button>
      )}
    </div>
  );
}
