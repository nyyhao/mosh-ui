'use client';
import { useMemo, useState, type ReactNode } from 'react';
import type { Ground } from '@/components/mosh/lib/tokens';
import { cn } from '@/lib/utils';
import { CodeBlock } from './CodeBlock';
import { highlightTsx } from './highlight';
import { GroundSwitch, usePreviewGround } from './PreviewGround';
export type PlaygroundControl =
  | {
      type: 'select';
      name: string;
      label: string;
      options: readonly string[];
      default: string;
    }
  | {
      type: 'boolean';
      name: string;
      label: string;
      default: boolean;
    }
  | {
      type: 'text';
      name: string;
      label: string;
      default: string;
      maxLength?: number;
    };
export type PlaygroundValues = Record<string, string | boolean>;
export function jsxProp(name: string, value: string | boolean, componentDefault?: string | boolean) {
  if (value === componentDefault) return '';
  if (value === true) return ` ${name}`;
  if (value === false) return '';
  return ` ${name}="${value}"`;
}
export function Playground({
  controls,
  render,
  code,
  minHeight = 240,
}: {
  controls: PlaygroundControl[];
  render: (values: PlaygroundValues) => ReactNode;
  code: (values: PlaygroundValues) => string;
  minHeight?: number;
}) {
  const [values, setValues] = useState<PlaygroundValues>(() =>
    Object.fromEntries(controls.map((control) => [control.name, control.default])),
  );
  const { ground: globalGround, version } = usePreviewGround();
  const [localPick, setLocalPick] = useState<{
    ground: Ground;
    version: number;
  } | null>(null);
  const ground = localPick && localPick.version === version ? localPick.ground : (globalGround ?? 'ink');
  const source = useMemo(() => code(values), [code, values]);
  const html = useMemo(() => highlightTsx(source), [source]);
  const set = (name: string, value: string | boolean) => setValues((prev) => ({ ...prev, [name]: value }));
  return (
    <div className="overflow-hidden rounded-[26px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      <div className="flex min-w-0 flex-col border-b border-mosh-line">
        <div className="flex h-12 items-center justify-between gap-2 border-b border-mosh-line pl-5 pr-2">
          <span className="mosh-kicker text-[10px] text-mosh-faint">Live</span>
          <GroundSwitch
            value={ground}
            onChange={(next) => setLocalPick({ ground: next, version })}
            size="sm"
            label="Playground ground"
          />
        </div>
        <div
          data-ground={ground}
          className="mosh-ground flex flex-1 items-center justify-center p-6 transition-colors duration-220 sm:p-10"
          style={{ minHeight }}
        >
          {render(values)}
        </div>
      </div>

      <form
        className="grid gap-x-6 gap-y-5 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Props"
      >
        {controls.map((control) => (
          <fieldset key={control.name} className="min-w-0">
            <legend className="mb-2 flex w-full items-baseline justify-between gap-2">
              <span className="text-[12.5px] font-extrabold text-mosh-fg">{control.label}</span>
              <code className="!bg-transparent !p-0 font-mono text-[11px] !text-mosh-faint">{control.name}</code>
            </legend>
            {control.type === 'select' ? (
              <div role="radiogroup" aria-label={control.label} className="flex flex-wrap gap-1.5">
                {control.options.map((option) => {
                  const on = values[control.name] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => set(control.name, option)}
                      className={cn(
                        'mosh-focus mosh-press h-8 rounded-full px-3 text-[12px] font-bold',
                        on
                          ? 'bg-mosh-invert text-mosh-invert-fg'
                          : 'bg-mosh-fg/8 text-mosh-muted hover:bg-mosh-fg/14 hover:text-mosh-fg',
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            ) : control.type === 'boolean' ? (
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(values[control.name])}
                aria-label={control.label}
                onClick={() => set(control.name, !values[control.name])}
                className={cn(
                  'mosh-focus relative h-7 w-12 rounded-full transition-colors duration-160',
                  values[control.name] ? 'bg-mosh-primary' : 'bg-mosh-track',
                )}
              >
                <span
                  className={cn(
                    'absolute left-1 top-1 size-5 rounded-full bg-white shadow-[0_2px_6px_rgb(0_0_0/0.35)] transition-[translate] duration-220 ease-mosh-pop',
                    values[control.name] && 'translate-x-5',
                  )}
                />
              </button>
            ) : (
              <input
                type="text"
                value={String(values[control.name])}
                maxLength={control.maxLength ?? 40}
                onChange={(event) => set(control.name, event.target.value)}
                aria-label={control.label}
                className="h-10 w-full rounded-[12px] bg-mosh-field px-3 text-[14px] font-semibold text-mosh-fg ring-1 ring-inset ring-mosh-field-line placeholder:text-mosh-faint focus:outline-none focus:ring-2 focus:ring-mosh-focus"
              />
            )}
          </fieldset>
        ))}
      </form>
      <div className="border-t border-mosh-line p-2">
        <CodeBlock code={source} html={html} caption="jsx" className="rounded-[20px] ring-0" />
      </div>
    </div>
  );
}
