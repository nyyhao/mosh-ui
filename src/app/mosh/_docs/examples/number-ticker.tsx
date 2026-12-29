'use client';
import { useState } from 'react';
import { Camera, Plus } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { NumberTicker } from '@/components/mosh/number-ticker';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function TickerCredits() {
  const [credits, setCredits] = useState(1240);
  return (
    <div className="w-full max-w-[400px] rounded-[26px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line">
      <p className="mosh-kicker text-[10.5px] text-mosh-faint">Credits</p>
      <p className="mt-2 text-[56px] leading-none text-mosh-fg">
        <NumberTicker value={credits} display />
      </p>
      <p className="mt-2 text-[13px] font-semibold text-mosh-muted">Failed renders give the credits back.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setCredits((value) => value + 500)}>
          <Plus />
          Buy 500 credits
        </Button>
        <Button
          size="sm"
          variant="soft"
          tag="90 cr"
          disabled={credits < 90}
          onClick={() => setCredits((value) => value - 90)}
        >
          <Camera />
          Generate
        </Button>
      </div>
    </div>
  );
}
const PRICES = [
  { plan: 'Studio', monthly: 29, yearly: 24 },
  { plan: 'Atelier', monthly: 49, yearly: 41 },
  { plan: 'Maison', monthly: 161, yearly: 129 },
];
export function TickerPrices() {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div role="group" aria-label="Billing period" className="inline-flex rounded-full bg-mosh-fg/8 p-1">
        {(['Monthly', 'Yearly'] as const).map((option) => {
          const on = (option === 'Yearly') === yearly;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => setYearly(option === 'Yearly')}
              className={`mosh-focus mosh-press h-10 rounded-full px-5 text-[13px] font-bold ${on ? 'bg-mosh-invert text-mosh-invert-fg' : 'text-mosh-muted hover:text-mosh-fg'}`}
            >
              {option}
            </button>
          );
        })}
      </div>
      <ul className="grid w-full gap-3 sm:grid-cols-3">
        {PRICES.map((price) => (
          <li
            key={price.plan}
            className="rounded-[22px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line"
          >
            <p className="mosh-display text-[22px] text-mosh-fg">{price.plan}</p>
            <p className="mt-3 flex items-end gap-1.5 text-mosh-fg">
              <span className="text-[48px] leading-none">
                <NumberTicker
                  value={yearly ? price.yearly : price.monthly}
                  format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                  display
                />
              </span>
              <span className="mb-1 text-[13px] font-semibold text-mosh-muted">/month</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
export function TickerCountUp() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <p className="text-[88px] leading-none text-mosh-accent-display">
        <NumberTicker key={round} value={151} display animateOnMount duration={1400} />
      </p>
      <p className="mosh-kicker text-mosh-fg">Viral looks, one tap each</p>
      <Button size="sm" variant="soft" onClick={() => setRound((value) => value + 1)}>
        Count again
      </Button>
    </div>
  );
}
const TICKER_CONTROLS: PlaygroundControl[] = [
  { type: 'select', name: 'value', label: 'Value', options: ['90', '1240', '1740', '15000'], default: '1240' },
  {
    type: 'select',
    name: 'format',
    label: 'Format',
    options: ['number', 'currency', 'compact'],
    default: 'number',
  },
  { type: 'select', name: 'duration', label: 'Duration', options: ['500', '900', '1400'], default: '900' },
  { type: 'boolean', name: 'display', label: 'Display type', default: true },
];
const TICKER_FORMATS: Record<string, Intl.NumberFormatOptions | undefined> = {
  number: undefined,
  currency: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 },
  compact: { notation: 'compact', maximumFractionDigits: 1 },
};
function renderTicker(values: PlaygroundValues) {
  return (
    <span className="text-[64px] leading-none text-mosh-fg">
      <NumberTicker
        value={Number(values.value)}
        format={TICKER_FORMATS[String(values.format)]}
        duration={Number(values.duration)}
        display={Boolean(values.display)}
      />
    </span>
  );
}
function tickerCode(values: PlaygroundValues) {
  const format =
    values.format === 'currency'
      ? " format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}"
      : values.format === 'compact'
        ? " format={{ notation: 'compact', maximumFractionDigits: 1 }}"
        : '';
  const props = [
    ` value={${values.value}}`,
    format,
    values.duration === '900' ? '' : ` duration={${values.duration}}`,
    jsxProp('display', values.display),
  ].join('');
  return `import { NumberTicker } from '@/components/mosh/number-ticker';\n\n<NumberTicker${props} />`;
}
export function NumberTickerPlayground() {
  return <Playground controls={TICKER_CONTROLS} render={renderTicker} code={tickerCode} minHeight={220} />;
}
