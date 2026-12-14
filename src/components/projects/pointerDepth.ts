import type { MotionValue } from 'framer-motion';
import { createContext, useContext } from 'react';

export interface PointerDepth {
  /** Where the mouse is over the stage, -1 (left edge) to 1 (right edge), already eased. */
  x: MotionValue<number>;
  /** Likewise from top (-1) to bottom (1). */
  y: MotionValue<number>;
  /** True where there is no mouse, or motion is unwelcome: layers then sit flat, without depth. */
  isFlat: boolean;
}

export const PointerDepthContext = createContext<PointerDepth | null>(null);

export function usePointerDepth(): PointerDepth {
  const depth = useContext(PointerDepthContext);
  if (!depth) throw new Error('usePointerDepth must be used inside a TiltStage');
  return depth;
}
