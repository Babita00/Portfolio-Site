import { skillGroups } from '../../data/skills';
import { TechShowcase } from '../tech/TechShowcase';
import { Section } from '../ui/Section';

export function TechStack() {
  return (
    // The carousel is allowed to run past the page margins; this stops it widening the page on small screens.
    <Section id="tech-stack" title="The tools behind the work." className="overflow-x-clip" isFullBleed>
      <TechShowcase groups={skillGroups} />
    </Section>
  );
}
