import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: ReactNode;
  intro?: string;
  id?: string;
}

export function SectionHeading({ title, intro, id }: SectionHeadingProps) {
  return (
    <Reveal className="border-t border-ink pt-6">
      <h2 id={id} className="max-w-4xl text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
