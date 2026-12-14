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
  /** Lets the scene receive mouse and touch input, for scenes the visitor can turn. */
  isInteractive?: boolean;
  children: ReactNode;
}

/**
 * A decorative WebGL canvas that fills its parent. It only renders frames while on screen and renders a
 * single still frame for reduced-motion users. Unless it is interactive it takes no pointer events,
 * so it cannot block scrolling.
 */
export function SceneCanvas({ cameraPosition, target, fov, reduceMotion, isInteractive = false, children }: SceneCanvasProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapper);
  const frameloop = reduceMotion ? 'demand' : isInView ? 'always' : 'never';

  return (
    <div
      ref={wrapper}
      className={`h-full w-full ${isInteractive ? 'cursor-grab select-none active:cursor-grabbing' : ''}`}
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={frameloop}
        camera={{ position: cameraPosition, fov }}
        onCreated={({ camera }) => camera.lookAt(...target)}
        // Overflow is left visible so labels attached to the scene are not cut off at the edge of the canvas.
        style={{ pointerEvents: isInteractive ? 'auto' : 'none', overflow: 'visible' }}
      >
        {children}
      </Canvas>
    </div>
  );
}
