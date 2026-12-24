import type { CSSProperties } from 'react';
import { HangingPoster } from './HangingPoster';

interface RoomDoorProps {
  label: string;
  title: string;
  line: string;
  accent: string;
  image?: string;
  offset: number;
  isOpen: boolean;
  onEnter: () => void;
}

/** A door with a plate, a handle and a poster on a cord. Pressing it opens it and walks through. */
export function RoomDoor({
  label,
  title,
  line,
  accent,
  image,
  offset,
  isOpen,
  onEnter,
}: RoomDoorProps) {
  return (
    <button
      type="button"
      onClick={onEnter}
      aria-label={`Enter: ${title}`}
      className="door"
      data-open={isOpen}
      style={{ '--accent': accent, '--offset': offset } as CSSProperties}
    >
      <span aria-hidden className="door-light" />
      <span className="door-leaf">
        <span className="hud door-plate">{label}</span>
        <span aria-hidden className="door-handle" />
        {image ? (
          <HangingPoster image={image} title={title} line={line} />
        ) : (
          <span className="door-sign">
            <span className="text-[1.4em]">{title}</span>
            <span className="text-white/60">{line}</span>
          </span>
        )}
      </span>
    </button>
  );
}
