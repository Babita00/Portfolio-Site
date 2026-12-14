import { motion, useScroll } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProjectDevice } from '../components/projects/ProjectDevice';
import { ProjectMeta } from '../components/projects/ProjectMeta';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { BulletList } from '../components/ui/BulletList';
import { Disclosure } from '../components/ui/Disclosure';
import { Reveal } from '../components/ui/Reveal';
import { SiteLinkItem } from '../components/ui/SiteLinkItem';
import { StackGroups } from '../components/ui/StackGroups';
import { buttonClasses } from '../components/ui/styles';
import { projects } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Project } from '../types/project';
import { getProject } from '../utils/projects';
import { NotFoundPage } from './NotFoundPage';

export function CaseStudyPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFoundPage />;
  // Keyed so that moving to the next case study starts from a fresh page, not this one's state.
  return <CaseStudy key={project.slug} project={project} />;
}

function CaseStudy({ project }: { project: Project }) {
  usePageMeta(`${project.title} — Case study · Babita Awasthi`, project.tagline);
  const { scrollYProgress } = useScroll();

  const position = projects.indexOf(project);
  const index = String(position + 1).padStart(2, '0');
  const next = projects[(position + 1) % projects.length];
  const liveSites = project.sites.filter((site) => site.available);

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

          <ProjectMeta project={project} index={index} className="mt-8" />
          <h1 className="mt-5 max-w-5xl text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{project.tagline}</p>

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
            {project.repository ? (
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className={buttonClasses.secondary}>
                <Github size={16} aria-hidden="true" />
                Source
                <span className="sr-only">code on GitHub (opens in a new tab)</span>
              </a>
            ) : (
              <p className="ml-1 text-sm text-ink-muted">Source code is private.</p>
            )}
          </div>
        </div>
      </header>

      <div className="page-x py-8 sm:py-10">
        <ProjectDevice previews={project.previews} />
      </div>

      <div className="page-x">
        <Reveal>
          <dl className="grid gap-x-8 gap-y-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
            {project.keyFacts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-sm leading-snug text-ink-muted">{fact.label}</dt>
                <dd className="text-4xl font-extrabold leading-none tracking-tight">{fact.value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-1 lg:col-start-4">
              <dt className="label">My role</dt>
              <dd className="text-sm leading-snug text-ink">{project.role}</dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <div className="page-x pb-24">
        <CaseSection title="In short" isFirst>
          <div className="grid gap-5 md:grid-cols-2">
            <SummaryCard label="The problem">{project.problem}</SummaryCard>
            <SummaryCard label="What I built" isAccented>
              {project.overview}
            </SummaryCard>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[0.9375rem] leading-snug text-ink">
                <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        </CaseSection>

        {project.platforms && (
          <CaseSection title="Two platforms, one system">
            <div className="grid gap-5 md:grid-cols-2">
              {project.platforms.map((platform) => (
                <div key={platform.name} className="rounded-2xl border border-line bg-paper-card p-6">
                  <h3 className="text-2xl font-bold tracking-tight">{platform.name}</h3>
                  <div className="mt-2">
                    <SiteLinkItem site={platform.site} />
                  </div>
                  <p className="mt-5 text-ink-soft">{platform.purpose}</p>
                  <p className="mt-4 text-sm">
                    <span className="label mr-2 text-ink">Users</span>
                    {platform.audience}
                  </p>
                  <BulletList items={platform.features} className="mt-4 text-[0.9375rem]" />
                </div>
              ))}
            </div>
          </CaseSection>
        )}

        <CaseSection title="Key features">
          <dl className="grid gap-4 sm:grid-cols-2">
            {project.features.map((feature, featureIndex) => (
              <div
                key={feature.title}
                className="rounded-xl border border-line bg-paper-card p-5 transition-colors duration-300 hover:border-accent/50"
              >
                <dt className="flex items-baseline gap-3 font-medium">
                  <span className="font-mono text-xs text-accent">{String(featureIndex + 1).padStart(2, '0')}</span>
                  {feature.title}
                </dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </CaseSection>

        <CaseSection title="Built with">
          <StackGroups stack={project.stack} />
        </CaseSection>

        <CaseSection title="Decisions">
          {project.decisions.map((item, decisionIndex) => (
            <Disclosure key={item.challenge} title={item.challenge} isOpenByDefault={decisionIndex === 0}>
              {item.decision}
            </Disclosure>
          ))}
        </CaseSection>

        {project.outcomes.length > 0 && (
          <CaseSection title="Outcomes">
            <ul className="grid gap-4 sm:grid-cols-2">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 text-lg leading-snug text-ink">
                  <Check size={20} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  {outcome}
                </li>
              ))}
            </ul>
          </CaseSection>
        )}

        <CaseSection title="Go deeper">
          <Disclosure title="What I was responsible for">
            <BulletList items={project.responsibilities} />
          </Disclosure>
          <Disclosure title="Who it is for">
            <BulletList items={project.users} />
          </Disclosure>
          <Disclosure title="Frontend architecture">
            <BulletList items={project.frontend} />
          </Disclosure>
          {project.backend.length > 0 && (
            <Disclosure title="Backend and data">
              <BulletList items={project.backend} />
            </Disclosure>
          )}
        </CaseSection>

        {project.previews.length > 1 && (
          <CaseSection title="Screens">
            <div className="grid gap-8 md:grid-cols-2">
              {project.previews.map((preview) => (
                <ProjectPreview key={preview.src} preview={preview} showCaption />
              ))}
            </div>
          </CaseSection>
        )}
      </div>

      <nav className="border-t border-line bg-paper-card" aria-label="Next case study">
        <Link to={`/work/${next.slug}`} className="group page-x flex items-center gap-6 py-12 sm:gap-10 sm:py-16">
          <img
            src={next.previews[0].src}
            alt=""
            loading="lazy"
            decoding="async"
            className="hidden h-28 w-44 shrink-0 rounded-lg border border-line bg-white object-cover object-left-top transition-transform duration-500 group-hover:scale-105 sm:block"
          />
          <span className="flex min-w-0 flex-1 flex-col gap-3">
            <span className="label">Next case study</span>
            <span className="text-3xl font-extrabold leading-tight tracking-tight transition-colors group-hover:text-accent sm:text-5xl">
              {next.title}
            </span>
          </span>
          <ArrowRight
            className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2 sm:h-12 sm:w-12"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </article>
  );
}

interface CaseSectionProps {
  title: string;
  children: ReactNode;
  /** The first section sits directly under the facts strip, which already draws the dividing line. */
  isFirst?: boolean;
}

function CaseSection({ title, children, isFirst = false }: CaseSectionProps) {
  return (
    <Reveal>
      <section className={`grid gap-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16 ${isFirst ? '' : 'border-t border-line'}`}>
        <h2 className="label text-ink lg:col-span-3">{title}</h2>
        <div className="lg:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

interface SummaryCardProps {
  label: string;
  children: ReactNode;
  isAccented?: boolean;
}

function SummaryCard({ label, children, isAccented = false }: SummaryCardProps) {
  return (
    <div className={`rounded-2xl border p-6 ${isAccented ? 'border-accent/40 bg-accent-soft/40' : 'border-line bg-paper-card'}`}>
      <h3 className={`label ${isAccented ? 'text-accent' : ''}`}>{label}</h3>
      <p className="mt-4 leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}
