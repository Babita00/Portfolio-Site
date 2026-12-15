import {
  BarChart3,
  CalendarCheck,
  FileText,
  Globe,
  Inbox,
  Layers,
  Link2,
  Maximize2,
  Route,
  Search,
  Settings,
  ShieldCheck,
  Table,
  Timer,
  User,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import type { Capability, CapabilityIcon, Preview } from '../../types/project';
import { Lightbox } from '../ui/Lightbox';

const icons: Record<CapabilityIcon, LucideIcon> = {
  inbox: Inbox,
  shield: ShieldCheck,
  route: Route,
  chart: BarChart3,
  user: User,
  video: Video,
  report: FileText,
  link: Link2,
  timer: Timer,
  settings: Settings,
  layers: Layers,
  search: Search,
  globe: Globe,
  calendar: CalendarCheck,
  table: Table,
};

interface CapabilityCardProps {
  capability: Capability;
  number: string;
  /** The screenshot named by the capability, or null when it has none. */
  preview: Preview | null;
}

/** One thing users can do with the product: a line of text, a few facts, and a real screenshot when there is one. */
export function CapabilityCard({ capability, number, preview }: CapabilityCardProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const Icon = icons[capability.icon];

  return (
    <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-card p-5 transition-colors duration-300 hover:border-accent/50 sm:p-6">
      <div className="flex items-center justify-between">
        <Icon size={20} className="text-accent" aria-hidden="true" />
        <span className="font-mono text-xs text-ink-muted">{number}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{capability.title}</h3>
      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">{capability.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key facts">
        {capability.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-soft">
            {tag}
          </li>
        ))}
      </ul>

      {preview && (
        <>
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="group relative mt-5 block overflow-hidden rounded-lg border border-line bg-white"
          >
            <img
              src={preview.src}
              alt={preview.alt}
              width={preview.width}
              height={preview.height}
              loading="lazy"
              decoding="async"
              className="aspect-[16/6] w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-2 right-2 rounded-full bg-paper/85 p-1.5 text-ink">
              <Maximize2 size={14} aria-hidden="true" />
            </span>
            <span className="sr-only">View screenshot full size</span>
          </button>
          <Lightbox isOpen={isLightboxOpen} onClose={() => setIsLightboxOpen(false)} previews={[preview]} initialIndex={0} />
        </>
      )}
    </div>
  );
}
