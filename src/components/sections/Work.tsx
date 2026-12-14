import { projects } from '../../data/projects';
import { ProjectTile } from '../projects/ProjectTile';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

// Width of each tile, in project order, on the six-column desktop grid. Every pair fills a row,
// and the wide tiles fall on the projects whose screenshots are wide.
const tileSpans = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3'];

export function Work() {
  return (
    <section id="work" className="page-x py-20 sm:py-28" aria-labelledby="work-title">
      <SectionHeading id="work-title" title="Projects" />

      <ul className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <li key={project.slug} className={tileSpans[index]}>
            <Reveal delay={(index % 2) * 0.08} className="h-full">
              <ProjectTile project={project} index={String(index + 1).padStart(2, '0')} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
