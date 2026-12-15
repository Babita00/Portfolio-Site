import type { Challenge } from '../../types/project';

interface ChallengeCardProps {
  challenge: Challenge;
  number: string;
}

/**
 * An engineering problem told in short labelled steps. A full story names the decision and its evidence;
 * a short one goes from problem to approach to result.
 */
export function ChallengeCard({ challenge, number }: ChallengeCardProps) {
  const steps = challenge.decision
    ? [
        { label: 'Problem', text: challenge.problem },
        { label: 'Decision', text: challenge.decision },
        { label: 'Implementation', text: challenge.implementation },
        { label: 'Evidence', text: challenge.evidence },
      ]
    : [
        { label: 'Problem', text: challenge.problem },
        { label: 'Approach', text: challenge.implementation },
        { label: 'Result', text: challenge.evidence },
      ];

  return (
    <article className="rounded-2xl border border-line bg-paper-card p-5 sm:p-7">
      <h3 className="flex items-baseline gap-3 text-xl font-bold leading-snug tracking-tight">
        <span className="font-mono text-xs font-medium text-accent">{number}</span>
        {challenge.title}
      </h3>
      <dl className="mt-5 space-y-4">
        {steps.map((step, index) => (
          <div key={step.label} className="grid gap-1 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4">
            <dt className={`label pt-1 ${index === steps.length - 1 ? 'text-accent' : 'text-ink'}`}>{step.label}</dt>
            <dd className="leading-relaxed text-ink-soft">{step.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
