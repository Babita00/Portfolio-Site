import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import type { Preview } from '../../types/project';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  previews: Preview[];
  /** The screenshot shown first. */
  initialIndex: number;
}

/** Screenshots at full size over the page, with arrows (and arrow keys) to move between them. */
export function Lightbox({ isOpen, onClose, previews, initialIndex }: LightboxProps) {
  // Mounted only while open, so every opening starts from `initialIndex`.
  return isOpen ? <LightboxDialog onClose={onClose} previews={previews} initialIndex={initialIndex} /> : null;
}

function LightboxDialog({ onClose, previews, initialIndex }: Omit<LightboxProps, 'isOpen'>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const active = previews[activeIndex];
  const hasMany = previews.length > 1;

  useEffect(() => {
    // A modal <dialog> traps focus and closes on Escape by itself; the page behind it only needs to stop scrolling.
    dialogRef.current?.showModal();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  const step = (offset: number) => setActiveIndex((index) => (index + offset + previews.length) % previews.length);

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (!hasMany) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  // A click on the dark backdrop lands on the <dialog> itself; clicks on its content do not.
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      aria-label="Screenshot viewer"
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 text-ink backdrop:bg-paper/90 backdrop:backdrop-blur-sm sm:p-8"
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4">
        <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <p className="label" aria-live="polite">
            {hasMany ? `${activeIndex + 1} / ${previews.length}` : active.address}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-line-strong p-2 text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            <X size={18} aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={active.src}
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto max-h-full w-auto max-w-full rounded-lg border border-line bg-white object-contain"
            />
          </AnimatePresence>
        </div>

        <div className="pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <p className="text-sm text-ink-soft">{active.caption}</p>
          {hasMany && (
            <div className="flex shrink-0 gap-2">
              <StepButton label="Previous screenshot" onClick={() => step(-1)} isNext={false} />
              <StepButton label="Next screenshot" onClick={() => step(1)} isNext />
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

interface StepButtonProps {
  label: string;
  onClick: () => void;
  isNext: boolean;
}

function StepButton({ label, onClick, isNext }: StepButtonProps) {
  const Icon = isNext ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-line-strong p-2 text-ink-soft transition-colors hover:border-ink hover:text-ink"
    >
      <Icon size={18} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
