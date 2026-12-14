import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';

interface DisclosureProps {
  title: ReactNode;
  children: ReactNode;
  isOpenByDefault?: boolean;
}

/** A row that expands to show its content. Built on <details>, so it works with the keyboard and without JavaScript. */
export function Disclosure({ title, children, isOpenByDefault = false }: DisclosureProps) {
  return (
    <details open={isOpenByDefault} className="group/disclosure border-t border-line last:border-b">
      <summary className="flex items-start justify-between gap-6 py-5 transition-colors hover:text-accent">
        <span className="text-lg font-semibold leading-snug sm:text-xl">{title}</span>
        <Plus
          size={20}
          className="mt-1.5 shrink-0 text-ink-muted transition-transform duration-300 group-open/disclosure:rotate-45"
          aria-hidden="true"
        />
      </summary>
      <div className="max-w-3xl pb-7 leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
