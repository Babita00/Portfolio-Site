import { motion, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';
import { easeOut } from '../../utils/motion';
import { usePointerDepth } from './pointerDepth';


interface DepthLayerProps {
  children: ReactNode;
  /** Position and size of the layer on the stage, as classes. */
  className?: string;
  /** How far in front of the stage (positive) or behind it (negative) the layer floats, in pixels. */
  z: number;
  /** How far, in pixels, the layer slides when the mouse crosses the stage. Nearer layers should slide further. */
  shift: number;
  /** Seconds to wait before the layer fades in, so a stack of layers arrives one after another. */
  delay?: number;
}

/** One layer of a `TiltStage`: it sits at its own depth, slides against the others with the mouse, and fades in on scroll. */
export function DepthLayer({ children, className = '', z, shift, delay = 0 }: DepthLayerProps) {
  const { x, y, isFlat } = usePointerDepth();
  const offsetX = useTransform(x, (value) => value * shift);
  const offsetY = useTransform(y, (value) => value * shift * 0.6);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={isFlat ? undefined : { x: offsetX, y: offsetY, z }}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
