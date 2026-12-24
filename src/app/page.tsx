import { featuredProjects, projects } from '@/content/projects';
import { About } from '@/features/home/About';
import { HomeStage } from '@/features/home/HomeStage';
import { ProblemsSolved } from '@/features/home/ProblemsSolved';
import { ProjectIndex } from '@/features/home/ProjectIndex';
import { ProjectRooms } from '@/features/rooms/ProjectRooms';
import { deviceScreen, screenPath } from '@/features/stack/device-screen';

const PHONE_ASPECT = 390 / 844;
const ENTRANCE_ACCENT = '#4C7DFF';

const entrance = featuredProjects[0];
const screens = [
  { src: screenPath(entrance, deviceScreen(entrance).file), accent: ENTRANCE_ACCENT },
];

const roomProjects = projects.map((project) => {
  const [challenge, ...others] = project.challenges;
  return {
    slug: project.slug,
    name: project.name,
    tagline: project.tagline,
    summary: project.summary,
    kind: project.kind,
    status: project.status,
    accent: project.accent,
    liveUrl: project.links.find((link) => link.label.startsWith('Open'))?.href,
    challenge,
    otherChallenges: others.map((other) => other.title),
  };
});

export default function HomePage() {
  return (
    <main>
      <HomeStage projects={[]} screens={screens} aspect={PHONE_ASPECT} />
      {/* The rooms rise over the studio, and the reading pages follow it. */}
      <div className="relative -mt-[100svh]">
        <ProjectRooms projects={roomProjects} />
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
