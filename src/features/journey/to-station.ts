import type { Project, Screen } from '@/content/project.types';
import type { Station } from './journey.types';

/** The screens each project shows in the walk. The first one stands in front. */
const WALK_SCREENS: Record<string, string[]> = {
  asambodo: ['builder', 'tailor'],
  'call-time': ['control-panel'],
  welcheq: ['overview', 'patient'],
  letsfly: ['home', 'ticket'],
  recapsom: ['studio', 'recaps'],
  selit: ['web-home', 'app-home'],
};

function findScreen(project: Project, file: string): Screen {
  const screen = project.screens.find((item) => item.file === file);
  if (!screen) throw new Error(`${project.slug} has no screen called ${file}`);
  return screen;
}

export function toStation(project: Project): Station {
  return {
    slug: project.slug,
    name: project.name,
    summary: project.summary,
    kind: project.kind,
    status: project.status,
    accent: project.accent,
    liveUrl: project.links.find((link) => link.label.startsWith('Open'))?.href,
    screens: WALK_SCREENS[project.slug].map((file) => {
      const { frame, width, height } = findScreen(project, file);
      return { src: `/projects/${project.slug}/${file}.webp`, frame, width, height };
    }),
  };
}
