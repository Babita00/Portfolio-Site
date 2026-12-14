import { lazy, Suspense } from 'react';
import { SceneBoundary } from '../three/SceneBoundary';
import { ProductCollage } from './ProductCollage';

// Three.js is loaded on its own, after the text of the page is already on screen.
const StackScene = lazy(() => import('../three/StackScene').then((module) => ({ default: module.StackScene })));

/** The 3D stack beside the hero text. Falls back to the screenshot collage where WebGL is unavailable. */
export function HeroVisual() {
  return (
    <SceneBoundary fallback={<ProductCollage />}>
      <div className="relative mx-auto aspect-[11/10] w-full max-w-[40rem]">
        <div className="absolute inset-[18%] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        <Suspense fallback={null}>
          <StackScene />
        </Suspense>
      </div>
    </SceneBoundary>
  );
}
