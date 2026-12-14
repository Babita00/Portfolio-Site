import type { KeyFact, Project } from '../../types/project';
import { BrowserFrame } from '../ui/BrowserFrame';
import { DepthLayer } from './DepthLayer';
import { TiltStage } from './TiltStage';

interface FactPlacement {
  className: string;
  z: number;
  shift: number;
  delay: number;
}

// Where each of the project's key figures floats around the window. Nearer cards slide further with the mouse.
const factPlacements: FactPlacement[] = [
  { className: 'right-0 top-0', z: 90, shift: 30, delay: 0.35 },
  { className: 'bottom-[4%] right-[1%]', z: 130, shift: 38, delay: 0.5 },
  { className: 'bottom-0 left-[5%]', z: 70, shift: 22, delay: 0.65 },
];

/**
 * One wide window with the product, and the project's key figures floating around it at different depths.
 * The window turns the other way from the CRM showcase, so the two flagships do not look alike.
 */
export function InterviewComposition({ project }: { project: Project }) {
  const preview = project.previews[0];

  return (
    <div className="relative">
      <div className="absolute inset-[12%] rounded-full bg-sky-400/15 blur-3xl" aria-hidden="true" />
      <TiltStage className="aspect-[16/11] w-full" restRotateY={9} restRotateX={4}>
        <DepthLayer className="left-0 top-[10%] w-[90%]" z={-10} shift={12} delay={0.1}>
          <div className="shadow-[0_40px_60px_-30px_rgba(0,0,0,0.9)]">
            <BrowserFrame address={preview.address}>
              <img
                src={preview.src}
                alt=""
                width={preview.width}
                height={preview.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full bg-white"
              />
            </BrowserFrame>
          </div>
        </DepthLayer>

        {project.keyFacts.slice(0, factPlacements.length).map((fact, index) => (
          <DepthLayer
            key={fact.label}
            className={`hidden lg:block ${factPlacements[index].className}`}
            z={factPlacements[index].z}
            shift={factPlacements[index].shift}
            delay={factPlacements[index].delay}
          >
            <FactCard fact={fact} />
          </DepthLayer>
        ))}
      </TiltStage>
    </div>
  );
}

function FactCard({ fact }: { fact: KeyFact }) {
  return (
    <div className="max-w-[11rem] rounded-xl border border-sky-300/25 bg-paper-card/95 px-4 py-3 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
      <p className="text-2xl font-extrabold leading-none tracking-tight text-sky-300 sm:text-3xl">{fact.value}</p>
      <p className="mt-1.5 text-xs leading-snug text-ink-soft">{fact.label}</p>
    </div>
  );
}
