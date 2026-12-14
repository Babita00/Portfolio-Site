import { motion } from 'framer-motion';
import { ArrowRight, Award } from 'lucide-react';
import type { ReactNode } from 'react';
import { certification, education, experience } from '../../data/experience';
import { projects } from '../../data/projects';
import type { ProjectContext } from '../../types/project';
import { ProjectChip } from '../projects/ProjectChip';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SiteLinkItem } from '../ui/SiteLinkItem';

/** Who I am and how I got here, as one timeline: studies, the job, and the products built alongside it. */
export function Experience() {
  return (
    <section id="about" className="border-y border-line bg-paper-card" aria-labelledby="about-title">
      <div className="page-x py-20 sm:py-28">
        <SectionHeading
          id="about-title"
          index="02"
          label="About"
          title="I like the part of software where business rules meet data."
          intro="A booking slot that can never be sold twice. Permissions that span fifty institutions. An exam that has to submit on time."
        />

        <ol className="relative mt-14 grid gap-12 lg:grid-cols-3 lg:gap-8">
          <motion.span
            className="absolute bottom-0 left-[7px] top-1 w-px origin-top-left bg-line-strong lg:bottom-auto lg:left-0 lg:right-0 lg:top-[7px] lg:h-px lg:w-auto"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-64px' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <TimelineStep period={education.period} title={education.degree} subtitle={education.school}>
            <p className="flex items-center gap-2 text-sm text-ink-soft">
              <Award size={16} className="shrink-0 text-accent" aria-hidden="true" />
              {certification.name}
            </p>
          </TimelineStep>

          <TimelineStep
            delay={0.12}
            period={experience.period}
            title={experience.organization}
            subtitle={
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {experience.progression.map((title, index) => (
                  <span key={title} className="flex items-center gap-2">
                    {index > 0 && <ArrowRight size={14} className="text-accent" aria-label="then" />}
                    <span className={index === experience.progression.length - 1 ? 'text-ink' : ''}>{title}</span>
                  </span>
                ))}
              </span>
            }
          >
            <ProjectChips context="Data Construct" />
            <div className="mt-6 border-t border-line pt-4">
              <p className="label">{experience.review.title}</p>
              <ul className="mt-3 space-y-3">
                {experience.review.systems.map((system) => (
                  <li key={system.site.href}>
                    <p className="text-sm text-ink-soft">{system.client}</p>
                    <SiteLinkItem site={system.site} />
                  </li>
                ))}
              </ul>
            </div>
          </TimelineStep>

          <TimelineStep delay={0.24} period="Alongside, ongoing" title="Independent builds" subtitle="Solo, from database to deployment" isCurrent>
            <ProjectChips context="Independent build" />
          </TimelineStep>
        </ol>
      </div>
    </section>
  );
}

interface TimelineStepProps {
  period: string;
  title: string;
  subtitle: ReactNode;
  children: ReactNode;
  delay?: number;
  /** Marks the step that is still happening with a filled, pulsing node. */
  isCurrent?: boolean;
}

function TimelineStep({ period, title, subtitle, children, delay = 0, isCurrent = false }: TimelineStepProps) {
  return (
    <li className="relative pl-9 lg:pl-0 lg:pt-10">
      <span
        className={`absolute left-0 top-1 flex h-[15px] w-[15px] rounded-full border-2 border-accent lg:top-0 ${
          isCurrent ? 'bg-accent' : 'bg-paper-card'
        }`}
        aria-hidden="true"
      >
        {isCurrent && <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />}
      </span>
      <Reveal delay={delay}>
        <p className="font-mono text-xs text-ink-muted">{period}</p>
        <h3 className="mt-2 text-2xl font-bold leading-tight tracking-tight">{title}</h3>
        <div className="mt-1.5 text-sm text-ink-muted">{subtitle}</div>
        <div className="mt-6">{children}</div>
      </Reveal>
    </li>
  );
}

function ProjectChips({ context }: { context: ProjectContext }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {projects
        .filter((project) => project.context === context)
        .map((project) => (
          <li key={project.slug}>
            <ProjectChip project={project} />
          </li>
        ))}
    </ul>
  );
}
