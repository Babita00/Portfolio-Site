/** A real screenshot of a live product. */
export interface Preview {
  src: string;
  alt: string;
  caption: string;
  address: string;
  /** Intrinsic pixel size; the preview keeps this aspect ratio instead of cropping. */
  width: number;
  height: number;
}

export interface SiteLink {
  label: string;
  href: string;
  /** False when the site did not respond at the time of writing; rendered as plain text, not a link. */
  available: boolean;
}

/** Where a project's code lives. A private repository is mentioned, never linked: visitors could not open it. */
export type Repository =
  | { visibility: "public"; href: string }
  | { visibility: "private" };

/** One app of a product that is made of more than one. */
export interface Platform {
  name: string;
  site: SiteLink;
  audience: string;
  purpose: string;
}

export type CapabilityIcon =
  | "inbox"
  | "shield"
  | "route"
  | "chart"
  | "user"
  | "video"
  | "report"
  | "link"
  | "timer"
  | "settings"
  | "layers"
  | "search"
  | "globe"
  | "calendar"
  | "table";

/** One thing users can do with the product. */
export interface Capability {
  title: string;
  description: string;
  icon: CapabilityIcon;
  tags: string[];
  previewIndex?: number;
}

/** A labelled box in a story's diagram. */
export interface VisualBox {
  label: string;
  detail?: string;
}

/** One side of a comparison: a heading, its boxes and a line saying what the side means. */
export interface VisualSide {
  heading: string;
  boxes: VisualBox[];
  caption: string;
}

/** The diagram at the centre of an engineering story. */
export type StoryVisual =
  | { kind: "flow"; steps: VisualBox[]; result: string }
  | { kind: "beforeAfter"; before: VisualSide; after: VisualSide }
  | {
      kind: "split";
      left: VisualSide;
      right: VisualSide;
      connector: string;
      isLeftRemoved?: boolean;
    };

/** How a flagship story is shown before its technical breakdown is opened. */
export interface StoryPresentation {
  /** The kind of engineering, e.g. "Security". */
  tag: string;
  /** The problem in one line. */
  summary: string;
  visual: StoryVisual;
  facts: string[];
  /** What changed, in one or two sentences. */
  outcome: string;
}

export interface Challenge {
  title: string;
  /** What was difficult or went wrong. */
  problem: string;
  /** The choice made, before any detail. Only on full engineering stories. */
  decision?: string;
  /** What was built. */
  implementation: string;
  /** How it is known to work: tests, a verified run, or the result. */
  evidence: string;
  /** Only on flagship stories: the visual telling of it. Needs `decision`. */
  story?: StoryPresentation;
}

/** Diagram rows, top to bottom. A link joins a node to one in the next row. */
export type ArchitectureTier = "Clients" | "Services" | "Data & integrations";

export interface ArchitectureNode {
  id: string;
  name: string;
  tech: string;
  /** What it does, in one short line. */
  role: string;
  tier: ArchitectureTier;
  /**
   * Set when the node is another product, not a component of this one: the parts that product is made of.
   * It is drawn inside its own boundary.
   */
  externalParts?: string[];
  /** A third-party service the system calls, drawn outside the system's own boundary. */
  isExternal?: boolean;
}

export interface ArchitectureLink {
  from: string;
  to: string;
  /** How the two talk, e.g. "REST over HTTPS, JWT cookies". */
  label: string;
}

export interface Architecture {
  nodes: ArchitectureNode[];
  links: ArchitectureLink[];
}

/** A counted fact about the codebase, e.g. { value: "62", label: "database models" }. */
export interface Stat {
  value: string;
  label: string;
}

/** One topic of the technical deep dive. */
export interface DeepDiveTopic {
  title: string;
  points: string[];
}

/** A collapsible group of related deep-dive topics. */
export interface DeepDiveGroup {
  title: string;
  topics: DeepDiveTopic[];
}

/** Another case study that works with this project. */
export interface RelatedProject {
  slug: string;
  /** How the two connect. */
  note: string;
  /** What passes between the two products, e.g. "Student invitations". */
  integration: string[];
}

/** How a product is summarised when shown beside the product it integrates with. */
export interface EcosystemCopy {
  description: string;
  /** What this product is responsible for. */
  areas: string[];
}

export type ProjectContext = "Independent build" | "Data Construct";

export type StackLayer =
  | "Frontend"
  | "Backend"
  | "Database"
  | "AI & media"
  | "Infrastructure & tools";

export type ProjectStack = Partial<Record<StackLayer, string[]>>;

/** How a flagship project is presented on the home page. */
export interface FeaturedCopy {
  summary: string;
  /** The technologies named under the summary, in order. */
  stack: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  context: ProjectContext;
  /** Two or three sentences: what the product is and the problem it solves. Also the page's meta description. */
  summary: string;
  cardSummary: string;
  /** Only on flagship projects, which get a larger showcase than the rest. */
  featured?: FeaturedCopy;
  role: string;
  /** The few technologies that define the project, shown beside the introduction. */
  coreTech: string[];
  stack: ProjectStack;
  sites: SiteLink[];
  repository?: Repository;
  related?: RelatedProject;
  /** Only on products that have a related one. */
  ecosystem?: EcosystemCopy;
  previews: Preview[];
  /** Only on products made of more than one app. */
  platforms?: Platform[];
  capabilities: Capability[];
  challenges: Challenge[];
  /** Only where the architecture is documented well enough to draw. */
  architecture?: Architecture;
  /** What is true of the product in production. */
  outcomes: string[];
  /** Only on flagship projects: results of tests and benchmarks, kept apart from production outcomes. */
  validation?: string[];
  /** Only on flagship projects: figures counted from the repository, and the day they were counted. */
  stats?: Stat[];
  statsAsOf?: string;
  /** Only on flagship projects: detail and trade-offs behind the highlights, closed by default. */
  deepDive?: DeepDiveGroup[];
}
