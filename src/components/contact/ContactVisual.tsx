import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { DepthLayer } from '../projects/DepthLayer';
import { TiltStage } from '../projects/TiltStage';

/**
 * An open envelope with a letter rising out of it, built from flat layers at different depths. It floats
 * gently on its own and leans toward the mouse. Purely decorative, so it is hidden from screen readers.
 */
export function ContactVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[17rem] lg:max-w-[24rem]" aria-hidden="true">
      <div className="absolute inset-[14%] rounded-full bg-accent/20 blur-3xl" />
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <TiltStage className="aspect-[5/4] w-full" restRotateY={-16} restRotateX={10} maxTilt={9}>
          {/* The inside of the envelope and its opened flap, behind the letter. */}
          <DepthLayer className="inset-x-[8%] bottom-[8%] top-[8%]" z={-20} shift={6}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-[36%] w-full overflow-visible">
              <polygon points="0,100 50,4 100,100" className="fill-paper-deep stroke-line-strong" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="h-[64%] rounded-b-2xl border border-line-strong bg-paper-deep" />
          </DepthLayer>

          <DepthLayer className="inset-x-[17%] top-[18%] h-[56%]" z={25} shift={16} delay={0.15}>
            <div className="flex h-full flex-col gap-[7%] rounded-lg bg-ink p-[9%] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.9)]">
              <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-label text-paper">Hello,</span>
              <span className="h-1.5 w-4/5 rounded-full bg-paper/20" />
              <span className="h-1.5 w-3/5 rounded-full bg-paper/20" />
              <span className="h-1.5 w-2/3 rounded-full bg-accent/70" />
            </div>
          </DepthLayer>

          {/* The front pocket, covering the lower half of the letter. */}
          <DepthLayer className="inset-x-[8%] bottom-[8%] h-[53.8%]" z={60} shift={26} delay={0.3}>
            <div className="h-full overflow-hidden rounded-b-2xl shadow-[0_40px_50px_-28px_rgba(0,0,0,0.95)]">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                <defs>
                  <linearGradient id="contact-envelope" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#232733" />
                    <stop offset="1" stopColor="#11131A" />
                  </linearGradient>
                </defs>
                <polygon
                  points="0,0 50,52 100,0 100,100 0,100"
                  fill="url(#contact-envelope)"
                  className="stroke-line-strong"
                  vectorEffect="non-scaling-stroke"
                />
                <path d="M0,100 L50,52 L100,100" fill="none" className="stroke-line" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </DepthLayer>

          <DepthLayer className="right-[2%] top-[20%]" z={110} shift={38} delay={0.5}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-paper shadow-[0_16px_30px_-10px_rgba(124,150,255,0.7)] lg:h-14 lg:w-14">
              <Send size={20} />
            </span>
          </DepthLayer>
        </TiltStage>
      </motion.div>
    </div>
  );
}
