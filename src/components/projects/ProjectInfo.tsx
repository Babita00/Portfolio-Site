import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { FeaturedCopy, Project } from '../../types/project';
import { SiteLinkItem } from '../ui/SiteLinkItem';
import { TechList } from '../ui/TechList';
import { ProjectMeta } from './ProjectMeta';

export type ProjectTone = 'accent' | 'sky';

const toneStyles: Record<ProjectTone, { link: string; button: string }> = {
  accent: {
    link: 'hover:text-accent',
    button: 'bg-accent text-paper hover:bg-accent-hover',
  },
  sky: {
    link: 'hover:text-sky-300',
    button: 'bg-sky-300 text-paper hover:bg-sky-200',
  },
};

interface ProjectInfoProps {
  project: Project;
  featured: FeaturedCopy;
  index: string;
  tone: ProjectTone;
  /**
   * Where the key figures appear under the summary: always, only on screens too small for the showcase to
   * carry them itself, or never.
   */
  facts: 'always' | 'below-desktop' | 'never';
}

/** The words of a flagship showcase: what it is, what it is built with, and the way into its case study. */
const factsVisibility = { always: '', 'below-desktop': 'lg:hidden' } as const;

export function ProjectInfo({ project, featured, index, tone, facts }: ProjectInfoProps) {
  const styles = toneStyles[tone];
  const caseStudyPath = `/work/${project.slug}`;

  return (
    <div>
      <ProjectMeta project={project} index={index} />

      <h3 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl">
        <Link to={caseStudyPath} className={`transition-colors ${styles.link}`}>
          {project.title}
        </Link>
      </h3>
      <p className="mt-4 max-w-md leading-relaxed text-ink-soft">{featured.summary}</p>

      {facts !== 'never' && (
        <dl className={`mt-6 grid max-w-md grid-cols-3 gap-4 border-y border-line py-4 ${factsVisibility[facts]}`}>
          {project.keyFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="text-xs leading-snug text-ink-muted">{fact.label}</dt>
              <dd className="text-3xl font-extrabold leading-none tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-6">
        <TechList items={featured.stack} label="Core technologies" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          to={caseStudyPath}
          className={`group/cta inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-200 ${styles.button}`}
        >
          View case study
          <ArrowRight size={16} className="transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
          <span className="sr-only">: {project.title}</span>
        </Link>
        {project.sites.map((site) => (
          <SiteLinkItem key={site.href} site={site} />
        ))}
      </div>
    </div>
  );
}
