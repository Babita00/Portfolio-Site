import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { coreStack } from '../../utils/stack';
import { TechList } from '../ui/TechList';
import { TiltCard } from '../ui/TiltCard';

interface ProjectTileProps {
  project: Project;
  index: string;
}

/** A project on the home page: its screenshot and name first, one line about it, and nothing else. Opens the case study. */
export function ProjectTile({ project, index }: ProjectTileProps) {
  const preview = project.previews[0];

  return (
    <TiltCard className="h-full rounded-2xl">
      <Link
        to={`/work/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-card transition-colors duration-300 hover:border-accent/60"
      >
        <div className="relative h-52 overflow-hidden border-b border-line bg-white sm:h-64 lg:h-72">
          <img
            src={preview.src}
            alt=""
            width={preview.width}
            height={preview.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-paper"
            aria-hidden="true"
          >
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="label">
            <span className="mr-2 text-accent">
              <span className="sr-only">Project </span>
              {index}
            </span>
            {project.category} <span className="text-ink-faint">/</span> {project.context}
          </p>
          <h3 className="mt-3 text-2xl font-bold leading-[1.1] tracking-tight transition-colors group-hover:text-accent sm:text-[1.75rem]">
            {project.title}
          </h3>
          <p className="mb-5 mt-2.5 leading-snug text-ink-soft">{project.cardSummary}</p>
          <div className="mt-auto">
            <TechList items={coreStack(project.stack)} label="Core technologies" />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
