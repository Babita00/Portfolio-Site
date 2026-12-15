import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import type { Architecture, ArchitectureLink, ArchitectureNode, ArchitectureTier } from '../../types/project';
import { easeOut } from '../../utils/motion';

const tiers: readonly ArchitectureTier[] = ['Clients', 'Services', 'Data & integrations'];

interface ArchitectureDiagramProps {
  architecture: Architecture;
}

/**
 * The system as three rows of components joined by lines that draw themselves as the diagram comes into view.
 * Selecting a component lights up what it talks to. Every connection is also written out below, so nothing
 * depends on hovering.
 */
export function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { nodes, links } = architecture;
  const rows = tiers.map((tier) => nodes.filter((node) => node.tier === tier)).filter((row) => row.length > 0);
  const nameOf = (id: string) => nodes.find((node) => node.id === id)?.name ?? id;

  const touchesActive = (link: ArchitectureLink) => activeId !== null && (link.from === activeId || link.to === activeId);
  const isNodeLit = (id: string) =>
    activeId === null || id === activeId || links.some((link) => touchesActive(link) && (link.from === id || link.to === id));

  return (
    <div onMouseLeave={() => setActiveId(null)}>
      <div className="blueprint rounded-2xl border border-line bg-paper-card p-4 sm:p-8">
        {rows.map((row, rowIndex) => (
          <div key={row[0].tier}>
            {rowIndex > 0 && (
              <Edges upper={rows[rowIndex - 1]} lower={row} links={links} isLit={touchesActive} delay={rowIndex * 0.35} />
            )}
            <p className={`label mb-3 md:mt-1 ${rowIndex > 0 ? 'mt-6' : 'mt-1'}`}>{row[0].tier}</p>
            <motion.ul
              className="grid gap-3 sm:grid-cols-2 md:gap-0 md:[grid-template-columns:repeat(var(--columns),minmax(0,1fr))]"
              style={{ '--columns': row.length } as CSSProperties}
              aria-label={row[0].tier}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-48px' }}
              transition={{ duration: 0.5, delay: rowIndex * 0.35, ease: easeOut }}
            >
              {row.map((node) => (
                <li key={node.id} className="md:px-1.5">
                  <NodeCard
                    node={node}
                    isActive={node.id === activeId}
                    isDimmed={!isNodeLit(node.id)}
                    onActivate={() => setActiveId(node.id)}
                    onDeactivate={() => setActiveId(null)}
                  />
                </li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>

      <h3 className="label mt-6 text-ink">How they talk</h3>
      <ul className="mt-3 grid gap-x-8 gap-y-2 md:grid-cols-2">
        {links.map((link) => (
          <li
            key={`${link.from}-${link.to}`}
            className={`flex gap-2 text-sm leading-snug transition-opacity duration-300 ${
              activeId === null || touchesActive(link) ? 'opacity-100' : 'opacity-35'
            }`}
          >
            <span className="shrink-0 font-medium text-ink">
              {nameOf(link.from)}
              <ArrowRight size={13} className="mx-1 inline text-accent" aria-hidden="true" />
              <span className="sr-only">to </span>
              {nameOf(link.to)}
            </span>
            <span className="text-ink-muted">{link.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface NodeCardProps {
  node: ArchitectureNode;
  isActive: boolean;
  isDimmed: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

function NodeCard({ node, isActive, isDimmed, onActivate, onDeactivate }: NodeCardProps) {
  // Another product, or a third-party service, sits behind a dashed boundary: it is not part of this system.
  const boundary = node.externalParts ? 'Independent product' : node.isExternal ? 'External service' : null;
  const frame = isActive ? 'border-accent bg-accent-soft/50' : boundary ? 'border-dashed border-line-strong bg-paper-deep/40' : 'border-line bg-paper';

  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      onClick={onActivate}
      aria-pressed={isActive}
      className={`flex h-full w-full flex-col rounded-xl border p-3 text-left transition-all duration-300 sm:p-4 ${frame} ${
        isDimmed ? 'opacity-40' : 'opacity-100'
      }`}
    >
      {boundary && <span className="label mb-1.5">{boundary}</span>}
      <span className="font-semibold leading-snug text-ink">{node.name}</span>
      <span className="mt-1 font-mono text-[0.6875rem] text-accent">{node.tech}</span>
      <span className="mt-2 text-xs leading-snug text-ink-muted">{node.role}</span>
      {node.externalParts && (
        <span className="mt-3 flex flex-col gap-1">
          {node.externalParts.map((part) => (
            <span key={part} className="rounded border border-line bg-paper px-2 py-1 text-[0.6875rem] leading-tight text-ink-soft">
              {part}
            </span>
          ))}
        </span>
      )}
    </button>
  );
}

interface EdgesProps {
  upper: ArchitectureNode[];
  lower: ArchitectureNode[];
  links: ArchitectureLink[];
  isLit: (link: ArchitectureLink) => boolean;
  /** Seconds to wait before drawing, so rows connect in order from the top. */
  delay: number;
}

/** Lines between two rows. Nodes share a row evenly, so each one's centre is a fixed share of the width. */
function Edges({ upper, lower, links, isLit, delay }: EdgesProps) {
  const isMotionReduced = useReducedMotion();
  const centre = (row: ArchitectureNode[], id: string) => ((row.findIndex((node) => node.id === id) + 0.5) / row.length) * 100;
  const between = links.flatMap((link) => {
    const fromUpper = upper.some((node) => node.id === link.from) && lower.some((node) => node.id === link.to);
    const fromLower = lower.some((node) => node.id === link.from) && upper.some((node) => node.id === link.to);
    if (!fromUpper && !fromLower) return [];
    const [top, bottom] = fromUpper ? [link.from, link.to] : [link.to, link.from];
    return [{ link, x1: centre(upper, top), x2: centre(lower, bottom) }];
  });

  return (
    <motion.svg
      className="hidden h-14 w-full md:block"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      // Revealed from the top down, so the lines appear to draw towards the row below.
      initial={{ clipPath: isMotionReduced ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.7, delay, ease: easeOut }}
    >
      {between.map(({ link, x1, x2 }) => (
        <path
          key={`${link.from}-${link.to}`}
          d={`M ${x1} 0 C ${x1} 50, ${x2} 50, ${x2} 100`}
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeWidth={isLit(link) ? 2 : 1.5}
          strokeOpacity={isLit(link) ? 1 : 0.45}
          className="stroke-accent transition-all duration-300"
        />
      ))}
    </motion.svg>
  );
}
