import Image from 'next/image';
import type { Screen } from '@/content/project.types';

interface DeviceFrameProps {
  slug: string;
  screen: Screen;
}

const FRAME_STYLES: Record<Screen['frame'], string> = {
  phone: 'rounded-[2.4rem] bg-ink p-2 [&_img]:rounded-[1.95rem]',
  desktop: 'overflow-hidden rounded-2xl bg-white ring-1 ring-ink/8',
  plain: 'overflow-hidden rounded-2xl',
};

const SIZES: Record<Screen['frame'], string> = {
  phone: '(max-width: 640px) 70vw, 20rem',
  desktop: '(max-width: 900px) 100vw, 60rem',
  plain: '(max-width: 900px) 100vw, 60rem',
};

export function DeviceFrame({ slug, screen }: DeviceFrameProps) {
  return (
    <div className={`shadow-[0_40px_70px_-40px_rgb(12_20_36/0.5)] ${FRAME_STYLES[screen.frame]}`}>
      {screen.frame === 'desktop' && (
        <div className="flex gap-1.5 border-b border-line/70 bg-snow px-4 py-3" aria-hidden>
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </div>
      )}
      <Image
        src={`/projects/${slug}/${screen.file}.webp`}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={SIZES[screen.frame]}
        className="block h-auto w-full"
      />
    </div>
  );
}
