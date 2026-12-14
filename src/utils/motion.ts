import type { PointerEvent } from 'react';

/** The easing shared by entrance animations: quick to start, slow to settle. */
export const easeOut = [0.22, 1, 0.36, 1] as const;

/** Where the pointer is over the element it is moving across: -1 at the left or top edge, 1 at the right or bottom. */
export function pointerOffset(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  return {
    x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
    y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
  };
}
