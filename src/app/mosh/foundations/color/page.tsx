import type { Metadata } from 'next';
import { Trash2 } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { GROUNDS, GROUND_LABEL } from '@/components/mosh/lib/tokens';
import { cn } from '@/lib/utils';
import { DocHeader, DocPage, DocSection, PrevNext } from '../../_docs/DocPage';
import {
  contrastRatio,
  formatRatio,
  hexToRgb,
  luminance,
  over,
  verdict,
  type ContrastVerdict,
} from '../_parts/contrast';
import { CodeSample, TableFrame, Th } from '../_parts/frame';
import { DoDont } from '../_parts/guidance';
export const metadata: Metadata = {
  title: 'Color',
  description: 'The Mosh UI brand palette, status colors, shadows and the contrast rules behind them.',
};
const TOC = [
  { id: 'palette', title: 'Brand palette' },
  { id: 'contrast', title: 'Contrast' },
  { id: 'status', title: 'Status colors' },
  { id: 'shadows', title: 'Shadows' },
  { id: 'rules', title: 'Do and don’t' },
];
type Swatch = {
  name: string;
  hex: string;
  token: string;
  use: string;
};
const CORE: Swatch[] = [
  {
    name: 'Ink',
    hex: '#0a0a0a',
    token: 'mosh-ink',
    use: 'The default ground. Text on pink and on light grounds.',
  },
  {
    name: 'Pink',
    hex: '#ff2d9b',
    token: 'mosh-pink',
    use: 'Primary actions on ink, the highlighter, doodles, the logo heart.',
  },
  { name: 'Paper', hex: '#fff5fa', token: 'mosh-paper', use: 'The warm light ground, and every menu and toast.' },
];
const SUPPORTING: Swatch[] = [
  { name: 'White', hex: '#ffffff', token: 'mosh-white', use: 'Secondary buttons on ink. Neutral light sections.' },
  { name: 'Pink hi', hex: '#ff5cb0', token: 'mosh-pink-hi', use: 'Pink under the pointer.' },
  { name: 'Pink deep', hex: '#d4127a', token: 'mosh-pink-deep', use: 'Small accent text on paper and white.' },
  { name: 'Blush', hex: '#ffd3e8', token: 'mosh-blush', use: 'Soft fills, menu highlights, stickers.' },
  { name: 'Paper 2', hex: '#ffe6f2', token: 'mosh-paper-2', use: 'Panels inside paper.' },
  { name: 'Ink 2', hex: '#131313', token: 'mosh-ink-2', use: 'Dark steps for layering on ink.' },
  { name: 'Ink 3', hex: '#1c1c1c', token: 'mosh-ink-3', use: 'Dark steps for layering on ink.' },
  { name: 'Ink 4', hex: '#262626', token: 'mosh-ink-4', use: 'Dark steps for layering on ink.' },
];
const STATUS: Swatch[] = [
  { name: 'Red', hex: '#ff4d5e', token: 'mosh-red', use: 'Error text on ink.' },
  { name: 'Red deep', hex: '#e0263f', token: 'mosh-red-deep', use: 'Destructive buttons, with white text.' },
  { name: 'Amber', hex: '#ffb020', token: 'mosh-amber', use: 'Warning text on ink.' },
];
const toCss = (
  color:
    | string
    | {
        r: number;
        g: number;
        b: number;
      },
) =>
  typeof color === 'string' ? color : `rgb(${Math.round(color.r)} ${Math.round(color.g)} ${Math.round(color.b)})`;
type Pair = {
  label: string;
  fg:
    | string
    | {
        r: number;
        g: number;
        b: number;
      };
  bg: string;
  where: string;
  display?: boolean;
};
const PAIRS: Pair[] = [
  {
    label: 'Pink on ink',
    fg: '#ff2d9b',
    bg: '#0a0a0a',
    where: 'Kickers, accent text and primary buttons in the studio',
  },
  { label: 'Ink on pink', fg: '#0a0a0a', bg: '#ff2d9b', where: 'Every word on a pink section or a pink button' },
  {
    label: 'White on pink',
    fg: '#ffffff',
    bg: '#ff2d9b',
    where: 'Display headlines on pink, nothing smaller',
    display: true,
  },
  {
    label: 'Deep pink on white',
    fg: '#d4127a',
    bg: '#ffffff',
    where: 'Kickers and small accent text on light grounds',
  },
  {
    label: 'Pink on white',
    fg: '#ff2d9b',
    bg: '#ffffff',
    where: 'Doodles, the highlighter and display type',
    display: true,
  },
  { label: 'Paper on ink', fg: '#fff5fa', bg: '#0a0a0a', where: 'Body text in the studio' },
  {
    label: 'Muted on ink',
    fg: over('#fff5fa', 0.7, '#0a0a0a'),
    bg: '#0a0a0a',
    where: 'Secondary text, 70% paper',
  },
  {
    label: 'Faint on ink',
    fg: over('#fff5fa', 0.46, '#0a0a0a'),
    bg: '#0a0a0a',
    where: 'Meta text and placeholders, 46% paper. Just under 4.5:1: keep it to text nobody needs to read.',
  },
  { label: 'Ink on paper', fg: '#0a0a0a', bg: '#fff5fa', where: 'Body text on light grounds' },
  { label: 'White on red deep', fg: '#ffffff', bg: '#e0263f', where: 'Destructive buttons' },
  { label: 'Red on ink', fg: '#ff4d5e', bg: '#0a0a0a', where: 'Error text in the studio' },
  { label: 'Amber on ink', fg: '#ffb020', bg: '#0a0a0a', where: 'Warnings in the studio' },
];
const VERDICT: Record<
  ContrastVerdict,
  {
    label: string;
    variant: 'pink' | 'outline' | 'danger';
  }
> = {
  text: { label: 'Any text', variant: 'pink' },
  large: { label: 'Display, graphics', variant: 'outline' },
  decoration: { label: 'Decoration', variant: 'danger' },
};
const isLight = (hex: string) => luminance(hex) > 0.4;
function SwatchInfo({ swatch }: { swatch: Swatch }) {
  return (
    <div className="p-4">
      <p className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-extrabold text-white">{swatch.name}</span>
        <span className="font-mono text-[12px] font-semibold uppercase text-mosh-faint">{swatch.hex}</span>
      </p>
      <code className="mt-2 inline-block text-[11.5px]">{swatch.token}</code>
      <p className="mt-2 text-[13px] leading-snug text-mosh-muted">{swatch.use}</p>
    </div>
  );
}
function SmallSwatch({ swatch }: { swatch: Swatch }) {
  return (
    <li className="overflow-hidden rounded-[22px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      <div
        className="h-20 rounded-t-[22px]"
        style={{
          background: swatch.hex,
          boxShadow: isLight(swatch.hex) ? undefined : 'inset 0 0 0 1px rgb(255 245 250 / 0.1)',
        }}
      />
      <SwatchInfo swatch={swatch} />
    </li>
  );
}
const TOKENS_CODE = `<span className="text-mosh-accent-text">Pricing</span>

<span className="text-[#ff2d9b]">Pricing</span>`;
export default function ColorPage() {
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Color"
        lead="Black, hot pink, white and pink paper. Pink is the only accent: it marks the one thing to press, the word to read first, the line a reader drew. Ink and paper carry everything else."
      />

      <DocSection
        id="palette"
        title="Brand palette"
        lead="These values never change with the ground. Components reach them through ground tokens; use the brand colors directly only for printed things like stickers and the logo."
      >
        <ul className="grid gap-3 md:grid-cols-3">
          {CORE.map((swatch) => {
            const light =
              contrastRatio(hexToRgb('#0a0a0a'), swatch.hex) >= contrastRatio(hexToRgb('#ffffff'), swatch.hex);
            return (
              <li
                key={swatch.hex}
                className="overflow-hidden rounded-[26px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line"
              >
                <div
                  className={cn(
                    'flex h-44 flex-col justify-between rounded-t-[26px] p-5',
                    light ? 'text-mosh-ink' : 'text-white shadow-[inset_0_0_0_1px_rgb(255_245_250/0.1)]',
                  )}
                  style={{ background: swatch.hex }}
                >
                  <span className="mosh-display text-[38px]">{swatch.name}</span>
                  <span className="font-mono text-[13px] font-semibold uppercase">{swatch.hex}</span>
                </div>
                <div className="p-4">
                  <code className="text-[11.5px]">{swatch.token}</code>
                  <p className="mt-2 text-[13.5px] leading-snug text-mosh-muted">{swatch.use}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <ul className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {SUPPORTING.map((swatch) => (
            <SmallSwatch key={swatch.hex} swatch={swatch} />
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="contrast"
        title="Contrast"
        lead="Ratios are computed from the hex values under WCAG 2.2. Any text needs 4.5:1. Display type (24px and up, or 19px bold) and graphics need 3:1. Pink sits in the middle of the lightness scale, so only black is safe on it for small text."
      >
        <TableFrame>
          <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
            <caption className="sr-only">Contrast of common color pairs</caption>
            <thead>
              <tr className="border-b border-mosh-line">
                <Th className="w-[124px]">Sample</Th>
                <Th>Pair</Th>
                <Th className="w-[84px]">Ratio</Th>
                <Th className="w-[150px]">Good for</Th>
              </tr>
            </thead>
            <tbody>
              {PAIRS.map((pair) => {
                const ratio = contrastRatio(typeof pair.fg === 'string' ? hexToRgb(pair.fg) : pair.fg, pair.bg);
                const result = VERDICT[verdict(ratio)];
                return (
                  <tr key={pair.label} className="border-b border-mosh-line last:border-0">
                    <td className="px-4 py-3">
                      <span
                        className="flex h-12 w-[96px] items-center justify-center gap-2 rounded-[12px] ring-1 ring-inset ring-white/8"
                        style={{ background: pair.bg, color: toCss(pair.fg) }}
                      >
                        <svg aria-hidden viewBox="0 0 72 28" className="h-7 w-[72px]">
                          <text
                            x="0"
                            y="19"
                            fill="currentColor"
                            fontSize="13"
                            fontWeight="600"
                            fontFamily="var(--mosh-font-body)"
                          >
                            Aa
                          </text>
                          <text
                            x="26"
                            y="22"
                            fill="currentColor"
                            fontSize="24"
                            fontWeight="800"
                            fontFamily="var(--mosh-font-display)"
                          >
                            AA
                          </text>
                        </svg>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="block font-extrabold text-white">{pair.label}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-mosh-faint">{pair.where}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[14px] font-bold tabular-nums text-white">
                      {formatRatio(ratio)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={result.variant} size="lg">
                        {result.label}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableFrame>
      </DocSection>

      <DocSection
        id="status"
        title="Status colors"
        lead="Red for things that went wrong or can’t be undone, amber for things about to go wrong. There is no green: a finished render is said with the accent, a pink check or a pink badge."
      >
        <ul className="mb-4 grid gap-3 sm:grid-cols-3">
          {STATUS.map((swatch) => (
            <SmallSwatch key={swatch.hex} swatch={swatch} />
          ))}
        </ul>
        <div className="grid gap-3 sm:grid-cols-2">
          {GROUNDS.map((tone) => (
            <Ground
              key={tone}
              tone={tone}
              className="flex flex-col gap-3 rounded-[24px] p-5 ring-1 ring-inset ring-mosh-line"
            >
              <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">{GROUND_LABEL[tone]}</span>
              <p className="text-[14px] font-semibold text-mosh-danger-text">
                That code expired. Ask for a new one.
              </p>
              <p className="rounded-[14px] bg-mosh-danger-soft px-3.5 py-2.5 text-[13.5px] font-semibold text-mosh-danger-text">
                This photo was blocked by moderation.
              </p>
              <p className="rounded-[14px] bg-mosh-warn-soft px-3.5 py-2.5 text-[13.5px] font-semibold text-mosh-warn-text">
                40 credits left: enough for 2 photos.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="danger" size="sm">
                  <Trash2 />
                  Delete 12 photos
                </Button>
                <Badge variant="danger">Failed</Badge>
                <Badge variant="warn">Low credits</Badge>
              </div>
            </Ground>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="shadows"
        title="Shadows"
        lead="On ink a shadow barely shows, so a raised surface gets lighter instead and the shadow only deepens its edge. On light grounds the shadow is tinted pink, so a lifted card never looks grey. Layers that float over content use shadows; flat cards on a page don’t."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {GROUNDS.map((tone) => (
            <Ground key={tone} tone={tone} className="rounded-[24px] p-5 ring-1 ring-inset ring-mosh-line">
              <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">{GROUND_LABEL[tone]}</span>
              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 pb-3">
                {[
                  { label: 'pop', className: 'shadow-mosh-pop' },
                  { label: 'float', className: 'shadow-mosh-float' },
                  { label: 'sheet', className: 'shadow-mosh-sheet' },
                  { label: 'glow', className: 'shadow-mosh-glow' },
                ].map((shadow) => (
                  <div key={shadow.label} className="flex flex-col items-center gap-3">
                    <span className={cn('block h-14 w-full rounded-[16px] bg-mosh-field', shadow.className)} />
                    <code className="text-[11px]">shadow-mosh-{shadow.label}</code>
                  </div>
                ))}
              </div>
            </Ground>
          ))}
        </div>
      </DocSection>

      <DocSection id="rules" title="Do and don’t">
        <div className="flex flex-col gap-4">
          <DoDont
            doSide={{
              ground: 'white',
              align: 'start',
              text: 'Deep pink for small accent text on light grounds. It passes at 5:1.',
              demo: (
                <div className="text-left">
                  <p className="mosh-kicker text-mosh-pink-deep">Pricing</p>
                  <p className="mosh-display mt-3 text-[30px] text-mosh-ink">Cheaper than one photoshoot</p>
                  <p className="mt-2 text-[13px] font-semibold text-mosh-pink-deep">
                    Cancel whenever. Failed renders refund.
                  </p>
                </div>
              ),
            }}
            dontSide={{
              ground: 'white',
              align: 'start',
              text: 'Hot pink for small text on white. At 3.4:1 it fails for anything below display size.',
              demo: (
                <div className="text-left">
                  <p className="mosh-kicker text-mosh-pink">Pricing</p>
                  <p className="mosh-display mt-3 text-[30px] text-mosh-ink">Cheaper than one photoshoot</p>
                  <p className="mt-2 text-[13px] font-semibold text-mosh-pink">
                    Cancel whenever. Failed renders refund.
                  </p>
                </div>
              ),
            }}
          />
          <DoDont
            doSide={{
              text: 'One accent. Pink marks the action; white and ink carry the rest.',
              demo: (
                <div className="flex flex-wrap justify-center gap-2">
                  <Button size="sm">Generate</Button>
                  <Button size="sm" variant="secondary">
                    Upload a face
                  </Button>
                </div>
              ),
            }}
            dontSide={{
              text: 'A second accent. Orange, purple and blue fight the pink and the page stops saying what matters.',
              demo: (
                <div className="flex flex-wrap justify-center gap-2" aria-hidden>
                  <span className="inline-flex h-9 items-center rounded-full bg-[#ff7a1a] px-4 text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-mosh-ink">
                    Generate
                  </span>
                  <span className="inline-flex h-9 items-center rounded-full bg-[#7c5cff] px-4 text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-white">
                    Upload
                  </span>
                  <span className="inline-flex h-9 items-center rounded-full bg-[#2f7bff] px-4 text-[11.5px] font-extrabold uppercase tracking-[0.07em] text-white">
                    Share
                  </span>
                </div>
              ),
            }}
          />
          <DoDont
            doSide={{
              ground: 'pink',
              text: 'Black for every word on pink smaller than a headline.',
              demo: (
                <p className="max-w-[26ch] text-[15px] font-semibold text-mosh-ink">
                  Every mode reads the face you uploaded. Pick what her feed needs today.
                </p>
              ),
            }}
            dontSide={{
              ground: 'pink',
              text: 'White body text on pink. It reads at 3.4:1, fine for a headline, tiring for a sentence.',
              demo: (
                <p className="max-w-[26ch] text-[15px] font-semibold text-white">
                  Every mode reads the face you uploaded. Pick what her feed needs today.
                </p>
              ),
            }}
          />
        </div>
        <CodeSample code={TOKENS_CODE} caption="Tokens, not hex" className="mt-4" />
      </DocSection>

      <PrevNext href="/mosh/foundations/color" />
    </DocPage>
  );
}
