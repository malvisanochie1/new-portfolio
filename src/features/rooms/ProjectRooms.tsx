'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { RoomDoor } from './RoomDoor';
import { AboutWall, CrackedWall, DirectoryWall, LobbyTitle, RebuiltWall } from './RoomWalls';
import type { Door, RoomProject } from './rooms.types';

const LOBBY = -1;
const LOBBY_ACCENT = '#4c7dff';
const WALLS = [0, 1, 2, 3];
/** Degrees of turn for each pixel dragged, and for each press of an arrow key. */
const DRAG_TURN = 0.16;
const KEY_TURN = 45;

interface Size {
  /** Half the width of a wall, its height, and how far the eye sits from the picture plane. */
  reach: number;
  height: number;
  lens: number;
}

function measure(): Size {
  const isNarrow = window.innerWidth < 768;
  return isNarrow
    ? { reach: 600, height: 1020, lens: Math.max(340, window.innerHeight * 0.45) }
    : { reach: 900, height: 780, lens: Math.max(620, window.innerWidth * 0.5) };
}

function doorsFor(room: number, count: number): Door[] {
  if (room === LOBBY) {
    return [
      { wall: 0, offset: -0.78, room: 0 },
      { wall: 0, offset: 0.78, room: 1 },
      { wall: 1, offset: 0, room: 2 },
      { wall: 3, offset: 0, room: 3 },
    ];
  }
  return [
    { wall: 2, offset: -0.6, room: LOBBY },
    { wall: 2, offset: 0, room: (room + 1) % count },
    { wall: 2, offset: 0.6, room: (room + 2) % count },
  ];
}

function ease(value: number): number {
  return value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;
}

function clamp(value: number, low = 0, high = 1): number {
  return Math.min(high, Math.max(low, value));
}

/** Rooms to walk through. Scroll to the front door, then drag or use the arrow keys to look around. */
export function ProjectRooms({ projects }: { projects: RoomProject[] }) {
  const trackRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const view = useRef({ yaw: 0, aim: 0, pitch: 0, tilt: 0, step: 0, entry: 0, dragged: 0 });
  const isBusy = useRef(false);
  const [room, setRoom] = useState(LOBBY);
  const [openDoor, setOpenDoor] = useState<number | null>(null);
  const [size, setSize] = useState<Size>({ reach: 900, height: 780, lens: 720 });

  const project = room === LOBBY ? undefined : projects[room];
  const doors = doorsFor(room, projects.length);
  const accent = project?.accent ?? LOBBY_ACCENT;

  useEffect(() => {
    const track = trackRef.current;
    const scene = viewRef.current;
    if (!track || !scene) return;
    let frame = 0;
    let isSeen = false;
    let current = measure();
    setSize(current);

    const render = () => {
      frame = isSeen ? requestAnimationFrame(render) : 0;
      const state = view.current;
      const rect = track.getBoundingClientRect();
      // The first screen of scrolling opens the front door and walks in.
      const arrival = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
      state.entry = clamp((arrival - 0.12) / 0.7);
      state.yaw += (state.aim - state.yaw) * 0.14;
      state.pitch += (state.tilt - state.pitch) * 0.14;
      const back = (1 - ease(state.entry)) * -current.reach * 0.55;
      if (cameraRef.current) {
        cameraRef.current.style.transform = `translateZ(${(current.lens + back + state.step).toFixed(1)}px) rotateX(${state.pitch.toFixed(2)}deg) rotateY(${state.yaw.toFixed(2)}deg)`;
      }
      if (gateRef.current)
        gateRef.current.style.setProperty('--open', ease(state.entry).toFixed(3));
    };
    const watch = new IntersectionObserver(([entry]) => {
      isSeen = entry.isIntersecting;
      if (isSeen && !frame) frame = requestAnimationFrame(render);
    });
    watch.observe(track);
    const resize = () => {
      current = measure();
      setSize(current);
    };
    window.addEventListener('resize', resize);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /** Runs one movement to its end, calling `draw` with a value from 0 to 1. */
  const play = useCallback((duration: number, draw: (amount: number) => void) => {
    return new Promise<void>((resolve) => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        const amount = clamp((now - startedAt) / duration);
        draw(amount);
        if (amount < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
  }, []);

  const enter = useCallback(
    async (target: number, door?: Door, doorIndex?: number) => {
      if (isBusy.current || view.current.entry < 0.98) return;
      isBusy.current = true;
      const state = view.current;
      const veil = veilRef.current;
      if (door) {
        const facing = door.wall * 90 + (Math.atan(door.offset) * 180) / Math.PI;
        // Turn the short way round to face the door.
        state.aim = state.yaw + ((((facing - state.yaw) % 360) + 540) % 360) - 180;
        setOpenDoor(doorIndex ?? null);
        await play(520, () => undefined);
      }
      await play(760, (amount) => {
        state.step = ease(amount) * size.reach * 0.86;
        if (veil) veil.style.opacity = String(clamp((amount - 0.45) / 0.5));
      });
      setRoom(target);
      setOpenDoor(null);
      Object.assign(state, { yaw: 0, aim: 0, pitch: 0, tilt: 0 });
      await play(680, (amount) => {
        state.step = (1 - ease(amount)) * -size.reach * 0.4;
        if (veil) veil.style.opacity = String(1 - amount);
      });
      state.step = 0;
      isBusy.current = false;
    },
    [play, size.reach],
  );

  const face = useCallback((wall: number) => {
    const state = view.current;
    state.aim = state.yaw + ((((wall * 90 - state.yaw) % 360) + 540) % 360) - 180;
    state.tilt = 0;
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (view.current.entry < 0.98 || event.target instanceof HTMLInputElement) return;
      if (event.key === 'ArrowLeft' || event.key === 'a') view.current.aim -= KEY_TURN;
      else if (event.key === 'ArrowRight' || event.key === 'd') view.current.aim += KEY_TURN;
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const held = useRef<{ x: number; y: number } | null>(null);

  return (
    <section
      ref={trackRef}
      id="work"
      aria-label="Every project, as rooms to walk through"
      className="studio relative h-[210svh] motion-reduce:hidden"
      style={{ '--glow': accent, '--accent': accent } as CSSProperties}
    >
      <div
        ref={viewRef}
        className="rooms sticky top-0 h-svh touch-pan-y overflow-hidden select-none"
        style={
          {
            perspective: `${size.lens}px`,
            '--reach': `${size.reach}px`,
            '--tall': `${size.height}px`,
          } as CSSProperties
        }
        onPointerDown={(event) => {
          held.current = { x: event.clientX, y: event.clientY };
          view.current.dragged = 0;
        }}
        onPointerMove={(event) => {
          if (!held.current || isBusy.current) return;
          const state = view.current;
          const moved = event.clientX - held.current.x;
          state.dragged += Math.abs(moved);
          state.aim -= moved * DRAG_TURN;
          state.tilt = clamp(state.tilt + (event.clientY - held.current.y) * 0.05, -9, 9);
          held.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={() => (held.current = null)}
        onPointerLeave={() => (held.current = null)}
        onPointerCancel={() => (held.current = null)}
        onClickCapture={(event) => {
          // Looking around is not a press: a drag must never open a door or a link.
          if (view.current.dragged < 8) return;
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        <div ref={cameraRef} className="rooms-camera">
          <div className="room-floor" />
          <div className="room-ceiling" />
          {WALLS.map((wall) => (
            <div
              key={`${room}-${wall}`}
              className="room-wall"
              data-kind={project && wall === 1 ? 'broken' : project && wall === 3 ? 'mended' : ''}
              style={{ transform: `rotateY(${-wall * 90}deg) translateZ(calc(var(--reach) * -1))` }}
            >
              {project && wall === 0 && <AboutWall project={project} room={room} />}
              {project && wall === 1 && <CrackedWall project={project} />}
              {project && wall === 3 && <RebuiltWall project={project} />}
              {!project && wall === 0 && <LobbyTitle />}
              {!project && wall === 2 && (
                <DirectoryWall projects={projects} onEnter={(target) => enter(target)} />
              )}
              {doors.map((door, index) => {
                if (door.wall !== wall) return null;
                const beyond = door.room === LOBBY ? undefined : projects[door.room];
                return (
                  <RoomDoor
                    key={`${door.wall}-${door.offset}`}
                    label={
                      beyond
                        ? `Room ${String(door.room + 1).padStart(2, '0')}`
                        : 'Back to the lobby'
                    }
                    title={beyond ? beyond.name : 'The lobby'}
                    line={beyond ? beyond.tagline : 'Every door, in one place'}
                    accent={beyond ? beyond.accent : LOBBY_ACCENT}
                    image={beyond ? `/projects/${beyond.slug}/poster.webp` : undefined}
                    offset={door.offset}
                    isOpen={openDoor === index}
                    onEnter={() => enter(door.room, door, index)}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div
          ref={veilRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-studio opacity-0"
        />

        {/* The front door: two panels that slide apart as the visitor scrolls up to it. */}
        <div ref={gateRef} aria-hidden className="gate">
          <span className="gate-leaf gate-left">
            <span className="hud">Malvis</span>
          </span>
          <span className="gate-leaf gate-right">
            <span className="hud">Projects · {String(projects.length).padStart(2, '0')} rooms</span>
          </span>
        </div>

        <div className="hud shell pointer-events-none absolute inset-x-0 top-[5.25rem] flex justify-between gap-6 text-white/60">
          <p className="text-white">
            {project ? `Room ${String(room + 1).padStart(2, '0')} · ${project.name}` : 'The lobby'}
          </p>
          <p className="hidden md:block">Drag to look around · Arrow keys to turn</p>
        </div>

        <div className="hud shell absolute inset-x-0 bottom-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(project
              ? ['About', 'What broke', 'Doors', 'The fix']
              : ['Welcome', 'Door 03', 'Directory', 'Door 04']
            ).map((label, wall) => (
              <button key={label} type="button" onClick={() => face(wall)} className="chip">
                {label}
              </button>
            ))}
          </div>
          {project ? (
            <Link href={`/work/${project.slug}`} className="chip bg-white text-ink">
              Read the full story
            </Link>
          ) : (
            <p className="text-white/55 md:hidden">Drag to look around</p>
          )}
        </div>
      </div>
    </section>
  );
}
