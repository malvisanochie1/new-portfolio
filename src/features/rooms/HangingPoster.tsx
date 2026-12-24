'use client';

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';

interface HangingPosterProps {
  image: string;
  title: string;
  line: string;
}

/** How hard the cord pulls back, and how quickly the swing dies down. */
const PULL = 30;
const DRAG = 1.05;
const CORD = 260;
const MAX_SWING = 1.15;

/** A poster on a cord. Pull it aside and let go: it swings back with the force it was given. */
export function HangingPoster({ image, title, line }: HangingPosterProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const swing = useRef({ angle: 0, speed: 0, heldAt: 0, startAngle: 0, isHeld: false, moved: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function run() {
    cancelAnimationFrame(frame.current);
    let last = performance.now();
    const step = (now: number) => {
      const state = swing.current;
      const elapsed = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (!state.isHeld) {
        state.speed += (-PULL * state.angle - DRAG * state.speed) * elapsed;
        state.angle += state.speed * elapsed;
      }
      if (rootRef.current) rootRef.current.style.transform = `rotate(${state.angle}rad)`;
      const isResting =
        !state.isHeld && Math.abs(state.angle) < 0.002 && Math.abs(state.speed) < 0.01;
      if (!isResting) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  function hold(event: ReactPointerEvent<HTMLSpanElement>) {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    const state = swing.current;
    Object.assign(state, {
      isHeld: true,
      heldAt: event.clientX,
      startAngle: state.angle,
      moved: 0,
    });
    run();
  }

  function pull(event: ReactPointerEvent<HTMLSpanElement>) {
    const state = swing.current;
    if (!state.isHeld) return;
    const offset = event.clientX - state.heldAt;
    state.moved = Math.max(state.moved, Math.abs(offset));
    const next = Math.max(-MAX_SWING, Math.min(MAX_SWING, state.startAngle + offset / CORD));
    // The speed of the hand becomes the speed of the swing when it lets go.
    state.speed = (next - state.angle) * 60;
    state.angle = next;
  }

  function release() {
    swing.current.isHeld = false;
  }

  return (
    <span
      ref={rootRef}
      className="hanging"
      onPointerDown={hold}
      onPointerMove={pull}
      onPointerUp={release}
      onPointerCancel={release}
      onClickCapture={(event) => {
        // A pull is not a press: only a still tap opens the door.
        if (swing.current.moved < 6) return;
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <span aria-hidden className="hanging-cord" />
      <span className="hanging-card">
        {/* eslint-disable-next-line @next/next/no-img-element -- a small picture inside a 3D scene */}
        <img src={image} alt="" draggable={false} loading="lazy" />
        <span className="hanging-title">{title}</span>
        <span className="hanging-line">{line}</span>
      </span>
    </span>
  );
}
