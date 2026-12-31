'use client';

import { useEffect, useState, type RefObject } from 'react';
import type { StackScene } from './scene/create-stack-scene';
import { getMotionMode, isTouchScreen } from './motion-mode';
import { blendPoses, restAtStops, withoutSpins } from './scroll-stops';
import type { LabelPosition, LayerKind, StackPose, StackScreen } from './stack.types';

interface StackStageOptions {
  trackRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  screens: StackScreen[];
  layers: LayerKind[];
  aspect: number;
  /** One pose per stop, for a tall screen and for a wide one. */
  getPoses: (isPortrait: boolean) => StackPose[];
  /** Screen heights between two stops. */
  stopLength: number;
  onLabels?: (labels: LabelPosition[], open: number) => void;
}

interface StackStage {
  isReady: boolean;
  /** True when the browser cannot draw the device. The words still follow the scroll. */
  hasFailed: boolean;
  stop: number;
}

const ASSEMBLE_DELAY_MS = 450;

/** Connects the 3D device to the scroll position of a tall track. */
export function useStackStage(options: StackStageOptions): StackStage {
  const { trackRef, canvasRef, screens, layers, aspect, getPoses, stopLength, onLabels } = options;
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track || !canvas) return;
    const motion = getMotionMode();
    const readPoses = () => {
      const poses = getPoses(window.innerWidth / window.innerHeight < 0.9);
      return motion === 'gentle' ? withoutSpins(poses) : poses;
    };

    let stage: StackScene | undefined;
    let isCancelled = false;
    let hasAssembled = false;
    let assembleTimer = 0;
    let poses = readPoses();

    const followScroll = () => {
      // The canvas keeps its height when a phone's address bar slides away. The window does not.
      const screenHeight = canvas.clientHeight || window.innerHeight;
      const travelled = -track.getBoundingClientRect().top / (screenHeight * stopLength);
      const progress = Math.min(poses.length - 1, Math.max(0, travelled));
      setStop(Math.round(progress));
      if (!hasAssembled) return;
      if (motion === 'still') {
        stage?.setPose(poses[Math.round(progress)]);
        stage?.settle();
      } else {
        stage?.setPose(blendPoses(poses, restAtStops(progress)));
      }
    };
    const followPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      stage?.setPointer(
        (event.clientX / window.innerWidth) * 2 - 1,
        (event.clientY / window.innerHeight) * 2 - 1,
      );
    };
    let heldAt: { x: number; y: number } | null = null;
    const hold = (event: PointerEvent) => {
      const isOnControl = event.target instanceof Element && event.target.closest('a, button');
      if (!hasAssembled || isOnControl || window.scrollY > window.innerHeight * 0.4) return;
      heldAt = { x: event.clientX, y: event.clientY };
    };
    const turn = (event: PointerEvent) => {
      if (!heldAt) return;
      stage?.drag(
        (event.clientX - heldAt.x) / window.innerWidth,
        (event.clientY - heldAt.y) / window.innerHeight,
      );
      heldAt = { x: event.clientX, y: event.clientY };
    };
    const letGo = () => {
      if (!heldAt) return;
      heldAt = null;
      stage?.release();
    };
    const handleResize = () => {
      poses = readPoses();
      stage?.resize();
      followScroll();
    };
    const visibility = new IntersectionObserver(([entry]) =>
      stage?.setActive(entry.isIntersecting),
    );

    // The scene loads after the page is readable, so it never delays the first view.
    import('./scene/create-stack-scene')
      .then(({ createStackScene }) => {
        if (isCancelled) return;
        stage = createStackScene(canvas, {
          screens,
          layers,
          aspect,
          motion,
          isLight: isTouchScreen(),
          onLabels,
        });
        // It arrives in pieces and puts itself together.
        const arrival = poses[0];
        stage.setPose({
          ...arrival,
          open: 0.85,
          turn: arrival.turn - (motion === 'gentle' ? 0 : 1.5),
          scale: arrival.scale * 0.8,
        });
        stage.settle();
        setIsReady(true);
        visibility.observe(track);
        assembleTimer = window.setTimeout(
          () => {
            hasAssembled = true;
            followScroll();
          },
          motion === 'still' ? 0 : ASSEMBLE_DELAY_MS,
        );
      })
      .catch(() => setHasFailed(true));

    followScroll();
    window.addEventListener('scroll', followScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', followPointer, { passive: true });
    track.addEventListener('pointerdown', hold);
    window.addEventListener('pointermove', turn, { passive: true });
    window.addEventListener('pointerup', letGo);
    window.addEventListener('pointercancel', letGo);
    return () => {
      isCancelled = true;
      window.clearTimeout(assembleTimer);
      visibility.disconnect();
      window.removeEventListener('scroll', followScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', followPointer);
      track.removeEventListener('pointerdown', hold);
      window.removeEventListener('pointermove', turn);
      window.removeEventListener('pointerup', letGo);
      window.removeEventListener('pointercancel', letGo);
      stage?.dispose();
    };
  }, [trackRef, canvasRef, screens, layers, aspect, getPoses, stopLength, onLabels]);

  return { isReady, hasFailed, stop };
}
