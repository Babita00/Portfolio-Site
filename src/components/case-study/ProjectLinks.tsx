import { ArrowRight, Github, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { getProject } from '../../utils/projects';
import { SiteLinkItem } from '../ui/SiteLinkItem';

interface ProjectLinksProps {
  project: Project;
}

/** Everything a visitor can open next: the live sites, a related case study and the code. */
export function ProjectLinks({ project }: ProjectLinksProps) {
  const related = project.related ? getProject(project.related.slug) : undefined;
  const { repository } = project;

  return (
    <ul className="space-y-4">
      {project.sites.map((site) => (
        <li key={site.href}>
          <SiteLinkItem site={site} />
        </li>
      ))}

      {project.related && related && (
        <li>
          <Link
            to={`/work/${related.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            Related case study: {related.title}
            <ArrowRight size={15} className="transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden="true" />
          </Link>
        </li>
      )}

      {repository?.visibility === 'public' && (
        <li>
          <a
            href={repository.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            <Github size={15} aria-hidden="true" />
            Source code on GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      )}

      {repository?.visibility === 'private' && (
        <li className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
          <Lock size={15} aria-hidden="true" />
          Private repository. Code walkthrough on request.
        </li>
      )}
    </ul>
  );
}
