import { featuredProjects, findProject } from '@/content/projects';
import { About } from '@/features/home/About';
import { HomeStage } from '@/features/home/HomeStage';
import { ProblemsSolved } from '@/features/home/ProblemsSolved';
import { ProjectIndex } from '@/features/home/ProjectIndex';
import { deviceScreen, screenPath } from '@/features/stack/device-screen';

const PHONE_ASPECT = 390 / 844;
const ENTRANCE_ACCENT = '#4C7DFF';

const stageProjects = featuredProjects.map((project) => ({
  slug: project.slug,
  name: project.name,
  summary: project.summary,
  kind: project.kind,
  status: project.status,
  accent: project.accent,
  liveUrl: project.links.find((link) => link.label.startsWith('Open'))?.href,
}));

const projectScreens = featuredProjects.map((project) => ({
  src: screenPath(project, deviceScreen(project).file),
  accent: project.accent,
}));

// The opening keeps one bright screen inside the glass, whatever the order of the projects.
const entrance = findProject('asambodo') ?? featuredProjects[0];
const screens = [
  { src: screenPath(entrance, deviceScreen(entrance).file), accent: ENTRANCE_ACCENT },
  ...projectScreens,
];

export default function HomePage() {
  return (
    <main>
      <HomeStage projects={stageProjects} screens={screens} aspect={PHONE_ASPECT} />
      {/* A white sheet that slides up over the studio. */}
      <div data-sheet className="relative -mt-[100svh] bg-white">
        <ProjectIndex />
        <ProblemsSolved />
        <About />
      </div>
    </main>
  );
}
