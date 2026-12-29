import type { ReactNode } from 'react';
import { Ground, type GroundTone } from '@/components/mosh/ground';
import { cn } from '@/lib/utils';
import { CodeBlock } from '../../_docs/CodeBlock';
import { highlightTsx } from '../../_docs/highlight';
export function DemoFrame({
  children,
  ground,
  className,
  caption,
}: {
  children: ReactNode;
  ground?: GroundTone;
  className?: string;
  caption?: ReactNode;
}) {
  const body = ground ? (
    <Ground tone={ground} className={cn('relative overflow-hidden rounded-[26px] p-5 sm:p-8', className)}>
      {children}
    </Ground>
  ) : (
    <div
      className={cn(
        'relative overflow-hidden rounded-[26px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line sm:p-8',
        className,
      )}
    >
      {children}
    </div>
  );
  if (!caption) return body;
  return (
    <figure>
      {body}
      <figcaption className="mt-3 max-w-[64ch] text-[13.5px] leading-relaxed text-mosh-faint">
        {caption}
      </figcaption>
    </figure>
  );
}
export function TableFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn('mosh-scroll overflow-x-auto rounded-[22px] ring-1 ring-inset ring-mosh-line', className)}
      data-lenis-prevent
    >
      {children}
    </div>
  );
}
export function Th({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <th
      scope="col"
      className={cn(
        'px-4 py-3 text-left text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-mosh-faint',
        className,
      )}
    >
      {children}
    </th>
  );
}
export function CodeSample({ code, caption, className }: { code: string; caption?: string; className?: string }) {
  return <CodeBlock code={code} html={highlightTsx(code)} caption={caption} className={className} />;
}
export function SubHead({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn('text-[17px] font-extrabold leading-tight text-white', className)}>{children}</h3>;
}
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('max-w-[64ch] text-[15.5px] leading-relaxed text-mosh-muted', className)}>{children}</p>;
}
