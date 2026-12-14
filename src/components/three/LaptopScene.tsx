import { useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';
import { MathUtils, PlaneGeometry, type Group, type Texture } from 'three';
import type { Preview } from '../../types/project';
import { palette } from './palette';
import { SceneCanvas } from './SceneCanvas';
import { prepareScreenshots } from './textures';
import { useWindowPointer } from './useWindowPointer';

const BODY_WIDTH = 3.3;
const BODY_DEPTH = 2.2;
const BASE_HEIGHT = 0.1;
const LID_HEIGHT = 2.15;
const SCREEN_WIDTH = 3;
const SCREEN_HEIGHT = 1.875;
const LID_OPEN = -0.2;
const LID_CLOSED = Math.PI / 2 - 0.02;

interface LaptopSceneProps {
  previews: Preview[];
  activeIndex: number;
}

/** A laptop that opens on load and shows the active screenshot of a project on its screen. */
export function LaptopScene({ previews, activeIndex }: LaptopSceneProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <SceneCanvas cameraPosition={[0, 1.7, 6.3]} target={[0, 1.0, 0]} fov={28} reduceMotion={reduceMotion}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 5, 5]} intensity={2.4} />
      <pointLight position={[-4, 2, 3]} intensity={30} color={palette.accent} />
      <Laptop previews={previews} activeIndex={activeIndex} reduceMotion={reduceMotion} />
    </SceneCanvas>
  );
}

interface LaptopProps extends LaptopSceneProps {
  reduceMotion: boolean;
}

function Laptop({ previews, activeIndex, reduceMotion }: LaptopProps) {
  const pointer = useWindowPointer();
  const laptop = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const screenshots = useTexture(
    previews.map((preview) => preview.src),
    prepareScreenshots,
  );

  useFrame(({ clock }, delta) => {
    if (!laptop.current || !lid.current) return;
    const ease = reduceMotion ? 1 : 1 - Math.exp(-delta * 2.4);
    const time = reduceMotion ? 0 : clock.elapsedTime;

    lid.current.rotation.x = MathUtils.lerp(lid.current.rotation.x, LID_OPEN, ease);
    laptop.current.rotation.y = MathUtils.lerp(laptop.current.rotation.y, -0.26 + pointer.current.x * 0.3, ease);
    laptop.current.rotation.x = MathUtils.lerp(laptop.current.rotation.x, 0.06 + pointer.current.y * 0.06, ease);
    laptop.current.position.y = Math.sin(time * 0.8) * 0.04;
  });

  return (
    <group ref={laptop}>
      <mesh position-y={BASE_HEIGHT / 2}>
        <boxGeometry args={[BODY_WIDTH, BASE_HEIGHT, BODY_DEPTH]} />
        <Aluminium />
      </mesh>
      {/* Keyboard well and trackpad. */}
      <mesh rotation-x={-Math.PI / 2} position={[0, BASE_HEIGHT + 0.002, -0.35]}>
        <planeGeometry args={[2.9, 1.05]} />
        <meshStandardMaterial color={palette.slab} roughness={0.8} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, BASE_HEIGHT + 0.002, 0.62]}>
        <planeGeometry args={[1, 0.6]} />
        <meshStandardMaterial color="#9DA1AE" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* The lid turns around the hinge at the back edge of the base. */}
      <group ref={lid} position={[0, BASE_HEIGHT, -BODY_DEPTH / 2]} rotation-x={reduceMotion ? LID_OPEN : LID_CLOSED}>
        <mesh position-y={LID_HEIGHT / 2}>
          <boxGeometry args={[BODY_WIDTH, LID_HEIGHT, 0.07]} />
          <Aluminium />
        </mesh>
        <group position={[0, LID_HEIGHT / 2, 0.036]}>
          <mesh>
            <planeGeometry args={[BODY_WIDTH - 0.1, LID_HEIGHT - 0.1]} />
            <meshBasicMaterial color={palette.black} />
          </mesh>
          <mesh position-z={0.001}>
            <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
            <meshBasicMaterial color="#FFFFFF" toneMapped={false} />
          </mesh>
          {previews.map((preview, index) => (
            <ScreenImage key={preview.src} preview={preview} screenshot={screenshots[index]} isVisible={index === activeIndex} />
          ))}
        </group>
      </group>
    </group>
  );
}

function Aluminium() {
  return <meshStandardMaterial color={palette.aluminium} roughness={0.42} metalness={0.35} />;
}

interface ScreenImageProps {
  preview: Preview;
  screenshot: Texture;
  isVisible: boolean;
}

/**
 * A screenshot fitted to the screen from its top-left corner. Tall images lose their bottom; wide ones
 * are shown at no less than 80% of the screen height, losing their right edge rather than becoming a thin strip.
 */
function ScreenImage({ preview, screenshot, isVisible }: ScreenImageProps) {
  const { geometry, height } = useMemo(() => {
    const imageAspect = preview.width / preview.height;
    const screenAspect = SCREEN_WIDTH / SCREEN_HEIGHT;
    const isWide = imageAspect > screenAspect;
    const height = isWide ? Math.max(SCREEN_WIDTH / imageAspect, SCREEN_HEIGHT * 0.8) : SCREEN_HEIGHT;
    const shownWidth = isWide ? Math.min(1, SCREEN_WIDTH / (height * imageAspect)) : 1;
    const shownHeight = isWide ? 1 : imageAspect / screenAspect;

    const geometry = new PlaneGeometry(SCREEN_WIDTH, height);
    const uv = geometry.attributes.uv;
    for (let index = 0; index < uv.count; index += 1) {
      uv.setXY(index, uv.getX(index) * shownWidth, 1 - (1 - uv.getY(index)) * shownHeight);
    }
    return { geometry, height };
  }, [preview]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={[0, (SCREEN_HEIGHT - height) / 2, 0.002]} visible={isVisible}>
      <meshBasicMaterial map={screenshot} toneMapped={false} />
    </mesh>
  );
}
