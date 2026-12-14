import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface CountUpProps {
  /** A figure such as "50+", "1.5+" or "6". Text without a number is shown as it is. */
  value: string;
}

/** Counts up to the number in `value` the first time it scrolls into view. */
export function CountUp({ value }: CountUpProps) {
  const element = useRef<HTMLSpanElement>(null);
  const isInView = useInView(element, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const match = value.match(/^(\D*)(\d+(?:\.(\d+))?)(.*)$/);
    if (!isInView || reduceMotion || !match) return;
    const [, prefix, number, decimals = '', suffix] = match;

    const controls = animate(0, Number(number), {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (element.current) element.current.textContent = `${prefix}${latest.toFixed(decimals.length)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [value, isInView, reduceMotion]);

  return <span ref={element}>{value}</span>;
}
