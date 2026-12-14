interface BulletListProps {
  items: string[];
  className?: string;
}

export function BulletList({ items, className = '' }: BulletListProps) {
  return (
    <ul className={`space-y-3 leading-relaxed text-ink-soft ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
