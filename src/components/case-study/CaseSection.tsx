import type { ReactNode } from 'react';
import { Reveal } from '../ui/Reveal';

interface CaseSectionProps {
  number: string;
  title: string;
  /** One line under the title saying what the section answers. */
  intro?: string;
  children: ReactNode;
  /** Gives the content the full page width, with the title above it: for a visual that needs the room. */
  isWide?: boolean;
}

/** A numbered case-study section: its title in the left column, its content on the right. */
export function CaseSection({ number, title, intro, children, isWide = false }: CaseSectionProps) {
  return (
    <Reveal>
      <section className={`grid gap-6 border-t border-line py-12 lg:gap-8 lg:py-16 ${isWide ? '' : 'lg:grid-cols-12'}`}>
        <div className={isWide ? '' : 'lg:col-span-3'}>
          <p className="font-mono text-xs text-accent">{number}</p>
          <h2 className="mt-2 text-xl font-bold tracking-tight">{title}</h2>
          {intro && <p className={`mt-2 ${isWide ? 'max-w-xl' : 'max-w-xs'} text-sm leading-relaxed text-ink-muted`}>{intro}</p>}
        </div>
        <div className={isWide ? '' : 'lg:col-span-9'}>{children}</div>
      </section>
    </Reveal>
  );
}
