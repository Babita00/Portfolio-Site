import { showcases } from '../data/showcases';
import type { ShowcaseProject } from '../types/showcase';
import { getProject } from './projects';

/** Every showcase joined to its project. An entry whose slug matches no project is left out. */
export const showcaseProjects: ShowcaseProject[] = showcases.flatMap((showcase) => {
  const project = getProject(showcase.slug);
  return project ? [{ ...showcase, project }] : [];
});
