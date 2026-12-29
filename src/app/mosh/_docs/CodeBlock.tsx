'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from '@/components/mosh/icons';
import { cn } from '@/lib/utils';
export function CopyCodeButton({
  code,
  className,
  label = 'Copy code',
}: {
  code: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : label}
      className={cn(
        'mosh-focus mosh-press inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-extrabold uppercase tracking-[0.07em]',
        copied ? 'bg-mosh-pink text-mosh-ink' : 'bg-white/8 text-white/70 hover:bg-white/14 hover:text-white',
        className,
      )}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}
export function CodeBlock({
  code,
  html,
  caption,
  collapsible = false,
  header = true,
  className,
}: {
  code: string;
  html: string;
  caption?: string;
  header?: boolean;
  collapsible?: boolean;
  className?: string;
}) {
  const lines = code.split('\n').length;
  const foldable = collapsible && lines > 22;
  const [open, setOpen] = useState(!foldable);
  return (
    <div
      data-ground="ink"
      className={cn(
        'relative overflow-hidden rounded-[22px] bg-[#101010] ring-1 ring-inset ring-white/8',
        className,
      )}
    >
      {header ? (
        <div className="flex h-11 items-center justify-between gap-3 border-b border-white/8 pl-4 pr-1.5">
          <span className="truncate text-[11px] font-extrabold uppercase tracking-[0.12em] text-white/60">
            {caption ?? 'tsx'}
          </span>
          <CopyCodeButton code={code} />
        </div>
      ) : null}
      <div className={cn('relative', !open && 'max-h-[400px] overflow-hidden')}>
        <pre
          tabIndex={0}
          aria-label={caption ? `${caption} code` : 'Code'}
          className="mosh-scroll mosh-focus-inset overflow-x-auto rounded-[inherit] px-4 py-4 sm:px-5"
          data-lenis-prevent
        >
          <code className="mosh-code block min-w-max" dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
        {!open ? (
          <div className="absolute inset-x-0 bottom-0 flex h-28 items-end justify-center bg-gradient-to-t from-[#101010] via-[#101010]/85 to-transparent pb-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mosh-focus mosh-press h-9 rounded-full bg-white px-4 text-[11px] font-extrabold uppercase tracking-[0.07em] text-mosh-ink hover:bg-mosh-blush"
            >
              Show all {lines} lines
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
