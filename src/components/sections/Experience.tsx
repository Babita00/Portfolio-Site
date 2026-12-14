import { ArrowRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { certification, education, experience, timelineTracks } from '../../data/experience';
import { projects } from '../../data/projects';
import type { TimelineTrackId } from '../../types/experience';
import type { ProjectContext } from '../../types/project';
import { ExperienceTimeline } from '../experience/ExperienceTimeline';
import { ProjectChip } from '../projects/ProjectChip';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SiteLinkItem } from '../ui/SiteLinkItem';
import { Stagger, StaggerItem } from '../ui/Stagger';

const markerStyles: Record<TimelineTrackId, string> = {
  education: 'bg-line-strong',
  work: 'bg-accent',
};

/** Studies and the job on one timeline, with the detail of each below it. Pointing at either side highlights its partner. */
export function Experience() {
  const [activeTrack, setActiveTrack] = useState<TimelineTrackId | null>(null);

  return (
    <section id="experience" className="border-y border-line bg-paper-card" aria-labelledby="experience-title">
      <div className="page-x py-20 sm:py-28">
        <SectionHeading id="experience-title" title="Experience" />

        <Reveal className="mt-10 sm:mt-12">
          <ExperienceTimeline tracks={timelineTracks} activeTrack={activeTrack} onActiveTrackChange={setActiveTrack} />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <TrackDetail
            track="work"
            activeTrack={activeTrack}
            onActiveTrackChange={setActiveTrack}
            period={experience.period}
            title={experience.organization}
            className="lg:col-span-7"
          >
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
              {experience.progression.map((title, index) => (
                <span key={title} className="flex items-center gap-2">
                  {index > 0 && <ArrowRight size={15} className="text-accent" aria-label="then" />}
                  <span className={index === experience.progression.length - 1 ? 'text-ink' : 'text-ink-muted'}>{title}</span>
                </span>
              ))}
            </p>

            <Stagger className="mt-5 grid gap-3 sm:grid-cols-2">
              {experience.highlights.map((highlight) => (
                <StaggerItem
                  key={highlight}
                  className="rounded-xl border border-line bg-paper p-4 text-[0.9375rem] leading-snug text-ink-soft transition-colors duration-300 hover:border-accent/50 hover:text-ink"
                >
                  {highlight}
                </StaggerItem>
              ))}
            </Stagger>

            <div className="mt-6">
              <ProjectChips context="Data Construct" />
            </div>

            <Stagger className="mt-6 flex flex-wrap gap-x-10 gap-y-4" aria-label={experience.review.title}>
              {experience.review.systems.map((system) => (
                <StaggerItem key={system.site.href}>
                  <SiteLinkItem site={system.site} />
                  <p className="mt-0.5 text-sm text-ink-muted">{system.client}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </TrackDetail>

          <div className="space-y-10 lg:col-span-5">
            <TrackDetail
              track="education"
              activeTrack={activeTrack}
              onActiveTrackChange={setActiveTrack}
              period={education.period}
              title="Education"
            >
              <p className="font-semibold">{education.degree}</p>
              <p className="mt-1 text-ink-muted">{education.school}</p>
              <p className="mt-5 font-semibold">{certification.name}</p>
              <p className="mt-1 text-ink-muted">Certification</p>
            </TrackDetail>

            <Reveal>
              <p className="label">Alongside the job</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">Independent builds</h3>
              <div className="mt-4">
                <ProjectChips context="Independent build" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

interface TrackDetailProps {
  track: TimelineTrackId;
  activeTrack: TimelineTrackId | null;
  onActiveTrackChange: (track: TimelineTrackId | null) => void;
  period: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** The written detail of one bar of the timeline. It dims while the other bar is being pointed at. */
function TrackDetail({ track, activeTrack, onActiveTrackChange, period, title, children, className = '' }: TrackDetailProps) {
  const isDimmed = activeTrack !== null && activeTrack !== track;

  return (
    <div
      className={`transition-opacity duration-300 ${isDimmed ? 'opacity-40' : ''} ${className}`}
      onMouseEnter={() => onActiveTrackChange(track)}
      onMouseLeave={() => onActiveTrackChange(null)}
    >
      <Reveal>
        <p className="flex items-center gap-2.5 text-sm font-semibold text-ink-soft">
          <span className={`h-3 w-3 rounded-sm ${markerStyles[track]}`} aria-hidden="true" />
          {period}
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-[1.75rem]">{title}</h3>
      </Reveal>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function ProjectChips({ context }: { context: ProjectContext }) {
  return (
    <Stagger className="flex flex-wrap gap-2">
      {projects
        .filter((project) => project.context === context)
        .map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectChip project={project} />
          </StaggerItem>
        ))}
    </Stagger>
  );
}
