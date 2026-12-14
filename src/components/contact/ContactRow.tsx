import { ArrowUpRight, Download, type LucideIcon } from 'lucide-react';

interface ContactRowProps {
  label: string;
  /** The short text on the right, such as a handle or a file type. */
  detail: string;
  href: string;
  icon: LucideIcon;
  /** Set for a file to download; left as `null` the link opens in a new tab instead. */
  downloadName: string | null;
}

/** One row of the links beside the email address. On hover it lights up, its icon nudges forward and its arrow slides. */
export function ContactRow({ label, detail, href, icon: Icon, downloadName }: ContactRowProps) {
  const isDownload = downloadName !== null;
  const linkProps = isDownload ? { download: downloadName } : { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <a
      href={href}
      {...linkProps}
      className="group/row relative flex items-center justify-between gap-4 px-2 py-5 transition-[background-color,padding] duration-300 hover:bg-accent-soft/40 hover:px-4 sm:py-6"
    >
      <span className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover/row:scale-y-100" aria-hidden="true" />
      <span className="flex items-center gap-3.5">
        <Icon
          size={20}
          className="text-ink-muted transition duration-300 group-hover/row:-rotate-6 group-hover/row:scale-110 group-hover/row:text-accent"
          aria-hidden="true"
        />
        <span className="text-lg font-bold tracking-tight">{label}</span>
      </span>
      <span className="flex items-center gap-2.5 font-mono text-xs text-ink-muted transition-colors duration-300 group-hover/row:text-ink">
        {detail}
        {isDownload ? (
          <Download size={15} className="transition-transform duration-300 group-hover/row:translate-y-0.5" aria-hidden="true" />
        ) : (
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </span>
      <span className="sr-only">{isDownload ? '(download)' : '(opens in a new tab)'}</span>
    </a>
  );
}
