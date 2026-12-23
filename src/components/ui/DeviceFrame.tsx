import Image from 'next/image';
import type { Screen } from '@/content/project.types';

interface DeviceFrameProps {
  slug: string;
  screen: Screen;
}

const FRAME_STYLES: Record<Screen['frame'], string> = {
  phone: 'rounded-[2.1rem] bg-studio p-[0.4rem] [&_img]:rounded-[1.75rem]',
  desktop: 'overflow-hidden rounded-lg',
  plain: 'overflow-hidden rounded-lg',
};

const SIZES: Record<Screen['frame'], string> = {
  phone: '(max-width: 640px) 70vw, 22rem',
  desktop: '(max-width: 900px) 100vw, 80vw',
  plain: '(max-width: 900px) 100vw, 80vw',
};

export function DeviceFrame({ slug, screen }: DeviceFrameProps) {
  return (
    <div className={FRAME_STYLES[screen.frame]}>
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
