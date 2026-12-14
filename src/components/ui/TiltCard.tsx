import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

/** Tilts toward the mouse with a soft highlight under it. Still for touch input and reduced-motion users. */
export function TiltCard({ children, className = '' }: TiltCardProps) {
  const reduceMotion = useReducedMotion();
  // Pointer position inside the card, 0..1 on each axis; 0.5 is the resting centre.
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [4, -4]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-5, 5]), spring);
  const glareX = useTransform(x, (value) => value * 100);
  const glareY = useTransform(y, (value) => value * 100);
  const glare = useMotionTemplate`radial-gradient(26rem circle at ${glareX}% ${glareY}%, rgb(124 150 255 / 0.16), transparent 65%)`;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left) / bounds.width);
    y.set((event.clientY - bounds.top) / bounds.height);
  };

  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      className={`group relative ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glare }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
