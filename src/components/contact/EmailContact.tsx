import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';

type CopyState = 'idle' | 'copied' | 'failed';

const mailSubject = 'Hello from your portfolio';

/** The email address as the main way to get in touch: shown large, with a copy button and a button that opens the mail app. */
export function EmailContact({ email }: { email: string }) {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const isCopied = copyState === 'copied';

  useEffect(() => {
    if (copyState === 'idle') return;
    const timeout = window.setTimeout(() => setCopyState('idle'), 2400);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div>
      <p className="label">Email</p>
      <a
        href={`mailto:${email}`}
        className="mt-3 inline-block break-all bg-gradient-to-r from-accent to-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1.5 text-2xl font-extrabold tracking-tight text-ink transition-[background-size,color] duration-500 hover:bg-[length:100%_2px] hover:text-accent-hover sm:text-4xl"
      >
        {email}
      </a>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(mailSubject)}`}
          className="group/cta inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-accent-hover"
        >
          Write me an email
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className={`inline-flex items-center gap-2 rounded-md border px-5 py-3.5 text-sm font-semibold transition-colors duration-200 ${
            isCopied ? 'border-emerald-400/60 text-emerald-300' : 'border-line-strong text-ink hover:border-ink'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isCopied ? 'copied' : 'copy'}
              className="inline-flex items-center gap-2"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: 'spring', stiffness: 500, damping: 26 }}
            >
              {isCopied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {isCopied ? 'Copied' : 'Copy address'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <p role="status" aria-live="polite" className="mt-3 min-h-[1rem] text-xs text-ink-muted">
        {isCopied && <span className="sr-only">Email address copied to clipboard</span>}
        {copyState === 'failed' && 'Copy failed. Select the address instead.'}
      </p>
    </div>
  );
}
