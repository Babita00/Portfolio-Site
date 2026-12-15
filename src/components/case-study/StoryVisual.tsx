import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { StoryVisual as StoryVisualData, VisualBox, VisualSide } from '../../types/project';
import { easeOut } from '../../utils/motion';

interface StoryVisualProps {
  visual: StoryVisualData;
}

/** The picture at the centre of an engineering story: a request flow, a before and after, or a split of responsibility. */
export function StoryVisual({ visual }: StoryVisualProps) {
  if (visual.kind === 'flow') return <FlowVisual steps={visual.steps} result={visual.result} />;
  if (visual.kind === 'beforeAfter') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Side side={visual.before} badge="Before" tone="before" order={0} />
        <Side side={visual.after} badge="After" tone="after" order={1} />
      </div>
    );
  }
  return (
    <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <Side side={visual.left} badge={null} tone={visual.isLeftRemoved ? 'before' : 'neutral'} order={0} />
      <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-accent md:flex-col">
        {visual.connector}
        <ArrowRight size={16} className="hidden md:block" aria-hidden="true" />
        <ArrowDown size={16} className="md:hidden" aria-hidden="true" />
      </p>
      <Side side={visual.right} badge={null} tone="after" order={1} />
    </div>
  );
}

/** Fades a piece of a visual in, a little after the piece before it, the first time it is seen. */
function Appear({ order, className, children }: { order: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.45, delay: order * 0.18, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

function Box({ box, isStruck = false }: { box: VisualBox; isStruck?: boolean }) {
  return (
    <div className="rounded-lg border border-line bg-paper px-3 py-2.5 text-center">
      <p className={`text-sm font-semibold leading-snug ${isStruck ? 'text-ink-muted line-through' : 'text-ink'}`}>{box.label}</p>
      {box.detail && <p className="mt-0.5 text-xs leading-snug text-ink-muted">{box.detail}</p>}
    </div>
  );
}

const sideTones = {
  before: { frame: 'border-line', badge: 'border-red-400/30 bg-red-400/10 text-red-300' },
  after: { frame: 'border-accent/40 bg-accent-soft/20', badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' },
  neutral: { frame: 'border-line', badge: '' },
} as const;

interface SideProps {
  side: VisualSide;
  /** "Before" or "After", or null when the heading says enough. */
  badge: string | null;
  tone: keyof typeof sideTones;
  order: number;
}

function Side({ side, badge, tone, order }: SideProps) {
  const styles = sideTones[tone];
  return (
    <Appear order={order} className={`flex h-full flex-col rounded-xl border p-4 ${styles.frame}`}>
      {badge && (
        <span className={`mb-3 self-start rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium ${styles.badge}`}>{badge}</span>
      )}
      <p className="text-sm font-bold text-ink">{side.heading}</p>
      <div className="mt-3 space-y-2">
        {side.boxes.map((box) => (
          <Box key={box.label + (box.detail ?? '')} box={box} isStruck={tone === 'before' && badge === null} />
        ))}
      </div>
      <p className="mt-auto pt-3 text-xs leading-snug text-ink-muted">{side.caption}</p>
    </Appear>
  );
}

function FlowVisual({ steps, result }: { steps: VisualBox[]; result: string }) {
  // A long flow runs left to right on wide screens; a short one reads better stacked.
  const isRow = steps.length > 3;
  return (
    <div className={isRow ? 'flex flex-col items-stretch gap-2 lg:flex-row lg:items-center' : 'mx-auto flex max-w-md flex-col gap-2'}>
      {steps.map((step, index) => (
        <Appear key={step.label} order={index} className={`flex gap-2 ${isRow ? 'flex-col lg:flex-1 lg:flex-row lg:items-center' : 'flex-col'}`}>
          <div className="flex-1">
            <Box box={step} />
          </div>
          <FlowArrow isRow={isRow} />
        </Appear>
      ))}
      <Appear order={steps.length} className={isRow ? 'self-center' : 'self-center'}>
        <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          {result}
        </span>
      </Appear>
    </div>
  );
}

function FlowArrow({ isRow }: { isRow: boolean }) {
  return (
    <span className="flex justify-center text-ink-muted" aria-hidden="true">
      <ArrowDown size={15} className={isRow ? 'lg:hidden' : ''} />
      {isRow && <ArrowRight size={15} className="hidden lg:block" />}
    </span>
  );
}
