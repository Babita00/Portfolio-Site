import type { PointerEvent, ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * A container with a soft light that follows the mouse across it while it is hovered. The position is written
 * straight to CSS variables, so moving the mouse never re-renders React. Give it its own border, background and radius.
 */
export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  };

  return (
    <div className={`group/spot relative ${className}`} onPointerMove={onPointerMove}>
      <span
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100 [background:radial-gradient(24rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgb(124_150_255/0.1),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
