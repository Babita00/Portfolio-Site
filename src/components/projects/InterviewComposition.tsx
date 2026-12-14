import type { Project } from '../../types/project';
import { BrowserFrame } from '../ui/BrowserFrame';
import { DepthLayer } from './DepthLayer';
import { TiltStage } from './TiltStage';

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

      </TiltStage>
    </div>
  );
}
