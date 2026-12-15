import { motion, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Github } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArchitectureDiagram } from '../components/case-study/ArchitectureDiagram';
import { CapabilityCard } from '../components/case-study/CapabilityCard';
import { CaseSection } from '../components/case-study/CaseSection';
import { ChallengeCard } from '../components/case-study/ChallengeCard';
import { EngineeringStory } from '../components/case-study/EngineeringStory';
import { ProductEcosystem } from '../components/case-study/ProductEcosystem';
import { ProjectLinks } from '../components/case-study/ProjectLinks';
import { ProjectDevice } from '../components/projects/ProjectDevice';
import { ProjectMeta } from '../components/projects/ProjectMeta';
import { Reveal } from '../components/ui/Reveal';
import { SiteLinkItem } from '../components/ui/SiteLinkItem';
import { buttonClasses } from '../components/ui/styles';
import { TechList } from '../components/ui/TechList';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Project } from '../types/project';
import { getProject } from '../utils/projects';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFoundPage />;
  return <CaseStudy key={project.slug} project={project} />;
}

interface SectionContent {
  title: string;
  intro: string;
  content: ReactNode;
  isWide?: boolean;
}

const padNumber = (value: number) => String(value).padStart(2, '0');

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(`${project.title} — Case study · Babita Awasthi`, project.summary);
  const { scrollYProgress } = useScroll();

  const position = projects.indexOf(project);
  const liveSites = project.sites.filter((site) => site.available);
  const { repository, architecture, platforms } = project;

  const hasStories = project.challenges.some((challenge) => challenge.story);

  // Sections a project has no content for are left out, and the rest are numbered in order.
  const sections: SectionContent[] = [
    {
      title: 'What I built',
      intro: 'The core of the product.',
      content: (
        <div className="grid gap-5 md:grid-cols-2">
          {project.capabilities.map((capability, index) => (
            <CapabilityCard
              key={capability.title}
              capability={capability}
              number={padNumber(index + 1)}
              preview={capability.previewIndex === undefined ? null : project.previews[capability.previewIndex]}
            />
          ))}
        </div>
      ),
    },
    ...(project.challenges.length > 0
      ? [
          {
            title: hasStories ? 'Engineering decisions' : 'Engineering highlights',
            intro: hasStories
              ? 'Three decisions that shaped the system. Each opens to its full technical breakdown.'
              : 'The hardest problems, how I solved them and what that changed.',
            content: (
              <div className="space-y-5">
                {project.challenges.map((challenge, index) =>
                  challenge.story ? (
                    <EngineeringStory key={challenge.title} challenge={challenge} story={challenge.story} number={padNumber(index + 1)} />
                  ) : (
                    <ChallengeCard key={challenge.title} challenge={challenge} number={padNumber(index + 1)} />
                  ),
                )}
              </div>
            ),
          },
        ]
      : []),
    ...(architecture
      ? [
          {
            title: 'Architecture',
            intro: 'The whole system in one picture. Select a component to trace its connections.',
            isWide: true,
            content: (
              <>
                {platforms && (
                  <div className="mb-8 grid gap-5 md:grid-cols-2">
                    {platforms.map((platform) => (
                      <div key={platform.name} className="rounded-2xl border border-line bg-paper-card p-5 sm:p-6">
                        <h3 className="text-xl font-bold tracking-tight">{platform.name}</h3>
                        <div className="mt-1.5">
                          <SiteLinkItem site={platform.site} />
                        </div>
                        <p className="mt-4 leading-relaxed text-ink-soft">{platform.purpose}</p>
                        <p className="mt-3 text-sm text-ink-muted">
                          <span className="label mr-2 text-ink">Users</span>
                          {platform.audience}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                <ArchitectureDiagram architecture={architecture} />
              </>
            ),
          },
        ]
      : []),
    ...(project.related
      ? [
          {
            title: 'Connected product ecosystem',
            intro: 'Two independent products, joined by one integration.',
            content: <ProductEcosystem project={project} />,
          },
        ]
      : []),
    {
      title: 'Results and links',
      intro: 'Verified outcomes, and where to see the work.',
      content: (
        <div className="grid gap-10 md:grid-cols-5">
          <div className="space-y-8 md:col-span-3">
            <OutcomeList label={project.validation ? 'In production' : null} items={project.outcomes} />
            {project.validation && <OutcomeList label="Engineering validation" items={project.validation} />}
          </div>
          <div className="md:col-span-2">
            <ProjectLinks project={project} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <article>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

      <header className="relative">
        <div
          className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="page-x relative pt-24 sm:pt-28">
          <Link
            to={{ pathname: '/', hash: '#work' }}
            className="group inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            All work
          </Link>

          <ProjectMeta project={project} index={padNumber(position + 1)} className="mt-8" />
          <h1 className="mt-5 max-w-5xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{project.summary}</p>

          <dl className="mt-8 grid max-w-4xl gap-6 border-y border-line py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <dt className="label">My role</dt>
              <dd className="mt-2 font-medium leading-snug text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="label">Core stack</dt>
              <dd className="mt-2">
                <TechList items={project.coreTech} label="Core technologies" />
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {liveSites.map((site, siteIndex) => (
              <a
                key={site.href}
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                className={siteIndex === 0 ? buttonClasses.primary : buttonClasses.secondary}
              >
                {site.label}
                <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only">(live site, opens in a new tab)</span>
              </a>
            ))}
            {repository?.visibility === 'public' && (
              <a href={repository.href} target="_blank" rel="noopener noreferrer" className={buttonClasses.secondary}>
                <Github size={16} aria-hidden="true" />
                Source
                <span className="sr-only">code on GitHub (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </header>

      <Reveal className="page-x py-10 sm:py-14">
        <h2 className="sr-only">Product screenshots</h2>
        <ProjectDevice previews={project.previews} />
      </Reveal>

      <div className="page-x pb-24">
        {sections.map((section, index) => (
          <CaseSection
            key={section.title}
            number={padNumber(index + 1)}
            title={section.title}
            intro={section.intro}
            isWide={section.isWide}
          >
            {section.content}
          </CaseSection>
        ))}
      </div>

    </article>
  );
}

interface OutcomeListProps {
  /** Heading above the list, or null when the project has only one kind of outcome. */
  label: string | null;
  items: string[];
}

function OutcomeList({ label, items }: OutcomeListProps) {
  return (
    <div>
      {label && <h3 className="label mb-4 text-ink">{label}</h3>}
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-snug text-ink">
            <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
