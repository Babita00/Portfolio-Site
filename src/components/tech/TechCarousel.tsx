import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { SkillGroup } from '../../types/skill';
import { clamp } from '../../utils/clamp';
import { pointerOffset } from '../../utils/motion';
import { TechTile } from './TechTile';

const parallaxSpring = { stiffness: 120, damping: 20, mass: 0.6 };
const glideSpring = { type: 'spring', stiffness: 170, damping: 24 } as const;

interface TechCarouselProps {
  group: SkillGroup;
}

/**
 * A group's technologies on a 3D coverflow. Drag it, use the arrows or the arrow keys, or click a tile to bring it
 * to the middle. The whole stage leans a few degrees toward the mouse. Remount it (with a new `key`) to change group.
 */
export function TechCarousel({ group }: TechCarouselProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const isWide = useMediaQuery('(min-width: 768px)');
  const spacing = isWide ? 188 : 124;
  const range = isWide ? 2.6 : 1.7;
  const last = group.items.length - 1;
  const middle = Math.floor(last / 2);

  const position = useMotionValue(middle);
  const [activeIndex, setActiveIndex] = useState(middle);
  const didDrag = useRef(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-5, 5]), parallaxSpring);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [3, -3]), parallaxSpring);

  useMotionValueEvent(position, 'change', (value) => setActiveIndex(clamp(Math.round(value), 0, last)));

  const goTo = (index: number) => {
    const target = clamp(index, 0, last);
    if (reduceMotion) position.set(target);
    else animate(position, target, glideSpring);
  };

  const onPanStart = () => position.stop();

  const onPan = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 6) didDrag.current = true;
    position.set(clamp(position.get() - info.delta.x / spacing, -0.3, last + 0.3));
  };

  // A flick carries on a little way, then the nearest tile settles into the middle.
  const onPanEnd = (_: unknown, info: PanInfo) => goTo(Math.round(position.get() - (info.velocity.x / spacing) * 0.25));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    goTo(moves[event.key]);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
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
      className="relative"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${group.title} technologies`}
      onKeyDown={onKeyDown}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="h-[15.5rem] md:h-[19rem]" style={{ perspective: 1200 }}>
        <motion.ul
          className="relative h-full cursor-grab select-none [transform-style:preserve-3d] active:cursor-grabbing"
          style={{ rotateX, rotateY, touchAction: 'pan-y' }}
          onPointerDown={() => {
            didDrag.current = false;
          }}
          onPanStart={onPanStart}
          onPan={onPan}
          onPanEnd={onPanEnd}
        >
          {group.items.map((name, index) => (
            <TechTile
              key={name}
              name={name}
              index={index}
              position={position}
              spacing={spacing}
              range={range}
              isActive={index === activeIndex}
              logoSize={isWide ? 44 : 36}
              reduceMotion={reduceMotion}
              entranceDelay={Math.abs(index - middle) * 0.07}
              // A drag that happens to end on a tile must not also count as a click on it.
              onSelect={() => {
                if (!didDrag.current) goTo(index);
              }}
            />
          ))}
        </motion.ul>
      </div>

      <ArrowButton direction="previous" isDisabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)} />
      <ArrowButton direction="next" isDisabled={activeIndex === last} onClick={() => goTo(activeIndex + 1)} />

      <p className="sr-only" aria-live="polite">
        {group.items[activeIndex]}, {activeIndex + 1} of {group.items.length}
      </p>
    </div>
  );
}

interface ArrowButtonProps {
  direction: 'previous' | 'next';
  isDisabled: boolean;
  onClick: () => void;
}

function ArrowButton({ direction, isDisabled, onClick }: ArrowButtonProps) {
  const Icon = direction === 'previous' ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-paper-card/90 text-ink backdrop-blur transition duration-200 hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30 ${
        direction === 'previous' ? 'left-2 md:left-6' : 'right-2 md:right-6'
      }`}
    >
      <Icon size={20} aria-hidden="true" />
      <span className="sr-only">{direction === 'previous' ? 'Previous technology' : 'Next technology'}</span>
    </button>
  );
}
