import { DeviceFrame } from '@/components/ui/DeviceFrame';
import type { Project } from '@/content/project.types';

/** Every screen on one wall of soft colour: wide ones first, then the phones side by side. */
export function Screens({ project }: { project: Project }) {
  const wideScreens = project.screens.filter((screen) => screen.frame !== 'phone');
  const phoneScreens = project.screens.filter((screen) => screen.frame === 'phone');

  return (
    <section
      id="screens"
      className="scroll-mt-20 bg-[color-mix(in_srgb,var(--accent)_11%,#f3f4f6)] py-section"
    >
      <div className="shell grid gap-block">
        <h2 className="text-title">See it</h2>
        {wideScreens.length > 0 && (
          <div className="grid gap-block">
            {wideScreens.map((screen, index) => {
              const isTall = screen.height > screen.width;
              return (
                <figure
                  key={screen.file}
                  className={`grid gap-5 ${isTall ? 'w-full max-w-xl' : 'w-full md:w-[82%]'} ${index % 2 ? 'md:justify-self-end' : ''}`}
                >
                  <DeviceFrame slug={project.slug} screen={screen} />
                  <figcaption className="text-quiet">{screen.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        )}
        {phoneScreens.length > 0 && (
          <ul className="-mx-[clamp(1.25rem,4.6vw,6rem)] flex snap-x snap-mandatory [scrollbar-width:none] gap-7 overflow-x-auto px-[clamp(1.25rem,4.6vw,6rem)] pb-4 md:gap-[clamp(2rem,4vw,5rem)]">
            {phoneScreens.map((screen) => (
              <li
                key={screen.file}
                className="w-[64vw] shrink-0 snap-center sm:w-[17rem] lg:w-[clamp(15rem,20vw,22rem)]"
              >
                <figure className="grid gap-5">
                  <DeviceFrame slug={project.slug} screen={screen} />
                  <figcaption className="text-quiet">{screen.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
