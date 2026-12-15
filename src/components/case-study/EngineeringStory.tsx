import { ChevronDown } from 'lucide-react';
import type { Challenge, StoryPresentation } from '../../types/project';
import { StoryVisual } from './StoryVisual';

interface EngineeringStoryProps {
  challenge: Challenge;
  story: StoryPresentation;
  number: string;
}

/**
 * A flagship engineering story: the problem in a line, a picture of the decision, and the outcome.
 * The full problem, implementation and evidence stay one click away.
 */
export function EngineeringStory({ challenge, story, number }: EngineeringStoryProps) {
  const breakdown = [
    { label: 'Problem', text: challenge.problem },
    { label: 'Implementation', text: challenge.implementation },
    { label: 'Evidence', text: challenge.evidence },
  ];

  return (
    <article className="rounded-2xl border border-line bg-paper-card p-5 sm:p-7">
      <span className="inline-block rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[0.6875rem] text-accent">
        {number} · {story.tag}
      </span>
      <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight">{challenge.title}</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{story.summary}</p>

      <div className="mt-6">
        <StoryVisual visual={story.visual} />
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Key facts">
        {story.facts.map((fact) => (
          <li key={fact} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft">
            {fact}
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-5 border-t border-line pt-6 md:grid-cols-2">
        <div>
          <h4 className="label text-ink">The engineering decision</h4>
          <p className="mt-2 leading-relaxed text-ink-soft">{challenge.decision}</p>
        </div>
        <div className="rounded-xl border border-accent/40 bg-accent-soft/30 p-4">
          <h4 className="label text-accent">Outcome</h4>
          <p className="mt-2 leading-relaxed text-ink">{story.outcome}</p>
        </div>
      </div>

      <details className="group/breakdown mt-6 rounded-xl border border-line">
        <summary className="flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-ink-soft transition-colors hover:text-accent">
          Explore technical breakdown
          <ChevronDown size={16} className="transition-transform duration-300 group-open/breakdown:rotate-180" aria-hidden="true" />
        </summary>
        <dl className="space-y-4 border-t border-line p-4 sm:p-5">
          {breakdown.map((step) => (
            <div key={step.label} className="grid gap-1 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="label pt-1 text-ink">{step.label}</dt>
              <dd className="leading-relaxed text-ink-soft">{step.text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}
