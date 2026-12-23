import type { StackScreen } from './stack.types';

/** The same screen without 3D, for browsers that cannot draw the device. */
export function FlatScreen({ screen }: { screen: StackScreen }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a rare fallback, already sized
    <img
      src={screen.src}
      alt=""
      className="absolute top-[12svh] left-1/2 max-h-[58svh] max-w-[80vw] -translate-x-1/2 rounded-2xl"
    />
  );
}
