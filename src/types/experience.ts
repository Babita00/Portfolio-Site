import type { SiteLink } from './project';

/** A system I reviewed and tested rather than built, so it links to the live site instead of a case study. */
export interface ReviewedSystem {
  name: string;
  client: string;
  site: SiteLink;
}

/** Code review and QA work done for an organization, listed separately from projects that were built. */
export interface Review {
  title: string;
  description: string;
  systems: ReviewedSystem[];
}

/** A job. The projects built there are the ones whose `context` names the organization. */
export interface ExperienceEntry {
  organization: string;
  location: string;
  period: string;
  progression: string[];
  /** The few results worth reading first, one short line each. */
  highlights: string[];
  review: Review;
}

export type TimelineTrackId = 'education' | 'work';

/** One bar on the experience timeline. */
export interface TimelineTrack {
  id: TimelineTrackId;
  label: string;
  start: Date;
  /** `null` while it is still going on: the bar then runs up to today. */
  end: Date | null;
}
