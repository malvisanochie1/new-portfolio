import type { Project } from '../project.types';
import { asambodo } from './asambodo';
import { callTime } from './call-time';
import { eumasom } from './eumasom';
import { gbemibakes } from './gbemibakes';
import { kozy } from './kozy';
import { letsfly } from './letsfly';
import { metroFortune } from './metro-fortune';
import { recapsom } from './recapsom';
import { selit } from './selit';
import { tarra } from './tarra';
import { vidsof } from './vidsof';
import { vyre } from './vyre';
import { welcheq } from './welcheq';

/** The six projects on the walk, in the order a visitor meets them. */
export const featuredProjects: Project[] = [asambodo, callTime, welcheq, letsfly, recapsom, selit];

export const projects: Project[] = [
  ...featuredProjects,
  gbemibakes,
  eumasom,
  kozy,
  vyre,
  tarra,
  vidsof,
  metroFortune,
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectAfter(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
