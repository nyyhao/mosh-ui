'use client';
import { ArrowRight } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Checker } from '@/components/mosh/checker';
import { Ground } from '@/components/mosh/ground';
import { Sticker } from '@/components/mosh/sticker';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function CheckerBand() {
  return (
    <div className="overflow-hidden rounded-[24px] ring-1 ring-mosh-line">
      <Ground tone="ink" className="px-6 py-8 sm:px-10">
        <p className="mosh-display text-[30px]">Before you ask</p>
      </Ground>
      <Checker size={14} rows={2} />
      <Ground tone="pink" className="px-6 py-8 sm:px-10">
        <p className="mosh-display text-[30px]">Start creating</p>
      </Ground>
    </div>
  );
}
export function CheckerTilted() {
  return (
    <Ground tone="paper" className="relative w-full max-w-[520px] overflow-hidden rounded-[30px] px-7 pb-24 pt-9">
      <Sticker className="absolute right-6 top-6" rotate={6}>
        4K video
      </Sticker>
      <h3 className="mosh-display max-w-[11ch] text-[40px]">Cheaper than one photoshoot</h3>
      <p className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-mosh-muted">
        Plans from $29 a month. Commercial use on every plan.
      </p>
      <Button className="relative z-10 mt-6">
        See pricing
        <ArrowRight data-icon="trailing" />
      </Button>
      <Checker size={12} rows={3} tilt={-4} className="absolute inset-x-0 bottom-6" />
    </Ground>
  );
}
export function CheckerColors() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <div className="flex flex-col gap-2">
        <Checker size={12} rows={3} className="rounded-[10px]" />
        <span className="font-mono text-[12px] text-mosh-faint">colors=&quot;brand&quot;</span>
      </div>
      <div className="flex flex-col gap-2">
        <Ground tone="pink" className="rounded-[12px] p-2">
          <Checker colors="ground" size={12} rows={3} className="rounded-[6px]" />
        </Ground>
        <span className="font-mono text-[12px] text-mosh-faint">colors=&quot;ground&quot; on pink</span>
      </div>
      <div className="flex flex-col gap-2">
        <Checker colors={['#ffffff', '#ffd3e8']} size={12} rows={3} className="rounded-[10px]" />
        <span className="font-mono text-[12px] text-mosh-faint">white and blush</span>
      </div>
    </div>
  );
}
export function CheckerSliding() {
  return (
    <div className="flex w-full flex-col gap-3 overflow-hidden rounded-[20px]">
      <Checker size={16} rows={2} animate />
      <Checker size={16} rows={2} animate reverse colors={['#ff2d9b', '#ffffff']} />
    </div>
  );
}
const CHECKER_CONTROLS: PlaygroundControl[] = [
  { type: 'select', name: 'colors', label: 'Colors', options: ['brand', 'ground'], default: 'brand' },
  { type: 'select', name: 'size', label: 'Square', options: ['8', '12', '16', '20'], default: '16' },
  { type: 'select', name: 'rows', label: 'Rows', options: ['1', '2', '3', '4'], default: '2' },
  { type: 'select', name: 'tilt', label: 'Tilt', options: ['0', '-4', '3'], default: '0' },
  { type: 'boolean', name: 'animate', label: 'Slide', default: false },
];
function renderChecker(values: PlaygroundValues) {
  return (
    <div className="w-full overflow-hidden py-6">
      <Checker
        colors={values.colors as 'brand' | 'ground'}
        size={Number(values.size)}
        rows={Number(values.rows)}
        tilt={Number(values.tilt)}
        animate={Boolean(values.animate)}
      />
    </div>
  );
}
function checkerCode(values: PlaygroundValues) {
  const props = [
    jsxProp('colors', values.colors, 'brand'),
    values.size === '16' ? '' : ` size={${values.size}}`,
    values.rows === '2' ? '' : ` rows={${values.rows}}`,
    values.tilt === '0' ? '' : ` tilt={${values.tilt}}`,
    jsxProp('animate', values.animate),
  ].join('');
  return `import { Checker } from '@/components/mosh/checker';\n\n<Checker${props} />`;
}
export function CheckerPlayground() {
  return <Playground controls={CHECKER_CONTROLS} render={renderChecker} code={checkerCode} minHeight={200} />;
}
