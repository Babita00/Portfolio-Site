import { Maximize2 } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { Preview } from '../../types/project';
import { SceneBoundary } from '../three/SceneBoundary';
import { Lightbox } from '../ui/Lightbox';
import { ProjectPreview } from './ProjectPreview';

const LaptopScene = lazy(() => import('../three/LaptopScene').then((module) => ({ default: module.LaptopScene })));

interface ProjectDeviceProps {
  previews: Preview[];
}

/**
 * A project's screenshots on a 3D laptop, with thumbnails to switch between them. Small screens,
 * and browsers without WebGL, get the flat screenshot instead: it is easier to read at that size.
 * Any screenshot can be opened at full size.
 */
export function ProjectDevice({ previews }: ProjectDeviceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const isLargeScreen = useMediaQuery('(min-width: 768px)');
  const active = previews[activeIndex];
  const flatPreview = <ProjectPreview preview={active} eager />;

  return (
    <div>
      {isLargeScreen ? (
        <SceneBoundary fallback={flatPreview}>
          <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl" role="img" aria-label={active.alt}>
            <div
              className="absolute inset-x-[15%] bottom-[8%] top-[20%] rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />
            <Suspense fallback={null}>
              <LaptopScene previews={previews} activeIndex={activeIndex} />
            </Suspense>
          </div>
        </SceneBoundary>
      ) : (
        flatPreview
      )}

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <p className="text-sm text-ink-muted" aria-live="polite">
          {active.caption}
        </p>
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
        >
          <Maximize2 size={14} aria-hidden="true" />
          View full size
        </button>
      </div>

      {previews.length > 1 && (
        <ul className="mt-5 flex flex-wrap justify-center gap-3" aria-label="Screenshots">
          {previews.map((preview, index) => (
            <li key={preview.src}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={index === activeIndex}
                className={`block h-14 w-24 overflow-hidden rounded-md border-2 bg-white transition-all duration-200 ${
                  index === activeIndex ? 'border-accent' : 'border-line opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={preview.src}
                  alt={preview.caption}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-left-top"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        previews={previews}
        initialIndex={activeIndex}
      />
    </div>
  );
}
