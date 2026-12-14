import { Edges, Html, OrbitControls, Sparkles, useTexture } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react';
import { MathUtils, Object3D, Vector3, type Group, type InstancedMesh, type PerspectiveCamera } from 'three';
import type { Preview } from '../../types/project';
import type { ShowcaseProject } from '../../types/showcase';
import { palette } from './palette';
import { SceneCanvas } from './SceneCanvas';
import { ScreenshotPlane } from './ScreenshotPlane';
import { prepareScreenshots } from './textures';
import { useWindowPointer } from './useWindowPointer';

const SLAB_WIDTH = 3.4;
const SLAB_DEPTH = 2.2;
const SLAB_HEIGHT = 0.08;
const SLAB_TOP = SLAB_HEIGHT / 2;
/** Vertical distance between layers once the stack has opened. */
const OPEN_GAP = 1.05;
/** The stack closes to this gap while it changes project. */
const CLOSED_GAP = 0.14;
const SCREEN_WIDTH = 3.2;
const SCREEN_DEPTH = 2;

// Top to bottom. `level` multiplies the gap to give each layer its height; `key` picks its line of a showcase's tech.
const layers = [
  { key: 'interface', name: 'Interface', level: 1 },
  { key: 'api', name: 'API', level: 0 },
  { key: 'data', name: 'Data', level: -1 },
] as const;

const endpointRows = [1.5, 2.0, 1.2, 1.7, 1.35];
const databaseColumns = [-1.05, 0, 1.05];
const diskHeights = [0.11, 0.27, 0.43];

interface StackSceneProps {
  showcases: ShowcaseProject[];
  activeIndex: number;
}

/**
 * The hero visual: a full stack pulled apart into its three layers, with requests travelling between them.
 * Dragging turns it all the way round, and it keeps gliding for a moment after the drag ends.
 * It presents one project at a time: its screenshot on the top layer and its technology on the labels.
 */
export function StackScene({ showcases, activeIndex }: StackSceneProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <SceneCanvas cameraPosition={[6, 5, 8]} target={[0, 0, 0]} fov={32} reduceMotion={reduceMotion} isInteractive>
      <LabelRoom />
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 6, 4]} intensity={2.2} />
      <pointLight position={[-3, 0.5, 2.5]} intensity={24} color={palette.accent} />
      <Stack showcases={showcases} activeIndex={activeIndex} reduceMotion={reduceMotion} />
      {/* Vertical limits: almost to the top, and far enough under to see the underside without flipping over. */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.9}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI * 0.68}
      />
      <VerticalTouchScroll />
      <Sparkles count={48} scale={[9, 6, 6]} size={2.2} speed={reduceMotion ? 0 : 0.25} opacity={0.45} color={palette.ink} />
    </SceneCanvas>
  );
}

/**
 * The controls claim every touch gesture on the canvas, which would trap a phone user trying to scroll
 * past the hero. This hands vertical swipes back to the page; sideways swipes still turn the stack.
 */
function VerticalTouchScroll() {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    canvas.style.touchAction = 'pan-y';
  }, [canvas]);

  return null;
}

/**
 * Draws the scene a little left of the middle of the canvas, leaving room for the labels on the right.
 * The stack still turns around its own centre, which shifting the camera target would not allow.
 */
function LabelRoom() {
  const camera = useThree((state) => state.camera as PerspectiveCamera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    camera.setViewOffset(size.width, size.height, size.width * 0.1, 0, size.width, size.height);
    return () => camera.clearViewOffset();
  }, [camera, size]);

  return null;
}

interface StackProps extends StackSceneProps {
  reduceMotion: boolean;
}

function Stack({ showcases, activeIndex, reduceMotion }: StackProps) {
  const pointer = useWindowPointer();
  // The project on display. It trails `activeIndex`: the stack closes first, then swaps, then reopens.
  const [shownIndex, setShownIndex] = useState(activeIndex);
  const isChanging = shownIndex !== activeIndex;
  const shown = showcases[shownIndex];
  const previews = useMemo(() => showcases.map((showcase) => showcase.project.previews[showcase.previewIndex]), [showcases]);
  const stack = useRef<Group>(null);
  const slabs = useRef<Array<Group | null>>([]);
  // Starts almost closed so the stack opens as the page loads.
  const gap = useRef(reduceMotion ? OPEN_GAP : 0.2);

  useFrame(({ clock }, delta) => {
    if (!stack.current) return;
    const ease = reduceMotion ? 1 : 1 - Math.exp(-delta * 3);
    const time = reduceMotion ? 0 : clock.elapsedTime;
    // Scrolling away from the hero opens the stack further and turns it.
    const scroll = MathUtils.clamp(window.scrollY / 700, 0, 1);

    gap.current = MathUtils.lerp(gap.current, isChanging ? CLOSED_GAP : OPEN_GAP + scroll * 0.45, ease);
    if (isChanging && gap.current < CLOSED_GAP + 0.08) setShownIndex(activeIndex);
    stack.current.rotation.y = MathUtils.lerp(stack.current.rotation.y, pointer.current.x * 0.12 + scroll * 0.5, ease);
    stack.current.rotation.x = MathUtils.lerp(stack.current.rotation.x, pointer.current.y * 0.04, ease);
    slabs.current.forEach((slab, index) => {
      if (slab) slab.position.y = layers[index].level * gap.current + Math.sin(time * 0.7 + index * 1.7) * 0.04;
    });
  });

  const contents = [
    <InterfaceLayer key="interface" previews={previews} shownIndex={shownIndex} />,
    <ApiLayer key="api" />,
    <DataLayer key="data" />,
  ];

  return (
    <group ref={stack}>
      {layers.map((layer, index) => (
        <group
          key={layer.name}
          ref={(slab) => {
            slabs.current[index] = slab;
          }}
        >
          <Slab>{contents[index]}</Slab>
          <LayerLabel name={layer.name} tech={shown.tech[layer.key]} />
        </group>
      ))}
      <Requests gap={gap} reduceMotion={reduceMotion} />
    </group>
  );
}

function Slab({ children }: { children: ReactNode }) {
  return (
    <>
      <mesh>
        <boxGeometry args={[SLAB_WIDTH, SLAB_HEIGHT, SLAB_DEPTH]} />
        <meshStandardMaterial color={palette.slab} roughness={0.55} metalness={0.3} />
        <Edges color={palette.accent} />
      </mesh>
      {children}
    </>
  );
}

interface InterfaceLayerProps {
  previews: Preview[];
  shownIndex: number;
}

/** The shown project's screenshot lying on the top layer. All of them load up front, so switching never waits. */
function InterfaceLayer({ previews, shownIndex }: InterfaceLayerProps) {
  const screenshots = useTexture(
    previews.map((preview) => preview.src),
    prepareScreenshots,
  );

  return (
    <group rotation-x={-Math.PI / 2} position-y={SLAB_TOP + 0.005}>
      <mesh>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_DEPTH]} />
        <meshBasicMaterial color="#FFFFFF" toneMapped={false} />
      </mesh>
      {previews.map((preview, index) => (
        <ScreenshotPlane
          key={preview.src}
          preview={preview}
          screenshot={screenshots[index]}
          width={SCREEN_WIDTH}
          height={SCREEN_DEPTH}
          isVisible={index === shownIndex}
        />
      ))}
    </group>
  );
}

/** A route table: a method tag and a path on each row. */
function ApiLayer() {
  return (
    <group position-y={SLAB_TOP + 0.015}>
      {endpointRows.map((length, row) => {
        const z = -0.72 + row * 0.36;
        return (
          <group key={row} position-z={z}>
            <mesh position-x={-1.3}>
              <boxGeometry args={[0.36, 0.03, 0.16]} />
              <meshBasicMaterial color={row === 1 ? palette.ink : palette.accent} toneMapped={false} />
            </mesh>
            <mesh position-x={-1 + length / 2}>
              <boxGeometry args={[length, 0.03, 0.16]} />
              <meshStandardMaterial color={palette.raised} roughness={0.6} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Three databases, each drawn as the familiar stack of disks. */
function DataLayer() {
  return (
    <group position-y={SLAB_TOP}>
      {databaseColumns.map((x) =>
        diskHeights.map((y) => (
          <mesh key={`${x}-${y}`} position={[x, y, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.12, 40]} />
            <meshStandardMaterial color={palette.raised} roughness={0.5} metalness={0.3} />
            <Edges color={palette.accent} />
          </mesh>
        )),
      )}
    </group>
  );
}

/**
 * A label pinned to one corner of a layer. As the stack turns it stays on the outside: it switches to
 * the left when its corner passes the middle of the stack, and fades out in views from above or below,
 * where the three layers line up and their labels would pile on top of each other.
 */
function LayerLabel({ name, tech }: { name: string; tech: string }) {
  const corner = useRef<Group>(null);
  const label = useRef<HTMLDivElement>(null);
  const cornerOnScreen = useMemo(() => new Vector3(), []);
  const centreOnScreen = useMemo(() => new Vector3(), []);

  useFrame(({ camera }) => {
    if (!corner.current || !label.current) return;
    corner.current.getWorldPosition(cornerOnScreen).project(camera);
    centreOnScreen.set(0, corner.current.getWorldPosition(centreOnScreen).y, 0).project(camera);
    // 0 when the camera is level with the stack, 1 when it looks straight down.
    const elevation = camera.position.y / camera.position.length();

    label.current.dataset.side = cornerOnScreen.x < centreOnScreen.x ? 'left' : 'right';
    label.current.style.opacity = elevation > 0.12 && elevation < 0.75 ? '1' : '0';
  });

  return (
    <group ref={corner} position={[SLAB_WIDTH / 2, 0, -SLAB_DEPTH / 2]}>
      <Html zIndexRange={[20, 0]} pointerEvents="none">
        <div
          ref={label}
          className="flex -translate-y-1/2 select-none items-center gap-2 whitespace-nowrap px-1.5 transition-opacity duration-300 data-[side=left]:-translate-x-full data-[side=left]:flex-row-reverse data-[side=left]:text-right"
        >
          <span className="h-px w-4 bg-ink-faint sm:w-8" />
          <span>
            <span className="label block text-ink">{name}</span>
            <span className="hidden font-mono text-[0.6875rem] text-ink-muted sm:block">{tech}</span>
          </span>
        </div>
      </Html>
    </group>
  );
}

interface RequestsProps {
  gap: MutableRefObject<number>;
  reduceMotion: boolean;
}

/** Dots travelling up and down between the layers, like requests and responses. */
function Requests({ gap, reduceMotion }: RequestsProps) {
  const mesh = useRef<InstancedMesh>(null);
  const dot = useMemo(() => new Object3D(), []);
  const paths = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        x: -1.4 + (index % 6) * 0.56,
        z: index < 6 ? -0.55 : 0.6,
        speed: 0.16 + ((index * 7) % 5) * 0.035,
        offset: (index * 0.37) % 1,
        isRising: index % 2 === 0,
      })),
    [],
  );

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const time = reduceMotion ? 0 : clock.elapsedTime;
    paths.forEach((path, index) => {
      const travelled = (path.offset + time * path.speed) % 1;
      const progress = path.isRising ? travelled : 1 - travelled;
      dot.position.set(path.x, MathUtils.lerp(-gap.current, gap.current, progress), path.z);
      // Shrinks to nothing at both ends, so dots appear and disappear inside a layer.
      dot.scale.setScalar(Math.sin(travelled * Math.PI));
      dot.updateMatrix();
      mesh.current?.setMatrixAt(index, dot.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, paths.length]}>
      <sphereGeometry args={[0.05, 12, 12]} />
      <meshBasicMaterial color={palette.accent} toneMapped={false} />
    </instancedMesh>
  );
}
