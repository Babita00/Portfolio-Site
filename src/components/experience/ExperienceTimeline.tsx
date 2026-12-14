import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { TimelineTrack, TimelineTrackId } from '../../types/experience';
import { easeOut } from '../../utils/motion';

interface ExperienceTimelineProps {
  tracks: TimelineTrack[];
  /** The track being pointed at, here or in the details below. `null` when none is. */
  activeTrack: TimelineTrackId | null;
  onActiveTrackChange: (track: TimelineTrackId | null) => void;
}

const barStyles: Record<TimelineTrackId, string> = {
  education: 'bg-line-strong text-ink',
  work: 'bg-accent text-paper',
};

/** Seconds the playhead takes to travel from the first year to today. The bars are timed against it. */
const SWEEP = 2;

/** A date as a decimal year, e.g. 1 July 2025 is 2025.5. */
function toYear(date: Date): number {
  return date.getFullYear() + date.getMonth() / 12;
}

/**
 * Bars on a shared axis of years, so how long each thing lasted and where they overlap can be read at a glance.
 * Each time the chart scrolls into view it plays through: a playhead travels from the first year to today,
 * and every bar starts growing as the playhead reaches its first month.
 */
export function ExperienceTimeline({ tracks, activeTrack, onActiveTrackChange }: ExperienceTimelineProps) {
  // The whole chart is watched, not each bar: a bar that has not grown yet has no width to scroll into view.
  const chart = useRef<HTMLDivElement>(null);
  const isInView = useInView(chart, { margin: '-96px' });
  const today = new Date();
  const firstYear = Math.min(...tracks.map((track) => track.start.getFullYear()));
  const lastYear = today.getFullYear() + 1;
  const years = Array.from({ length: lastYear - firstYear }, (_, index) => firstYear + index);
  const toPercent = (year: number) => ((year - firstYear) / (lastYear - firstYear)) * 100;
  const todayPercent = toPercent(toYear(today));
  /** When, during the sweep, the playhead passes a point of the axis. */
  const sweepDelay = (percent: number) => (percent / todayPercent) * SWEEP;

  const summary = tracks
    .map((track) => `${track.label}, ${track.start.getFullYear()} to ${track.end ? track.end.getFullYear() : 'present'}`)
    .join('; ');

  return (
    <div ref={chart} role="img" aria-label={`Timeline: ${summary}.`} className="pt-7">
      <div className="relative">
        {/* A faint vertical line at the start of each year, behind the bars. */}
        {years.map((year) => (
          <span
            key={year}
            className="absolute inset-y-0 w-px bg-line"
            style={{ left: `${toPercent(year)}%` }}
            aria-hidden="true"
          />
        ))}

        <div className="relative space-y-2 py-3">
          {tracks.map((track) => {
            const left = toPercent(toYear(track.start));
            const right = toPercent(toYear(track.end ?? today));
            const isDimmed = activeTrack !== null && activeTrack !== track.id;
            const delay = sweepDelay(left);
            const duration = sweepDelay(right) - delay;

            return (
              <div key={track.id} className="h-9">
                <motion.div
                  className={`relative flex h-full items-center rounded-md px-3 transition-opacity duration-300 ${barStyles[track.id]} ${
                    isDimmed ? 'opacity-40' : ''
                  }`}
                  style={{ marginLeft: `${left}%`, width: `${right - left}%`, originX: 0 }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isInView ? 1 : 0 }}
                  transition={isInView ? { duration, delay, ease: 'linear' } : { duration: 0 }}
                  onMouseEnter={() => onActiveTrackChange(track.id)}
                  onMouseLeave={() => onActiveTrackChange(null)}
                >
                  {track.end === null && <Shimmer />}
                  <motion.span
                    className="relative truncate text-xs font-bold sm:text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isInView ? 1 : 0 }}
                    transition={isInView ? { duration: 0.4, delay: delay + duration * 0.5 } : { duration: 0 }}
                  >
                    {track.label}
                  </motion.span>
                </motion.div>
              </div>
            );
          })}
        </div>

        <motion.div
          className="absolute -top-7 bottom-0 flex -translate-x-1/2 flex-col items-center"
          initial={{ left: '0%', opacity: 0 }}
          animate={{ left: isInView ? `${todayPercent}%` : '0%', opacity: isInView ? 1 : 0 }}
          transition={isInView ? { left: { duration: SWEEP, ease: 'linear' }, opacity: { duration: 0.2 } } : { duration: 0 }}
          aria-hidden="true"
        >
          <span className="rounded bg-accent px-1.5 py-0.5 font-mono text-[0.625rem] font-bold uppercase tracking-label text-paper">
            Now
          </span>
          <span className="w-px flex-1 bg-accent" />
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70 motion-reduce:hidden" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
        </motion.div>
      </div>

      <div className="relative h-6 border-t border-line-strong">
        {years.map((year) => (
          <motion.span
            key={year}
            className="absolute top-2 font-mono text-[0.6875rem] text-ink-muted"
            style={{ left: `${toPercent(year)}%` }}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : -6 }}
            transition={isInView ? { duration: 0.4, delay: sweepDelay(toPercent(year)), ease: easeOut } : { duration: 0 }}
          >
            {year}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/** A band of light that keeps crossing a bar, marking it as still in progress. */
function Shimmer() {
  return (
    <span className="absolute inset-0 overflow-hidden rounded-md" aria-hidden="true">
      <motion.span
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        initial={{ left: '-35%' }}
        animate={{ left: '100%' }}
        transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.4, delay: SWEEP }}
      />
    </span>
  );
}
