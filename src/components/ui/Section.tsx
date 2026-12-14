import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

const titleSizes = {
  default: 'text-3xl leading-[1.08] sm:text-4xl lg:text-5xl',
  large: 'text-4xl leading-[1.02] sm:text-6xl lg:text-7xl',
} as const;

interface SectionProps {
  /** Also what the navigation links scroll to. */
  id: string;
  title: string;
  intro?: string;
  titleSize?: keyof typeof titleSizes;
  /** Extra classes for the whole band, such as a background or borders. */
  className?: string;
  /** Lets the content run to the edges of the screen; the heading keeps the page margins. */
  isFullBleed?: boolean;
  children: ReactNode;
}

/** One band of the home page: the shared spacing and page margins, a ruled heading, then the content. */
export function Section({ id, title, intro, titleSize = 'default', className = '', isFullBleed = false, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`} aria-labelledby={titleId}>
      <div className="page-x">
        <Reveal className="border-t border-ink pt-6">
          <h2 id={titleId} className={`max-w-4xl font-extrabold tracking-tight ${titleSizes[titleSize]}`}>
            {title}
          </h2>
          {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
        </Reveal>
        {!isFullBleed && children}
      </div>
      {isFullBleed && children}
    </section>
  );
}
