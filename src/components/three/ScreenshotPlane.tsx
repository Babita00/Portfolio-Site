import { useEffect, useMemo } from 'react';
import { PlaneGeometry, type Texture } from 'three';
import type { Preview } from '../../types/project';

interface ScreenshotPlaneProps {
  preview: Preview;
  screenshot: Texture;
  /** Size of the surface the screenshot sits on: a laptop screen, or the top of a slab. */
  width: number;
  height: number;
  isVisible?: boolean;
}

/**
 * A screenshot fitted to a surface from its top-left corner, centred on that surface's middle. Tall images
 * lose their bottom; wide ones are shown at no less than 80% of the surface height, losing their right edge
 * rather than becoming a thin strip. Put a plain backing behind it for the part a wide image leaves empty.
 */
export function ScreenshotPlane({ preview, screenshot, width, height, isVisible = true }: ScreenshotPlaneProps) {
  const { geometry, shownHeight } = useMemo(() => {
    const imageAspect = preview.width / preview.height;
    const surfaceAspect = width / height;
    const isWide = imageAspect > surfaceAspect;
    const shownHeight = isWide ? Math.max(width / imageAspect, height * 0.8) : height;
    const visibleAcross = isWide ? Math.min(1, width / (shownHeight * imageAspect)) : 1;
    const visibleDown = isWide ? 1 : imageAspect / surfaceAspect;

    const geometry = new PlaneGeometry(width, shownHeight);
    const uv = geometry.attributes.uv;
    for (let index = 0; index < uv.count; index += 1) {
      uv.setXY(index, uv.getX(index) * visibleAcross, 1 - (1 - uv.getY(index)) * visibleDown);
    }
    return { geometry, shownHeight };
  }, [preview, width, height]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={[0, (height - shownHeight) / 2, 0.002]} visible={isVisible}>
      <meshBasicMaterial map={screenshot} toneMapped={false} />
    </mesh>
  );
}
