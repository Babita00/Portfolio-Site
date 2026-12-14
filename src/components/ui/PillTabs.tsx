import { motion } from 'framer-motion';

interface PillTabsProps {
  /** Read out to screen readers as the name of the group. */
  label: string;
  options: string[];
  activeIndex: number;
  onChange: (index: number) => void;
  /** Must be unique on the page: it is what lets the highlight slide from one pill to the next. */
  layoutId: string;
  className?: string;
}

/** A row of pills to pick one option from. The highlight slides to the chosen pill. */
export function PillTabs({ label, options, activeIndex, onChange, layoutId, className = '' }: PillTabsProps) {
  return (
    <ul className={`flex flex-wrap justify-center gap-2 ${className}`} aria-label={label}>
      {options.map((option, index) => (
        <li key={option}>
          <button
            type="button"
            onClick={() => onChange(index)}
            aria-pressed={index === activeIndex}
            className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
              index === activeIndex ? 'border-transparent text-paper' : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink'
            }`}
          >
            {index === activeIndex && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative">{option}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
