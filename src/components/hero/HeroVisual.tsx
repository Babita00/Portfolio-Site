import { AnimatePresence, motion } from 'framer-motion';
import { Rotate3d } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { showcaseProjects } from '../../utils/showcases';
import { SceneBoundary } from '../three/SceneBoundary';
import { PillTabs } from '../ui/PillTabs';
import { ProductCollage } from './ProductCollage';

// Three.js is loaded on its own, after the text of the page is already on screen.
const StackScene = lazy(() => import('../three/StackScene').then((module) => ({ default: module.StackScene })));

const showcaseNames = showcaseProjects.map((showcase) => showcase.name);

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
        <PillTabs
          label="Project shown in 3D"
          options={showcaseNames}
          activeIndex={activeIndex}
          onChange={setActiveIndex}
          layoutId="showcase-selection"
        />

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
