import type { Project } from './project';

/** One line per layer of the 3D stack, e.g. "NestJS · role guards". */
export interface LayerTech {
  interface: string;
  api: string;
  data: string;
}

/** A project that can be shown on the 3D stack in the hero. */
export interface Showcase {
  /** Slug of the project in data/projects.ts. Its title and screenshots are used. */
  slug: string;
  /** Which of the project's screenshots lies on the top layer. Pick one that still reads when small. */
  previewIndex: number;
  /** Short name for the selector. */
  name: string;
  tech: LayerTech;
}

/** A showcase together with the project it points to. */
export interface ShowcaseProject extends Showcase {
  project: Project;
}
