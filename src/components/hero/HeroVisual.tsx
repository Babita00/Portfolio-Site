import { AnimatePresence, motion } from 'framer-motion';
import { Rotate3d } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { showcaseProjects } from '../../utils/showcases';
import { SceneBoundary } from '../three/SceneBoundary';
import { ProductCollage } from './ProductCollage';

// Three.js is loaded on its own, after the text of the page is already on screen.
const StackScene = lazy(() => import('../three/StackScene').then((module) => ({ default: module.StackScene })));

/**
 * The 3D stack beside the hero text, with a selector for the project it presents and that project's
 * full name below it. Falls back to the screenshot collage where WebGL is unavailable.
 */
export function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { project } = showcaseProjects[activeIndex];

  return (
    <SceneBoundary fallback={<ProductCollage />}>
      <div className="mx-auto w-full max-w-[40rem]">
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Project shown in 3D">
          {showcaseProjects.map((showcase, index) => (
            <li key={showcase.slug}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={index === activeIndex}
                className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  index === activeIndex ? 'border-transparent text-paper' : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink'
                }`}
              >
                {index === activeIndex && (
                  <motion.span
                    layoutId="showcase-selection"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{showcase.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="relative aspect-[11/10]">
          <div className="absolute inset-[18%] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <Suspense fallback={null}>
            <StackScene showcases={showcaseProjects} activeIndex={activeIndex} />
          </Suspense>
          <p
            className="label pointer-events-none absolute inset-x-0 bottom-1 flex items-center justify-center gap-2"
            aria-hidden="true"
          >
            <Rotate3d size={14} />
            Drag to rotate
          </p>
        </div>

        <div className="min-h-[1.75rem] text-center" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={project.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="text-xl font-bold tracking-tight"
            >
              {project.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </SceneBoundary>
  );
}
