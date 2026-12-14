import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';

/** A small link to a case study, with a thumbnail so the project is recognisable at a glance. */
export function ProjectChip({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-card py-1 pl-1 pr-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <img
        src={project.previews[0].src}
        alt=""
        width={28}
        height={28}
        loading="lazy"
        decoding="async"
        className="h-7 w-7 rounded-full bg-white object-cover object-left-top"
      />
      {project.title}
    </Link>
  );
}
