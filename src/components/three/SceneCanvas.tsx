import { Canvas } from '@react-three/fiber';
import { useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Vector = [number, number, number];

interface SceneCanvasProps {
  cameraPosition: Vector;
  /** The point the camera looks at. */
  target: Vector;
  fov: number;
  reduceMotion: boolean;
  children: ReactNode;
}

/**
 * A decorative WebGL canvas that fills its parent. It only renders frames while on screen, renders a
 * single still frame for reduced-motion users, and never takes pointer events, so it cannot block scrolling.
 */
export function SceneCanvas({ cameraPosition, target, fov, reduceMotion, children }: SceneCanvasProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapper);
  const frameloop = reduceMotion ? 'demand' : isInView ? 'always' : 'never';

  return (
    <div ref={wrapper} className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={frameloop}
        camera={{ position: cameraPosition, fov }}
        onCreated={({ camera }) => camera.lookAt(...target)}
        style={{ pointerEvents: 'none' }}
      >
        {children}
      </Canvas>
    </div>
  );
}
