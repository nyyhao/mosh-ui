import type { ReactNode } from 'react';
import { Check, X } from '@/components/mosh/icons';
import { Ground, type GroundTone } from '@/components/mosh/ground';
import { cn } from '@/lib/utils';
type Side = {
  demo: ReactNode;
  text: ReactNode;
  ground?: GroundTone;
  align?: 'center' | 'start';
};
function DoDontCard({ kind, side }: { kind: 'do' | 'dont'; side: Side }) {
  const isDo = kind === 'do';
  return (
    <figure className="relative flex flex-col overflow-hidden rounded-[24px] bg-mosh-raised after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-mosh-raised-line">
      <Ground
        tone={side.ground ?? 'ink'}
        className={cn(
          'relative flex min-h-[196px] p-6',
          side.align === 'start' ? 'items-start justify-start' : 'items-center justify-center text-center',
        )}
      >
        {side.demo}
      </Ground>
      <figcaption className="flex flex-1 items-start gap-3 border-t border-mosh-line p-5">
        <span
          className={cn(
            'mt-px inline-flex h-6 shrink-0 items-center gap-1 rounded-full px-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.08em]',
            isDo ? 'bg-mosh-pink text-mosh-ink' : 'bg-mosh-red-deep text-white',
          )}
        >
          {isDo ? <Check className="size-3" /> : <X className="size-3" />}
          {isDo ? 'Do' : 'Don’t'}
        </span>
        <span className="text-[14px] leading-relaxed text-mosh-muted">{side.text}</span>
      </figcaption>
    </figure>
  );
}
export function DoDont({ doSide, dontSide }: { doSide: Side; dontSide: Side }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DoDontCard kind="do" side={doSide} />
      <DoDontCard kind="dont" side={dontSide} />
    </div>
  );
}
export function Checklist({ items, columns = 2 }: { items: ReactNode[]; columns?: 1 | 2 }) {
  return (
    <ul className={cn('grid gap-x-8 gap-y-3.5', columns === 2 && 'md:grid-cols-2')}>
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-relaxed text-mosh-muted">
          <span
            aria-hidden
            className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full bg-mosh-pink text-mosh-ink"
          >
            <Check className="size-3" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
export function RuleList({
  rules,
}: {
  rules: {
    title: string;
    body: ReactNode;
  }[];
}) {
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {rules.map((rule, index) => (
        <li
          key={rule.title}
          className="flex gap-4 rounded-[22px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line"
        >
          <span className="mosh-display w-7 shrink-0 text-[26px] leading-[0.85] text-mosh-pink tabular-nums">
            {index + 1}
          </span>
          <span className="min-w-0">
            <span className="block text-[15.5px] font-extrabold leading-snug text-white">{rule.title}</span>
            <span className="mt-1.5 block text-[14px] leading-relaxed text-mosh-muted">{rule.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
