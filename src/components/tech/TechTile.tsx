import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import type { PointerEvent } from 'react';
import { clamp } from '../../utils/clamp';
import { easeOut, pointerOffset } from '../../utils/motion';
import { brandColor } from '../../utils/techIcons';
import { TechLogo } from '../ui/TechLogo';

/** Used to light a tile whose logo has no usable colour of its own. */
const FALLBACK_GLOW = '#7C96FF';
/** How far, in degrees, the mouse can tilt a tile. */
const MAX_TILT = 13;

const tiltSpring = { stiffness: 260, damping: 22, mass: 0.5 };
const liftSpring = { type: 'spring', stiffness: 300, damping: 22 } as const;

interface TechTileProps {
  name: string;
  index: number;
  /** Where the carousel is, in items: 2.0 is exactly on the third tile, 2.5 halfway to the fourth. */
  position: MotionValue<number>;
  /** Pixels between neighbouring tiles when the carousel is at rest. */
  spacing: number;
  /** How many tiles either side of the middle are fully visible; the next ones fade out. */
  range: number;
  isActive: boolean;
  logoSize: number;
  reduceMotion: boolean;
  /** Seconds to wait before this tile rises into place. */
  entranceDelay: number;
  onSelect: () => void;
}

/**
 * One technology as a floating tile on a coverflow carousel. Three layers of motion, each on its own element
 * so they do not fight: the carousel places and turns the tile by its distance from the middle; the tile
 * drifts up and down on its own; and it tilts toward the mouse and lifts when pointed at.
 */
export function TechTile({
  name,
  index,
  position,
  spacing,
  range,
  isActive,
  logoSize,
  reduceMotion,
  entranceDelay,
  onSelect,
}: TechTileProps) {
  const x = useTransform(position, (value) => (index - value) * spacing);
  const z = useTransform(position, (value) => -Math.min(Math.abs(index - value), 3) * 90);
  // Tiles either side of the middle turn to face it.
  const rotateY = useTransform(position, (value) => -clamp(index - value, -1.3, 1.3) * 36);
  const scale = useTransform(position, (value) => 1 - Math.min(Math.abs(index - value), 3) * 0.05);
  const opacity = useTransform(position, (value) => clamp(range + 0.4 - Math.abs(index - value), 0, 1));
  const pointerEvents = useTransform(opacity, (value): 'auto' | 'none' => (value > 0.05 ? 'auto' : 'none'));

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(pointerX, tiltSpring);
  const tiltX = useSpring(pointerY, tiltSpring);

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const offset = pointerOffset(event);
    pointerX.set(offset.x * MAX_TILT);
    pointerY.set(-offset.y * MAX_TILT);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const glow = brandColor(name) ?? FALLBACK_GLOW;

  return (
    <motion.li
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ x, z, rotateY, scale, opacity }}
    >
      <motion.div
        className="relative"
        style={{ pointerEvents }}
        initial={reduceMotion ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        exit={{ opacity: 0, y: -16, scale: 0.92, transition: { duration: 0.18 } }}
        transition={{ duration: 0.6, delay: entranceDelay, ease: easeOut }}
      >
        {/* The shadow stays on the floor while the tile above it drifts. */}
        <span
          className="absolute inset-x-5 -bottom-7 h-4 rounded-full bg-black/70 blur-md"
          aria-hidden="true"
        />
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
          transition={{ duration: 4 + (index % 3) * 0.7, delay: index * 0.35, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.button
            type="button"
            onClick={onSelect}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            aria-current={isActive ? 'true' : undefined}
            tabIndex={isActive ? 0 : -1}
            className={`relative flex h-40 w-32 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border bg-gradient-to-b from-paper-deep to-paper-card shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_30px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-300 md:h-48 md:w-44 md:gap-5 ${
              isActive ? 'border-accent/60' : 'border-line-strong hover:border-ink-faint'
            }`}
            style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
            whileHover={reduceMotion ? undefined : { z: 60, scale: 1.08 }}
            transition={liftSpring}
          >
            {/* The logo's own colour, kept faint, as if the tile were lit from behind it. */}
            <span
              className="absolute inset-0"
              style={{ backgroundImage: `radial-gradient(circle at 50% 38%, ${glow}30, transparent 62%)` }}
              aria-hidden="true"
            />
            <span
              className="absolute inset-0 bg-gradient-to-br from-white/[0.09] via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="relative">
              <TechLogo name={name} size={logoSize} />
            </span>
            <span className="relative px-2 text-center text-sm font-semibold leading-tight text-ink">{name}</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.li>
  );
}
