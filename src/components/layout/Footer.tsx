import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

function scrollToTop() {
  const isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: isMotionReduced ? 'auto' : 'smooth' });
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-x flex flex-col gap-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-xs">Designed and built with React, TypeScript and Tailwind CSS</p>
        <button
          type="button"
          onClick={scrollToTop}
          className="group/top inline-flex items-center gap-2 self-start font-medium text-ink-soft transition-colors hover:text-accent sm:self-auto"
        >
          Back to top
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong transition-colors group-hover/top:border-accent">
            <ArrowUp size={15} className="transition-transform duration-300 group-hover/top:-translate-y-0.5" aria-hidden="true" />
          </span>
        </button>
      </div>
    </footer>
  );
}
