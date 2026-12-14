import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

const titleSizes = {
  default: 'text-3xl leading-[1.08] sm:text-4xl lg:text-5xl',
  large: 'text-4xl leading-[1.04] sm:text-5xl lg:text-6xl',
} as const;

interface SectionProps {
  /** Also what the navigation links scroll to. */
  id: string;
  title: ReactNode;
  intro?: string;
  titleSize?: keyof typeof titleSizes;
  eyebrow?: ReactNode;
  visual?: ReactNode;
  className?: string;
  isFullBleed?: boolean;
  children: ReactNode;
}

export function Section({
  id,
  title,
  intro,
  titleSize = 'default',
  eyebrow,
  visual,
  className = '',
  isFullBleed = false,
  children,
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`} aria-labelledby={titleId}>
      <div className="page-x">
        <div className={`border-t border-ink pt-6 ${visual ? 'grid gap-10 lg:grid-cols-12 lg:items-center' : ''}`}>
          <Reveal className={visual ? 'lg:col-span-8' : ''}>
            {eyebrow && <div className="mb-6">{eyebrow}</div>}
            <h2 id={titleId} className={`max-w-4xl font-extrabold tracking-tight ${titleSizes[titleSize]}`}>
              {title}
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
          </Reveal>
          {visual && <div className="lg:col-span-4">{visual}</div>}
        </div>
        {!isFullBleed && children}
      </div>
      {isFullBleed && children}
    </section>
  );
}
