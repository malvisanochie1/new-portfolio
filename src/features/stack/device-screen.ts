import type { Project, Screen } from '@/content/project.types';

export function deviceScreen(project: Project): Screen {
  const screen = project.screens.find((item) => item.file === project.device);
  if (!screen) throw new Error(`${project.slug} has no screen called ${project.device}`);
  return screen;
}

export function screenPath(project: Project, file: string): string {
  return `/projects/${project.slug}/${file}.webp`;
}
