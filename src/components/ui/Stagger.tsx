import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

const list = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 240, damping: 20 } },
};

interface StaggerProps {
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
}

/** A list whose items spring in one after another, every time the list scrolls into view. */
export function Stagger({ children, className, 'aria-label': ariaLabel }: StaggerProps) {
  return (
    <motion.ul
      className={className}
      aria-label={ariaLabel}
      variants={list}
      initial="hidden"
      whileInView="shown"
      viewport={{ margin: '-48px' }}
    >
      {children}
    </motion.ul>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/** One item of a `Stagger` list. It lifts slightly under the mouse. */
export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.li className={className} variants={item} whileHover={{ y: -4 }}>
      {children}
    </motion.li>
  );
}
