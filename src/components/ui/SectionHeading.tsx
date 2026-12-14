import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: ReactNode;
  /** The numbered label beside the title, e.g. "(02) About". Leave both out for a title on its own. */
  index?: string;
  label?: string;
  intro?: string;
  id?: string;
}

export function SectionHeading({ index, label, title, intro, id }: SectionHeadingProps) {
  return (
    <Reveal className="grid gap-6 border-t border-ink pt-6 lg:grid-cols-12 lg:gap-8">
      {label && (
        <p className="label lg:col-span-3">
          <span className="text-ink">({index})</span> {label}
        </p>
      )}
      <div className={label ? 'lg:col-span-9' : 'lg:col-span-12'}>
        <h2 id={id} className="max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
      </div>
    </Reveal>
  );
}
