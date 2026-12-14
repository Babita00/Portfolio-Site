import type { ComponentType } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { Reveal } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';
import { CrmComposition } from './CrmComposition';
import { InterviewComposition } from './InterviewComposition';
import { ProjectInfo, type ProjectTone } from './ProjectInfo';

export type FeaturedComposition = 'crm' | 'interview';

interface CompositionStyle {
  Stage: ComponentType<{ project: Project }>;
  tone: ProjectTone;
  isStageFirst: boolean;
}

const compositions: Record<FeaturedComposition, CompositionStyle> = {
  crm: { Stage: CrmComposition, tone: 'accent', isStageFirst: false },
  interview: { Stage: InterviewComposition, tone: 'sky', isStageFirst: true },
};

interface FeaturedProjectProps {
  project: Project;
  index: string;
  composition: FeaturedComposition;
}

/** A flagship project: a large panel with a layered 3D showcase of the real product beside its summary. */
export function FeaturedProject({ project, index, composition }: FeaturedProjectProps) {
  const { featured } = project;
  const { Stage, tone, isStageFirst } = compositions[composition];
  if (!featured) return null;

  return (
    <Reveal>
      <SpotlightCard className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-paper-card to-paper transition-colors duration-300 hover:border-line-strong">
        <article className="grid gap-10 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
          <div className={`lg:col-span-5 ${isStageFirst ? 'lg:order-2' : ''}`}>
            <ProjectInfo project={project} featured={featured} index={index} tone={tone} />
          </div>
          <div className={`lg:col-span-7 ${isStageFirst ? 'lg:order-1' : ''}`}>
            <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <Stage project={project} />
            </Link>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  );
}
