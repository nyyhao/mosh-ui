'use client';
import { useId, useState, type ReactNode } from 'react';
import { Monitor, Smartphone } from '@/components/mosh/icons';
import type { Ground } from '@/components/mosh/lib/tokens';
import { cn } from '@/lib/utils';
import { CodeBlock, CopyCodeButton } from './CodeBlock';
import { GroundSwitch, usePreviewGround } from './PreviewGround';
export function PatternFrame({
  ground: patternGround,
  minHeight = 560,
  code,
  html,
  children,
}: {
  ground?: Ground;
  minHeight?: number;
  code: string;
  html: string;
  children: ReactNode;
}) {
  const { ground: globalGround, version } = usePreviewGround();
  const [localPick, setLocalPick] = useState<{
    ground: Ground;
    version: number;
  } | null>(null);
  const ground =
    localPick && localPick.version === version ? localPick.ground : (globalGround ?? patternGround ?? 'ink');
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [width, setWidth] = useState<'full' | 'phone'>('full');
  const id = useId();
  return (
    <div className="overflow-hidden rounded-[28px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-mosh-line px-1.5 py-1.5">
        <div role="tablist" aria-label="Pattern view" className="flex items-center gap-0.5">
          {(['preview', 'code'] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              id={`${id}-${value}`}
              aria-selected={tab === value}
              aria-controls={`${id}-${value}-panel`}
              onClick={() => setTab(value)}
              className={cn(
                'mosh-focus mosh-press h-8 rounded-full px-3.5 text-[11px] font-extrabold uppercase tracking-[0.08em]',
                tab === value
                  ? 'bg-mosh-invert text-mosh-invert-fg'
                  : 'text-mosh-muted hover:bg-mosh-fg/8 hover:text-mosh-fg',
              )}
            >
              {value === 'preview' ? 'Preview' : 'Code'}
            </button>
          ))}
        </div>
        {tab === 'preview' ? (
          <div className="flex items-center gap-2 pr-1">
            <div
              role="radiogroup"
              aria-label="Canvas width"
              className="flex items-center gap-0.5 rounded-full bg-mosh-fg/6 p-0.5"
            >
              {(
                [
                  { value: 'full', label: 'Full width', Icon: Monitor },
                  { value: 'phone', label: 'Phone, 390px', Icon: Smartphone },
                ] as const
              ).map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={width === value}
                  aria-label={label}
                  title={label}
                  onClick={() => setWidth(value)}
                  className={cn(
                    'mosh-focus mosh-press grid size-7 place-items-center rounded-full',
                    width === value ? 'bg-mosh-invert text-mosh-invert-fg' : 'text-mosh-muted hover:text-mosh-fg',
                  )}
                >
                  <Icon className="size-3.5" />
                </button>
              ))}
            </div>
            <GroundSwitch
              value={ground}
              onChange={(next) => setLocalPick({ ground: next, version })}
              size="sm"
              label="Pattern ground"
            />
          </div>
        ) : (
          <CopyCodeButton code={code} className="mr-1" />
        )}
      </div>

      {tab === 'preview' ? (
        <div
          id={`${id}-preview-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-preview`}
          className={cn(
            'flex justify-center transition-colors duration-220',
            width === 'phone' &&
              'bg-[repeating-linear-gradient(-45deg,transparent_0_10px,rgb(255_245_250/0.03)_10px_20px)] px-3 py-8',
          )}
        >
          <div
            data-ground={ground}
            className={cn(
              'mosh-ground @container relative w-full overflow-hidden',
              width === 'phone' && 'max-w-[390px] rounded-[34px] shadow-mosh-sheet ring-1 ring-mosh-line-strong',
            )}
            style={{ minHeight }}
          >
            {children}
          </div>
        </div>
      ) : (
        <div id={`${id}-code-panel`} role="tabpanel" aria-labelledby={`${id}-code`} className="p-2">
          <CodeBlock code={code} html={html} header={false} collapsible className="rounded-[20px] ring-0" />
        </div>
      )}
    </div>
  );
}
