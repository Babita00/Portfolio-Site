import { Edges, Html, Sparkles, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import { useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import { MathUtils, Object3D, type Group, type InstancedMesh } from 'three';
import interfaceScreenshot from '../../assets/projects/prepbox-landing.webp';
import { palette } from './palette';
import { SceneCanvas } from './SceneCanvas';
import { prepareScreenshots } from './textures';
import { useWindowPointer } from './useWindowPointer';

const SLAB_WIDTH = 3.4;
const SLAB_DEPTH = 2.2;
const SLAB_HEIGHT = 0.08;
const SLAB_TOP = SLAB_HEIGHT / 2;
/** Vertical distance between layers once the stack has opened. */
const OPEN_GAP = 1.05;

// Top to bottom. `level` multiplies the gap to give each layer its height.
const layers = [
  { name: 'Interface', tech: 'React · Next.js', level: 1 },
  { name: 'API', tech: 'Node.js · NestJS', level: 0 },
  { name: 'Data', tech: 'PostgreSQL · Prisma', level: -1 },
] as const;

const endpointRows = [1.5, 2.0, 1.2, 1.7, 1.35];
const databaseColumns = [-1.05, 0, 1.05];
const diskHeights = [0.11, 0.27, 0.43];

/** The hero visual: a full stack pulled apart into its three layers, with requests travelling between them. */
export function StackScene() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <SceneCanvas cameraPosition={[6, 5, 8]} target={[0.7, 0, -0.5]} fov={30} reduceMotion={reduceMotion}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 6, 4]} intensity={2.2} />
      <pointLight position={[-3, 0.5, 2.5]} intensity={24} color={palette.accent} />
      <Stack reduceMotion={reduceMotion} />
      <Sparkles count={48} scale={[9, 6, 6]} size={2.2} speed={reduceMotion ? 0 : 0.25} opacity={0.45} color={palette.ink} />
    </SceneCanvas>
  );
}

function Stack({ reduceMotion }: { reduceMotion: boolean }) {
  const pointer = useWindowPointer();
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

    gap.current = MathUtils.lerp(gap.current, OPEN_GAP + scroll * 0.45, ease);
    stack.current.rotation.y = MathUtils.lerp(stack.current.rotation.y, pointer.current.x * 0.22 + scroll * 0.5, ease);
    stack.current.rotation.x = MathUtils.lerp(stack.current.rotation.x, pointer.current.y * 0.06, ease);
    slabs.current.forEach((slab, index) => {
      if (slab) slab.position.y = layers[index].level * gap.current + Math.sin(time * 0.7 + index * 1.7) * 0.04;
    });
  });

  const contents = [<InterfaceLayer key="interface" />, <ApiLayer key="api" />, <DataLayer key="data" />];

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
          <LayerLabel name={layer.name} tech={layer.tech} />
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

/** A real product screenshot lying on the top layer. */
function InterfaceLayer() {
  const screenshot = useTexture(interfaceScreenshot, prepareScreenshots);

  return (
    <mesh rotation-x={-Math.PI / 2} position-y={SLAB_TOP + 0.005}>
      <planeGeometry args={[3.2, 2]} />
      <meshBasicMaterial map={screenshot} toneMapped={false} />
    </mesh>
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

function LayerLabel({ name, tech }: { name: string; tech: string }) {
  return (
    <Html position={[SLAB_WIDTH / 2, 0, -SLAB_DEPTH / 2]} zIndexRange={[20, 0]} pointerEvents="none">
      <div className="flex -translate-y-1/2 items-center gap-2 whitespace-nowrap pl-1.5">
        <span className="h-px w-4 bg-ink-faint sm:w-8" />
        <span>
          <span className="label block text-ink">{name}</span>
          <span className="hidden font-mono text-[0.6875rem] text-ink-muted sm:block">{tech}</span>
        </span>
      </div>
    </Html>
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
