import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../../types/project";
import { coreStack } from "../../utils/stack";
import { SiteLinkItem } from "../ui/SiteLinkItem";
import { SpotlightCard } from "../ui/SpotlightCard";
import { TechList } from "../ui/TechList";

interface SecondaryProjectProps {
  project: Project;
  index: string;
}

/** A project in the supporting list: a compact row with a thumbnail, one line and the core stack. The whole row opens the case study. */
export function SecondaryProject({ project, index }: SecondaryProjectProps) {
  const preview = project.previews[0];
  const liveSite = project.sites.find((site) => site.available);

  return (
    <SpotlightCard className="h-full rounded-2xl border border-line bg-paper-card transition duration-300 hover:-translate-y-1 hover:border-line-strong">
      <article className="flex h-full flex-col sm:flex-row">
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-t-2xl bg-white sm:aspect-auto sm:w-[38%] sm:rounded-l-2xl sm:rounded-tr-none">
          <img
            src={preview.src}
            alt=""
            width={preview.width}
            height={preview.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover/spot:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="label">
            <span className="text-accent">
              <span className="sr-only">Project </span>
              {index}
            </span>{" "}
            <span className="text-ink-faint">/</span> {project.category}
          </p>
          <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight">
            {project.title}
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-snug text-ink-soft">
            {project.cardSummary}
          </p>
          <div className="mt-4">
            <TechList
              items={coreStack(project.stack)}
              label="Core technologies"
            />
          </div>
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
            {/* This link stretches over the whole row, so a click anywhere on it opens the case study. */}
            <Link
              to={`/work/${project.slug}`}
              className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors after:absolute after:inset-0 after:rounded-2xl hover:text-accent"
            >
              Further Details
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover/cta:translate-x-1"
                aria-hidden="true"
              />
              <span className="sr-only">: {project.title}</span>
            </Link>
            {liveSite && (
              <span className="relative z-10">
                <SiteLinkItem site={liveSite} />
              </span>
            )}
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
