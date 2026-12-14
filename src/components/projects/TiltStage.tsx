import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMemo, type PointerEvent, type ReactNode } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { pointerOffset } from '../../utils/motion';
import { PointerDepthContext } from './pointerDepth';

const spring = { stiffness: 110, damping: 20, mass: 0.7 };

interface TiltStageProps {
  children: ReactNode;
  className?: string;
  /** The angle the stage rests at, in degrees, so it already has depth before the mouse arrives. */
  restRotateX?: number;
  restRotateY?: number;
  /** How far, in degrees, the mouse can lean the stage from where it rests. */
  maxTilt?: number;
}

/**
 * A 3D stage for layered mockups. It leans toward the mouse and eases back when the mouse leaves; the layers
 * inside (see `DepthLayer`) also slide against each other, which is what gives it depth. The pointer
 * position goes straight into motion values, so moving the mouse never re-renders React.
 * Touch screens, narrow screens and reduced-motion users get the layers flat and still.
 */
export function TiltStage({ children, className = '', restRotateX = 0, restRotateY = 0, maxTilt = 6 }: TiltStageProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isFlat = reduceMotion || !isDesktop;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, spring);
  const y = useSpring(pointerY, spring);
  const rotateY = useTransform(x, (value) => restRotateY + value * maxTilt);
  const rotateX = useTransform(y, (value) => restRotateX - value * maxTilt * 0.7);

  const depth = useMemo(() => ({ x, y, isFlat }), [x, y, isFlat]);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isFlat || event.pointerType !== 'mouse') return;
    const offset = pointerOffset(event);
    pointerX.set(offset.x);
    pointerY.set(offset.y);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className={`relative ${className}`}
      style={{ perspective: 1400 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={isFlat ? undefined : { rotateX, rotateY }}
      >
        <PointerDepthContext.Provider value={depth}>{children}</PointerDepthContext.Provider>
      </motion.div>
    </div>
  );
}
