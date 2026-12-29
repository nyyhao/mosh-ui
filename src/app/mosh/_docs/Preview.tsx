'use client';
import { useId, useState, type ReactNode } from 'react';
import type { Ground } from '@/components/mosh/lib/tokens';
import { cn } from '@/lib/utils';
import { CodeBlock, CopyCodeButton } from './CodeBlock';
import { GroundSwitch, usePreviewGround } from './PreviewGround';
type PreviewProps = {
  id: string;
  title: string;
  description?: string;
  ground?: Ground;
  layout?: 'center' | 'start' | 'stretch';
  minHeight?: number;
  code: string;
  html: string;
  children: ReactNode;
};
export function Preview({
  id,
  title,
  description,
  ground: exampleGround,
  layout = 'center',
  minHeight = 260,
  code,
  html,
  children,
}: PreviewProps) {
  const { ground: globalGround, version } = usePreviewGround();
  const [localPick, setLocalPick] = useState<{
    ground: Ground;
    version: number;
  } | null>(null);
  const ground =
    localPick && localPick.version === version ? localPick.ground : (globalGround ?? exampleGround ?? 'ink');
  const setGround = (next: Ground) => setLocalPick({ ground: next, version });
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const tabsId = useId();
  return (
    <section aria-labelledby={`${id}-title`} className="mt-12 first:mt-0">
      <div className="mb-4 max-w-[64ch]">
        <h3 id={`${id}-title`} className="text-[17px] font-extrabold leading-tight text-mosh-fg">
          <a
            href={`#${id}`}
            id={id}
            className="mosh-focus rounded-md hover:underline hover:decoration-mosh-pink hover:decoration-2 hover:underline-offset-4"
          >
            {title}
          </a>
        </h3>
        {description ? (
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-mosh-muted">{description}</p>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-[26px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
        <div className="flex h-12 items-center justify-between gap-2 border-b border-mosh-line pl-1.5 pr-2">
          <div role="tablist" aria-label={`${title} view`} className="flex items-center gap-0.5 rounded-full p-1">
            {(['preview', 'code'] as const).map((value) => {
              const active = tab === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  id={`${tabsId}-${value}`}
                  aria-selected={active}
                  aria-controls={`${tabsId}-${value}-panel`}
                  onClick={() => setTab(value)}
                  className={cn(
                    'mosh-focus mosh-press h-8 rounded-full px-3.5 text-[11px] font-extrabold uppercase tracking-[0.08em]',
                    active
                      ? 'bg-mosh-invert text-mosh-invert-fg'
                      : 'text-mosh-muted hover:bg-mosh-fg/8 hover:text-mosh-fg',
                  )}
                >
                  {value === 'preview' ? 'Preview' : 'Code'}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5">
            {tab === 'preview' ? (
              <GroundSwitch value={ground} onChange={setGround} size="sm" label={`${title} ground`} />
            ) : (
              <CopyCodeButton code={code} />
            )}
          </div>
        </div>

        {tab === 'preview' ? (
          <div
            id={`${tabsId}-preview-panel`}
            role="tabpanel"
            aria-labelledby={`${tabsId}-preview`}
            data-ground={ground}
            className={cn(
              'mosh-ground relative flex w-full p-5 transition-colors duration-220 sm:p-10',
              layout === 'center' && 'items-center justify-center',
              layout === 'start' && 'items-start justify-start',
              layout === 'stretch' && 'flex-col items-stretch justify-center',
            )}
            style={{ minHeight }}
          >
            <div
              className={cn('w-full min-w-0', layout === 'center' && 'flex flex-wrap items-center justify-center')}
            >
              {children}
            </div>
          </div>
        ) : (
          <div id={`${tabsId}-code-panel`} role="tabpanel" aria-labelledby={`${tabsId}-code`} className="p-2">
            <CodeBlock code={code} html={html} collapsible header={false} className="rounded-[20px] ring-0" />
          </div>
        )}
      </div>
    </section>
  );
}
