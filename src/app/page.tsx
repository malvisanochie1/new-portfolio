import { featuredProjects, projects } from '@/content/projects';
import { About } from '@/features/home/About';
import { HomeStage } from '@/features/home/HomeStage';
import { ProblemsSolved } from '@/features/home/ProblemsSolved';
import { ProjectHall } from '@/features/home/ProjectHall';
import { ProjectIndex } from '@/features/home/ProjectIndex';
import { deviceScreen, screenPath } from '@/features/stack/device-screen';

const PHONE_ASPECT = 390 / 844;
const ENTRANCE_ACCENT = '#4C7DFF';

const entrance = featuredProjects[0];
const screens = [
  { src: screenPath(entrance, deviceScreen(entrance).file), accent: ENTRANCE_ACCENT },
];

const hallProjects = projects.map((project) => ({
  slug: project.slug,
  name: project.name,
  summary: project.summary,
  kind: project.kind,
  accent: project.accent,
}));

export default function HomePage() {
  return (
    <main>
      <HomeStage projects={[]} screens={screens} aspect={PHONE_ASPECT} />
      {/* The hall rises over the studio, and the reading pages follow it. */}
      <div className="relative -mt-[100svh]">
        <ProjectHall projects={hallProjects} />
        <div data-sheet className="bg-white">
          {/* Visitors who ask for less motion get the same projects as a plain list. */}
          <div id="projects" className="hidden motion-reduce:block">
            <ProjectIndex />
          </div>
          <ProblemsSolved />
          <About />
        </div>
      </div>
    </main>
  );
}
