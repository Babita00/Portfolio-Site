import type { Preview, Project } from '../../types/project';
import { BrowserFrame } from '../ui/BrowserFrame';
import { DepthLayer } from './DepthLayer';
import { TiltStage } from './TiltStage';

/**
 * The two products of the study-abroad platform as two browser windows at different depths: head office
 * behind, the agency CRM in front, overlapping, turned slightly toward the text on their left.
 */
export function CrmComposition({ project }: { project: Project }) {
  const [agency, headOffice] = project.previews;
  const [agencyName, headOfficeName] = project.platforms?.map((platform) => platform.name) ?? [];

  return (
    <div className="relative">
      <div className="absolute inset-[12%] rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
      <TiltStage className="aspect-[16/11] w-full" restRotateY={-9} restRotateX={4}>
        <DepthLayer className="right-0 top-0 w-[86%]" z={-30} shift={10} delay={0.1}>
          <Window preview={headOffice} name={headOfficeName} nameClassName="-top-3 right-4" />
        </DepthLayer>
        <DepthLayer className="bottom-[3%] left-0 w-[74%]" z={70} shift={26} delay={0.3}>
          <Window preview={agency} name={agencyName} nameClassName="-bottom-3 left-4" />
        </DepthLayer>
      </TiltStage>
    </div>
  );
}

interface WindowProps {
  preview: Preview;
  /** Shown on a tag at the corner of the window, so it is clear which product is which. */
  name?: string;
  nameClassName: string;
}

function Window({ preview, name, nameClassName }: WindowProps) {
  return (
    <div className="relative shadow-[0_40px_60px_-30px_rgba(0,0,0,0.9)]">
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
      {name && (
        <span
          className={`absolute rounded-full bg-ink px-3 py-1 text-[0.6875rem] font-semibold text-paper shadow-md ${nameClassName}`}
        >
          {name}
        </span>
      )}
    </div>
  );
}
