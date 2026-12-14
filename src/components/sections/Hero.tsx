import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { yearsOfExperience } from '../../utils/experience';
import { HeroVisual } from '../hero/HeroVisual';
import { CountUp } from '../ui/CountUp';
import { buttonClasses } from '../ui/styles';

const intro = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

const atAGlance = [
  { value: yearsOfExperience(), label: 'years of experience' },
  { value: String(projects.length), label: 'products shipped' },
  {
    value: String(projects.filter((project) => project.context === 'Independent build').length),
    label: 'built solo, end to end',
  },
  { value: '50+', label: 'institutions on HEI Nexus' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-title">
      <div
        className="blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]"
        aria-hidden="true"
      />

      <div className="page-x relative grid gap-6 pb-10 pt-28 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-4 lg:pb-14">
        <motion.div className="lg:col-span-6" initial="initial" animate="animate" transition={{ staggerChildren: 0.08 }}>
          <motion.p
            variants={intro}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-card px-3 py-1.5 text-xs text-ink-soft"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.role} · {profile.location}
          </motion.p>

          <motion.h1
            variants={intro}
            id="hero-title"
            className="mt-7 text-[2.5rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[3.25rem] xl:text-[3.75rem]"
          >
            Building digital products from <span className="text-accent">interface</span> to{' '}
            <span className="text-accent">infrastructure</span>.
          </motion.h1>

          <motion.p variants={intro} className="mt-6 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            I’m {profile.name.split(' ')[0]}. I design, build and ship web products end to end.
          </motion.p>

          <motion.div variants={intro} className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={{ pathname: '/', hash: '#work' }} className={buttonClasses.primary}>
              See my work
              <ArrowDownRight size={16} aria-hidden="true" />
            </Link>
            <a href={profile.cv.href} download={profile.cv.fileName} className={buttonClasses.secondary}>
              Download CV
              <Download size={16} aria-hidden="true" />
              <span className="sr-only">(PDF)</span>
            </a>
            <div className="ml-1 flex items-center gap-1">
              <SocialIcon href={profile.github} label="GitHub">
                <Github size={18} aria-hidden="true" />
              </SocialIcon>
              <SocialIcon href={profile.linkedin} label="LinkedIn">
                <Linkedin size={18} aria-hidden="true" />
              </SocialIcon>
            </div>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>

      <div className="page-x relative pb-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
          {atAGlance.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-sm leading-snug text-ink-muted">{item.label}</dt>
              <dd className="text-4xl font-extrabold leading-none tracking-tight tabular-nums sm:text-5xl">
                <CountUp value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
    >
      {children}
      <span className="sr-only">{label} (opens in a new tab)</span>
    </a>
  );
}
