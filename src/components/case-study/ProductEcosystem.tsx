import { ArrowRight, Link2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import type { Project } from '../../types/project';
import { getProject } from '../../utils/projects';

interface ProductEcosystemProps {
  project: Project;
}

/** Two independent products and the integration between them. The other product's card opens its case study. */
export function ProductEcosystem({ project }: ProductEcosystemProps) {
  const { related } = project;
  const other = related ? getProject(related.slug) : undefined;
  if (!related || !other) return null;

  // Same order on both case studies, so the pair reads the same way wherever it is seen.
  const [first, second] = [project, other].sort((a, b) => projects.indexOf(a) - projects.indexOf(b));

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-ink-soft">{related.note}</p>
      <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <ProductCard product={first} number="01" isCurrent={first === project} />
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-accent/40 bg-accent-soft/30 px-5 py-4 text-center">
          <Link2 size={18} className="text-accent" aria-hidden="true" />
          <p className="label text-accent">Integration</p>
          <ul className="space-y-1 text-sm text-ink-soft">
            {related.integration.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <ProductCard product={second} number="02" isCurrent={second === project} />
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Project;
  number: string;
  isCurrent: boolean;
}

function ProductCard({ product, number, isCurrent }: ProductCardProps) {
  const content = (
    <>
      <p className="label">
        <span className="text-accent">Product {number}</span>
        {isCurrent && <span className="ml-2">This case study</span>}
      </p>
      <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight">{product.title}</h3>
      {product.ecosystem && (
        <>
          <p className="mt-2 text-sm leading-snug text-ink-soft">{product.ecosystem.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {product.ecosystem.areas.map((area) => (
              <li key={area} className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft">
                {area}
              </li>
            ))}
          </ul>
        </>
      )}
      {!isCurrent && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
          Read the case study
          <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      )}
    </>
  );
  const className = 'block h-full rounded-2xl border bg-paper-card p-5 sm:p-6';

  return isCurrent ? (
    <div className={`${className} border-accent/40`}>{content}</div>
  ) : (
    <Link to={`/work/${product.slug}`} className={`group ${className} border-line transition-colors duration-300 hover:border-accent/50`}>
      {content}
    </Link>
  );
}
