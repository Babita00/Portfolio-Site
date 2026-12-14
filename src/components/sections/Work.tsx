import { projects } from '../../data/projects';
import { FeaturedProject, type FeaturedComposition } from '../projects/FeaturedProject';
import { SecondaryProject } from '../projects/SecondaryProject';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

// The flagship projects, in order, and the layout each one is shown in. Every other project is secondary.
const featuredLayouts: Record<string, FeaturedComposition> = {
  'international-education': 'crm',
  'interview-for-you': 'interview',
};

const numbered = projects.map((project, index) => ({ project, index: String(index + 1).padStart(2, '0') }));
const featured = numbered.filter(({ project }) => featuredLayouts[project.slug]);
const secondary = numbered.filter(({ project }) => !featuredLayouts[project.slug]);

export function Work() {
  return (
    <Section id="work" title="Projects">
      <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8">
        {featured.map(({ project, index }) => (
          <FeaturedProject key={project.slug} project={project} index={index} composition={featuredLayouts[project.slug]} />
        ))}
      </div>

      <ul className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-2">
        {secondary.map(({ project, index }, position) => (
          <li key={project.slug}>
            <Reveal delay={(position % 2) * 0.08} className="h-full">
              <SecondaryProject project={project} index={index} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
