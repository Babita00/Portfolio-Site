import { skillGroups } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { TechLogo } from '../ui/TechLogo';

// The three large groups share the first row of the six-column grid; the two small ones share the second.
const groupSpans = ['lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-3', 'lg:col-span-3'];

export function TechStack() {
  return (
    <section id="tech-stack" className="page-x py-20 sm:py-28" aria-labelledby="tech-stack-title">
      <SectionHeading id="tech-stack-title" index="03" label="Stack" title="The tools behind the work." />

      <div className="mt-12 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={(index % 3) * 0.06} className={groupSpans[index]}>
            <div className="h-full rounded-2xl border border-line bg-paper-card p-5 sm:p-6">
              <h3 className="flex items-baseline justify-between">
                <span className="text-xl font-bold tracking-tight">{group.title}</span>
                <span className="font-mono text-xs text-ink-faint" aria-hidden="true">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium text-ink-soft transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-ink"
                  >
                    <TechLogo name={item} size={18} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
