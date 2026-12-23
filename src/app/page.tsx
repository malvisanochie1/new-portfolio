import { featuredProjects } from '@/content/projects';
import { About } from '@/features/home/About';
import { ProblemsSolved } from '@/features/home/ProblemsSolved';
import { ProjectIndex } from '@/features/home/ProjectIndex';
import { Journey } from '@/features/journey/Journey';
import { toStation } from '@/features/journey/to-station';

const stations = featuredProjects.map(toStation);

export default function HomePage() {
  return (
    <main>
      <Journey stations={stations} />
      <ProjectIndex />
      <ProblemsSolved />
      <About />
    </main>
  );
}
