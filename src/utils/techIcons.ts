import { Braces } from 'lucide-react';
import { techIcons } from '../data/techIcons';
import type { TechIcon } from '../types/tech';

const fallbackIcon: TechIcon = { kind: 'generic', icon: Braces };

export function getTechIcon(name: string): TechIcon {
  return techIcons[name] ?? fallbackIcon;
}

/**
 * The fill for a brand logo: its own colour, or the text colour when the brand colour is so dark
 * (Next.js, Express, GitHub) that it would vanish against the dark page.
 */
export function logoFill(hex: string): string {
  const [red, green, blue] = [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const brightness = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
  return brightness < 0.28 ? 'currentColor' : `#${hex}`;
}

/** A technology's brand colour for lighting, or `null` when it has none or it is too dark to show on the page. */
export function brandColor(name: string): string | null {
  const techIcon = getTechIcon(name);
  if (techIcon.kind !== 'brand') return null;
  const fill = logoFill(techIcon.icon.hex);
  return fill === 'currentColor' ? null : fill;
}
