import Link from 'next/link';
import { site } from '@/config/site';
import type { RoomProject } from './rooms.types';

/** Jagged lines across the broken wall. They stretch with it and keep a hairline stroke. */
const CRACKS = [
  'M58 0 L55 11 L61 19 L52 33 L57 44 L47 58 L51 71 L43 86 L46 100',
  'M61 19 L72 23 L78 32 L91 35 L100 44',
  'M52 33 L38 37 L31 48 L17 51 L8 62 L0 64',
  'M47 58 L60 66 L67 79 L80 84 L86 100',
  'M31 48 L27 63 L33 75 L28 100',
  'M72 23 L76 10 L84 0',
];

export function AboutWall({ project, room }: { project: RoomProject; room: number }) {
  return (
    <div className="wall-content wall-split">
      {/* eslint-disable-next-line @next/next/no-img-element -- a picture hung inside a 3D scene */}
      <img
        src={`/projects/${project.slug}/poster.webp`}
        alt={`${project.name} in use`}
        draggable={false}
        className="wall-picture"
      />
      <div className="grid content-center gap-[1.1em]">
        <p className="hud text-white/55">
          Room {String(room + 1).padStart(2, '0')} · {project.kind}
        </p>
        <h3 className="text-[3.2em] leading-none">{project.name}</h3>
        <p className="text-[1.3em] leading-snug">{project.tagline}</p>
        <p className="text-white/65">{project.summary}</p>
        <p className="hud text-white/55">{project.status}</p>
        <div className="flex flex-wrap gap-[0.6em] pt-[0.4em]">
          <Link href={`/work/${project.slug}`} className="button button-white">
            Read the full story
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="button button-line"
            >
              Open it
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function CrackedWall({ project }: { project: RoomProject }) {
  return (
    <>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="wall-cracks">
        {CRACKS.map((path) => (
          <path key={path} d={path} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="wall-content wall-column">
        <p className="hud text-white/55">The cracked wall · what broke</p>
        <h3 className="text-[2.3em] leading-[1.06]">{project.challenge.title}</h3>
        <div className="grid gap-[0.4em]">
          <h4 className="text-[1.2em]">What went wrong</h4>
          <p className="text-white/65 max-md:line-clamp-5">{project.challenge.problem}</p>
        </div>
        <div className="grid gap-[0.4em]">
          <h4 className="text-[1.2em]">Why it happened</h4>
          <p className="text-white/65 max-md:line-clamp-5">{project.challenge.cause}</p>
        </div>
        {project.challenge.before && (
          <p className="border-t border-white/15 pt-[1em] text-[1.2em] text-white/45 line-through decoration-1">
            {project.challenge.before}
          </p>
        )}
      </div>
    </>
  );
}

export function RebuiltWall({ project }: { project: RoomProject }) {
  return (
    <div className="wall-content wall-column">
      <p className="hud text-white/70">The wall, rebuilt · how I fixed it</p>
      <h3 className="text-[2.3em] leading-[1.06]">How I fixed it</h3>
      <p className="text-[1.1em] text-white/80 max-md:line-clamp-[9]">{project.challenge.fix}</p>
      {project.challenge.after && (
        <p className="border-t border-white/20 pt-[1em] text-[1.2em] text-[color-mix(in_srgb,var(--accent)_55%,white)]">
          {project.challenge.after}
        </p>
      )}
      {project.otherChallenges.length > 0 && (
        <div className="grid gap-[0.5em] pt-[0.6em]">
          <p className="hud text-white/55">Also fixed in this room</p>
          <ul className="grid gap-[0.3em] text-white/75">
            {project.otherChallenges.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
          <Link href={`/work/${project.slug}#challenges`} className="drawn drawn-on w-fit pb-0.5">
            Read every fix in full
          </Link>
        </div>
      )}
    </div>
  );
}

export function LobbyTitle() {
  return (
    <div className="wall-content wall-column items-center text-center">
      <p className="hud text-white/55">The lobby</p>
      <h3 className="text-[3em] leading-none">Every project is a room.</h3>
      <p className="max-w-[26em] text-white/65">
        Open a door to step inside. Each room shows what the project is for, the wall that cracked
        and the wall I rebuilt.
      </p>
    </div>
  );
}

export function DirectoryWall({
  projects,
  onEnter,
}: {
  projects: RoomProject[];
  onEnter: (room: number) => void;
}) {
  return (
    <div className="wall-content wall-split">
      <div className="grid content-start gap-[0.9em]">
        <p className="hud text-white/55">Directory · every room</p>
        <ol className="grid grid-cols-2 gap-x-[2em] gap-y-[0.35em]">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <button
                type="button"
                onClick={() => onEnter(index)}
                className="drawn flex gap-[0.8em] pb-0.5 text-left text-[1.15em]"
              >
                <span className="hud self-center text-white/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {project.name}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid content-start gap-[1em]">
        <p className="hud text-white/55">The way out</p>
        <h3 className="text-[2.2em] leading-[1.05]">Give me something hard to build.</h3>
        <p className="text-white/65">
          I am open to remote senior front end and full stack roles, and happy to walk you through
          any room here.
        </p>
        <a href={`mailto:${site.email}`} className="button button-white w-fit">
          Email me
        </a>
      </div>
    </div>
  );
}
