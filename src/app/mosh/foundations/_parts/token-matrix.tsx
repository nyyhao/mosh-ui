import { Fragment, type CSSProperties } from 'react';
import { Doodle } from '@/components/mosh/doodle';
import { GROUNDS, GROUND_LABEL, type Ground } from '@/components/mosh/lib/tokens';
import { TableFrame, Th } from './frame';
import { TokenValue } from './token-value';
type Sample =
  | {
      kind: 'text';
      font?: 'body' | 'display' | 'pen';
    }
  | {
      kind: 'pair';
      fg: string;
    }
  | {
      kind: 'fill';
      ring?: string;
    }
  | {
      kind: 'line';
    }
  | {
      kind: 'track';
    }
  | {
      kind: 'focus';
    }
  | {
      kind: 'hl';
    }
  | {
      kind: 'doodle';
    };
type Row = {
  token: string;
  label?: string;
  use: string;
  sample: Sample;
};
const GROUPS: {
  title: string;
  rows: Row[];
}[] = [
  {
    title: 'Paint and text',
    rows: [
      { token: 'fg', label: 'bg · fg', use: 'The ground and its main text', sample: { kind: 'text' } },
      { token: 'muted', use: 'Secondary text', sample: { kind: 'text' } },
      { token: 'faint', use: 'Meta text, placeholders', sample: { kind: 'text' } },
    ],
  },
  {
    title: 'Surfaces and lines',
    rows: [
      {
        token: 'raised',
        label: 'raised · raised-line',
        use: 'Cards and panels',
        sample: { kind: 'fill', ring: 'raised-line' },
      },
      { token: 'raised-2', use: 'Panels inside panels', sample: { kind: 'fill' } },
      { token: 'line', use: 'Hairlines and dividers', sample: { kind: 'line' } },
      { token: 'line-strong', use: 'Outlines that must show', sample: { kind: 'line' } },
    ],
  },
  {
    title: 'Fields',
    rows: [
      {
        token: 'field',
        label: 'field · field-line',
        use: 'Input fill and its ring',
        sample: { kind: 'fill', ring: 'field-line' },
      },
      { token: 'field-hover', use: 'Input under the pointer', sample: { kind: 'fill', ring: 'field-line' } },
      { token: 'field-line-focus', use: 'Input ring while typing', sample: { kind: 'line' } },
      { token: 'track', use: 'Switch, slider and progress tracks', sample: { kind: 'track' } },
    ],
  },
  {
    title: 'Actions',
    rows: [
      {
        token: 'primary',
        label: 'primary · primary-fg',
        use: 'The loudest action',
        sample: { kind: 'pair', fg: 'primary-fg' },
      },
      {
        token: 'primary-hover',
        label: 'primary-hover · -fg',
        use: 'Primary under the pointer',
        sample: { kind: 'pair', fg: 'primary-hover-fg' },
      },
      {
        token: 'secondary',
        label: 'secondary · secondary-fg',
        use: 'The filled second action',
        sample: { kind: 'pair', fg: 'secondary-fg' },
      },
      {
        token: 'secondary-hover',
        label: 'secondary-hover · -fg',
        use: 'Secondary under the pointer',
        sample: { kind: 'pair', fg: 'secondary-hover-fg' },
      },
      {
        token: 'invert',
        label: 'invert · invert-fg',
        use: 'Selected chips, pressed toggles',
        sample: { kind: 'pair', fg: 'invert-fg' },
      },
    ],
  },
  {
    title: 'Accent and pen',
    rows: [
      { token: 'accent-text', use: 'Small accent text that passes contrast', sample: { kind: 'text' } },
      { token: 'accent-display', use: 'Accent for display type only', sample: { kind: 'text', font: 'display' } },
      { token: 'accent-soft', use: 'Tinted accent background', sample: { kind: 'fill' } },
      { token: 'pen', use: 'Marker notes', sample: { kind: 'text', font: 'pen' } },
      { token: 'doodle', use: 'Drawn shapes', sample: { kind: 'doodle' } },
      { token: 'hl', use: 'Highlighter swipe', sample: { kind: 'hl' } },
      { token: 'focus', use: 'Focus ring', sample: { kind: 'focus' } },
      {
        token: 'selection',
        label: 'selection · selection-fg',
        use: 'Selected text',
        sample: { kind: 'pair', fg: 'selection-fg' },
      },
    ],
  },
  {
    title: 'Status',
    rows: [
      {
        token: 'danger',
        label: 'danger · danger-fg',
        use: 'Destructive buttons',
        sample: { kind: 'pair', fg: 'danger-fg' },
      },
      { token: 'danger-text', use: 'Error messages', sample: { kind: 'text' } },
      { token: 'danger-soft', use: 'Error backgrounds', sample: { kind: 'fill' } },
      { token: 'warn-text', use: 'Warnings', sample: { kind: 'text' } },
      { token: 'warn-soft', use: 'Warning backgrounds', sample: { kind: 'fill' } },
    ],
  },
];
const v = (token: string) => `var(--mosh-${token})`;
function SampleView({ token, sample }: { token: string; sample: Sample }) {
  const chip = 'grid size-8 shrink-0 place-items-center rounded-[10px] text-[11.5px] font-extrabold';
  switch (sample.kind) {
    case 'text':
      return (
        <span
          className={
            sample.font === 'display'
              ? 'mosh-display flex h-8 items-center text-[22px] leading-none'
              : sample.font === 'pen'
                ? 'mosh-pen flex h-8 items-center text-[20px]'
                : 'flex h-8 items-center text-[19px] font-extrabold leading-none'
          }
          style={{ color: v(token) }}
        >
          Aa
        </span>
      );
    case 'pair':
      return (
        <span className={chip} style={{ background: v(token), color: v(sample.fg) }}>
          Aa
        </span>
      );
    case 'fill':
      return (
        <span
          className={chip}
          style={{
            background: v(token),
            boxShadow: sample.ring ? `inset 0 0 0 1px ${v(sample.ring)}` : undefined,
          }}
        />
      );
    case 'line':
      return <span className={chip} style={{ boxShadow: `inset 0 0 0 2px ${v(token)}` }} />;
    case 'track':
      return (
        <span
          className="relative my-3 h-2 w-10 shrink-0 overflow-hidden rounded-full"
          style={{ background: v(token) }}
        >
          <span className="absolute inset-y-0 left-0 w-3/5 rounded-full" style={{ background: v('primary') }} />
        </span>
      );
    case 'focus':
      return (
        <span className="grid size-8 shrink-0 place-items-center">
          <span
            className="size-5 rounded-[7px]"
            style={
              { background: v('raised-2'), outline: `3px solid ${v(token)}`, outlineOffset: 2 } as CSSProperties
            }
          />
        </span>
      );
    case 'hl':
      return (
        <span className="flex h-8 items-center pl-1 text-[17px] font-extrabold leading-none">
          <span className="mosh-hl">Aa</span>
        </span>
      );
    case 'doodle':
      return (
        <span className="flex h-8 items-center" style={{ color: v(token) }}>
          <Doodle kind="star" stroke={2.5} className="size-6" />
        </span>
      );
  }
}
export function TokenMatrix() {
  return (
    <TableFrame>
      <table className="w-full min-w-[600px] table-fixed border-collapse text-left">
        <caption className="sr-only">Ground tokens on each ground</caption>
        <thead>
          <tr className="border-b border-mosh-line">
            <Th className="w-[34%]">Token</Th>
            {GROUNDS.map((ground) => (
              <Th key={ground}>{GROUND_LABEL[ground]}</Th>
            ))}
          </tr>
        </thead>
        <tbody>
          {GROUPS.map((group) => (
            <Fragment key={group.title}>
              <tr className="border-b border-mosh-line">
                <th
                  colSpan={5}
                  scope="colgroup"
                  className="bg-mosh-fg/4 px-4 py-2.5 text-left text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-mosh-accent-text"
                >
                  {group.title}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.token} className="border-b border-mosh-line last:border-0">
                  <th scope="row" className="px-4 py-3 text-left align-middle">
                    <code className="!whitespace-normal font-mono text-[12.5px] font-bold !text-white">
                      {row.label ?? row.token}
                    </code>
                    <span className="mt-1 block text-[12.5px] font-medium leading-snug text-mosh-faint">
                      {row.use}
                    </span>
                  </th>
                  {GROUNDS.map((ground: Ground) => (
                    <td key={ground} className="p-0 align-middle">
                      <div
                        data-ground={ground}
                        className="mosh-ground flex h-[84px] flex-col items-start justify-center gap-1.5 px-3"
                      >
                        <SampleView token={row.token} sample={row.sample} />
                        <TokenValue
                          name={`--mosh-${row.token}`}
                          className="block max-w-full truncate font-mono text-[10.5px] font-semibold text-mosh-faint"
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </TableFrame>
  );
}
