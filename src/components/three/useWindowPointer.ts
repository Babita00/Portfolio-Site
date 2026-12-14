import { useEffect, useRef } from 'react';

/**
 * Mouse position over the window as -1..1 on each axis. Kept in a ref so a scene can read it
 * every frame without re-rendering. Touch is ignored: a finger scrolling should not steer the scene.
 */
export function useWindowPointer() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return pointer;
}
