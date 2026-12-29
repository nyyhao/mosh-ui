'use client';
import { useState } from 'react';
import { LayoutGrid, Rows3, Square } from '@/components/mosh/icons';
import { Field } from '@/components/mosh/field';
import { Segmented } from '@/components/mosh/segmented';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
const RATIOS = [
  { value: '9:16', label: '9:16' },
  { value: '4:5', label: '4:5' },
  { value: '1:1', label: '1:1' },
  { value: '16:9', label: '16:9' },
] as const;
export function SegmentedPill() {
  const [ratio, setRatio] = useState<string>('4:5');
  return (
    <div className="mx-auto w-full max-w-[380px]">
      <Field label="Aspect ratio">
        <Segmented options={RATIOS} value={ratio} onValueChange={setRatio} />
      </Field>
    </div>
  );
}
export function SegmentedBlock() {
  return (
    <div className="mx-auto w-full max-w-[380px]">
      <Field label="Resolution" hint="GPT 2.5 Flare, price per photo.">
        <Segmented
          variant="block"
          defaultValue="1K"
          options={[
            { value: '1K', label: '1K', sub: '15 cr' },
            { value: '2K', label: '2K', sub: '25 cr' },
            { value: '4K', label: '4K', sub: '25 cr' },
          ]}
        />
      </Field>
    </div>
  );
}
export function SegmentedIcons() {
  return (
    <Segmented
      aria-label="Gallery layout"
      size="sm"
      defaultValue="grid"
      className="w-[168px]"
      options={[
        { value: 'grid', label: '', icon: <LayoutGrid />, 'aria-label': 'Grid' },
        { value: 'feed', label: '', icon: <Rows3 />, 'aria-label': 'Feed' },
        { value: 'single', label: '', icon: <Square />, 'aria-label': 'One at a time' },
      ]}
    />
  );
}
export function SegmentedBilling() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  return (
    <div className="mx-auto flex w-full max-w-[340px] flex-col items-center gap-4 text-center">
      <Segmented
        aria-label="Billing period"
        value={billing}
        onValueChange={setBilling}
        options={[
          { value: 'monthly', label: 'Monthly' },
          { value: 'yearly', label: 'Yearly · save 20%' },
        ]}
      />
      <p className="mosh-display text-[44px] text-mosh-fg">
        {billing === 'monthly' ? '$49' : '$41'}
        <span className="ml-2 align-middle font-mosh-body text-[14px] font-semibold normal-case tracking-normal text-mosh-muted">
          Atelier, a month
        </span>
      </p>
    </div>
  );
}
const SEGMENTED_CONTROLS: PlaygroundControl[] = [
  { type: 'select', name: 'variant', label: 'Variant', options: ['pill', 'block'], default: 'pill' },
  { type: 'select', name: 'size', label: 'Size', options: ['sm', 'md', 'lg'], default: 'md' },
  { type: 'select', name: 'count', label: 'Options', options: ['2', '3', '4'], default: '3' },
  { type: 'boolean', name: 'disabled', label: 'Disabled', default: false },
];
const PLAYGROUND_OPTIONS = [
  { value: '3', label: '3 photos', sub: '45 cr' },
  { value: '6', label: '6 photos', sub: '90 cr' },
  { value: '9', label: '9 photos', sub: '135 cr' },
  { value: '12', label: '12 photos', sub: '180 cr' },
];
function renderSegmented(values: PlaygroundValues) {
  const options = PLAYGROUND_OPTIONS.slice(0, Number(values.count));
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <Segmented
        key={`${values.count}-${values.variant}`}
        aria-label="Photos per run"
        variant={values.variant as 'pill'}
        size={values.size as 'md'}
        disabled={Boolean(values.disabled)}
        options={options}
        defaultValue={options[1]?.value}
      />
    </div>
  );
}
function segmentedCode(values: PlaygroundValues) {
  const options = PLAYGROUND_OPTIONS.slice(0, Number(values.count))
    .map(
      (option) =>
        `    { value: '${option.value}', label: '${option.label}'${values.variant === 'block' ? `, sub: '${option.sub}'` : ''} },`,
    )
    .join('\n');
  const props = [
    jsxProp('variant', values.variant, 'pill'),
    jsxProp('size', values.size, 'md'),
    jsxProp('disabled', values.disabled),
  ].join('');
  return `import { Segmented } from '@/components/mosh/segmented';\n\n<Segmented\n  aria-label="Photos per run"${props ? `\n ${props}` : ''}\n  defaultValue="6"\n  options={[\n${options}\n  ]}\n/>`;
}
export function SegmentedPlayground() {
  return (
    <Playground controls={SEGMENTED_CONTROLS} render={renderSegmented} code={segmentedCode} minHeight={200} />
  );
}
