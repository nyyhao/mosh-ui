import type { Metadata } from 'next';
import { ChevronLeft, ChevronRight, Home, Images, MoreHorizontal, Workflow } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { IconButton } from '@/components/mosh/icon-button';
import { DocHeader, DocPage, DocSection, PrevNext } from '../../_docs/DocPage';
import { CodeSample, Prose, SubHead, TableFrame, Th } from '../_parts/frame';
import { Checklist } from '../_parts/guidance';
export const metadata: Metadata = {
  title: 'Layout & responsive',
  description: 'Mosh UI containers, spacing, radii, breakpoints, touch targets, container queries and safe areas.',
};
const TOC = [
  { id: 'containers', title: 'Containers' },
  { id: 'spacing', title: 'Spacing' },
  { id: 'radii', title: 'Radii' },
  { id: 'breakpoints', title: 'Breakpoints' },
  { id: 'touch', title: 'Touch targets' },
  { id: 'container-queries', title: 'Container queries' },
  { id: 'safe-areas', title: 'Safe areas' },
  { id: 'checklist', title: 'Check at 390px' },
];
const WIDTHS = [
  { label: 'Marketing sections', value: '1440px', classes: 'mx-auto max-w-[1440px]', share: 1 },
  { label: 'Docs and long pages', value: '900px', classes: 'max-w-[900px]', share: 900 / 1440 },
  { label: 'Paragraphs', value: '62ch, about 560px', classes: 'max-w-[62ch]', share: 560 / 1440 },
];
const GUTTERS = [
  { device: 'Phone', width: 390, gutter: 16, classes: 'px-4' },
  { device: 'Tablet, from sm', width: 768, gutter: 24, classes: 'sm:px-6' },
  { device: 'Desktop, from lg', width: 1440, gutter: 40, classes: 'lg:px-10' },
];
const SPACING = [
  { px: 4, tw: '1', use: 'Icon to label inside chips' },
  { px: 8, tw: '2', use: 'Gap between buttons in a row' },
  { px: 12, tw: '3', use: 'Card grid gaps on phones' },
  { px: 16, tw: '4', use: 'Kicker to headline; phone gutter' },
  { px: 24, tw: '6', use: 'Card padding; headline to lead' },
  { px: 40, tw: '10', use: 'Desktop gutter' },
  { px: 56, tw: '14', use: 'Section intro to its content' },
  { px: 80, tw: '20', use: 'Section padding on phones' },
  { px: 112, tw: '28', use: 'Section padding on desktop' },
];
const RADII = [
  { name: 'xs', px: 8, use: 'Keys, chips inside fields' },
  { name: 'sm', px: 12, use: 'Menu rows, thumbnails' },
  { name: 'md', px: 16, use: 'Fields, tiles' },
  { name: 'lg', px: 22, use: 'Cards, menus' },
  { name: 'xl', px: 28, use: 'Sheets, dialogs, big cards' },
  { name: '2xl', px: 34, use: 'Hero cards on marketing pages' },
];
const BREAKPOINTS = [
  {
    name: 'base',
    min: '0',
    change: 'One column and 16px gutters. Dialogs open as bottom sheets. Action rows stack at full width.',
  },
  { name: 'sm', min: '640px', change: 'Two-column grids. Dialogs center on screen. Gutters grow to 24px.' },
  { name: 'md', min: '768px', change: 'Three-column card grids. Pairs of cards sit side by side.' },
  {
    name: 'lg',
    min: '1024px',
    change: 'Sidebars appear in the studio and the docs. Heroes split into two columns. Gutters grow to 40px.',
  },
  {
    name: 'xl',
    min: '1280px',
    change: 'The docs table of contents appears. Grids get their widest column counts.',
  },
];
const CONTAINER_CODE = `<section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
  <div className="mx-auto max-w-[1440px]">
    <p className="mosh-kicker text-mosh-accent-text">How it works</p>
    <h2 className="mosh-display mt-4 text-[clamp(48px,6.4vw,100px)]">One selfie. Three taps.</h2>
    <p className="mt-6 max-w-[62ch] text-[18px] text-mosh-muted">…</p>
  </div>
</section>`;
const CQ_CODE = `<div className="@container">
  <div className="flex flex-col gap-4 @sm:flex-row @sm:items-center">
    <Avatar />
    <div className="min-w-0 flex-1">…</div>
    <Button className="w-full @sm:w-auto">Open</Button>
  </div>
</div>`;
const SAFE_CODE = `<nav className="fixed inset-x-0 bottom-0 pb-[max(12px,env(safe-area-inset-bottom))]">…</nav>

<header className="sticky top-0 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">…</header>`;
function PersonaRow() {
  return (
    <div className="@container">
      <div className="flex flex-col gap-4 rounded-[22px] bg-mosh-raised p-4 ring-1 ring-inset ring-mosh-raised-line @sm:flex-row @sm:items-center">
        <span className="flex items-center gap-3 @sm:contents">
          <span className="grid size-12 shrink-0 place-items-center rounded-[30%] bg-mosh-pink text-[16px] font-extrabold text-mosh-ink">
            MB
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-extrabold text-white">Mia, beach day</span>
            <span className="block truncate text-[12.5px] font-semibold text-mosh-faint">
              6 photos · 2 min ago
            </span>
          </span>
        </span>
        <Button size="sm" variant="secondary" className="w-full @sm:w-auto">
          Open
        </Button>
      </div>
    </div>
  );
}
export default function LayoutPage() {
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Layout & responsive"
        lead="Designed on a 390px phone first, then given room. Clean layouts with one strong statement per section; the punk lives in the details, not in the grid."
      />

      <DocSection
        id="containers"
        title="Containers"
        lead="Three widths cover almost everything. Sections run edge to edge; their content stops at 1440px; reading text stops much sooner."
      >
        <div className="flex flex-col gap-3 rounded-[24px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line sm:p-6">
          {WIDTHS.map((width) => (
            <div key={width.label}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-[13.5px]">
                <span className="font-extrabold text-white">{width.label}</span>
                <span className="font-mono text-[12px] font-semibold text-mosh-faint">{width.value}</span>
              </p>
              <div className="mt-2 h-9 rounded-full bg-mosh-fg/6">
                <div
                  className="flex h-full items-center rounded-full bg-mosh-pink px-3"
                  style={{ width: `${width.share * 100}%` }}
                >
                  <code className="!bg-transparent !p-0 truncate text-[11px] !text-mosh-ink">{width.classes}</code>
                </div>
              </div>
            </div>
          ))}
        </div>

        <SubHead className="mt-10">Gutters</SubHead>
        <Prose className="mt-2">
          Side padding grows with the screen: 16px on phones, 24px from sm, 40px from lg. Drawn to scale below.
        </Prose>
        <div className="mt-5 flex flex-col gap-3">
          {GUTTERS.map((row) => (
            <div key={row.device} className="grid items-center gap-x-4 gap-y-2 sm:grid-cols-[150px_minmax(0,1fr)]">
              <p className="text-[13px] font-bold text-white">
                {row.device}{' '}
                <span className="block font-mono text-[11.5px] font-semibold text-mosh-faint">
                  {row.gutter}px · {row.classes}
                </span>
              </p>
              <div className="h-10">
                <div
                  className="flex h-full overflow-hidden rounded-[10px] ring-1 ring-inset ring-mosh-line"
                  style={{ width: `${(row.width / 1440) * 100}%`, minWidth: 64 }}
                >
                  <span
                    className="h-full bg-mosh-pink/70"
                    style={{ width: `${(row.gutter / row.width) * 100}%`, minWidth: 3 }}
                  />
                  <span className="h-full flex-1 bg-mosh-fg/8" />
                  <span
                    className="h-full bg-mosh-pink/70"
                    style={{ width: `${(row.gutter / row.width) * 100}%`, minWidth: 3 }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <CodeSample code={CONTAINER_CODE} caption="section.tsx" className="mt-6" />
      </DocSection>

      <DocSection
        id="spacing"
        title="Spacing"
        lead="Tailwind’s 4px grid, with a handful of steps doing most of the work. Bottom padding can run a little larger than top: content reads as sitting on a shelf."
      >
        <ul className="overflow-hidden rounded-[24px] ring-1 ring-inset ring-mosh-line">
          {SPACING.map((step) => (
            <li
              key={step.px}
              className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 border-b border-mosh-line px-5 py-3 last:border-0 sm:grid-cols-[64px_120px_minmax(0,1fr)]"
            >
              <span className="font-mono text-[13px] font-bold tabular-nums text-white">{step.px}px</span>
              <span className="hidden h-3 items-center sm:flex">
                <span className="block h-3 rounded-[3px] bg-mosh-pink" style={{ width: step.px }} />
              </span>
              <span className="min-w-0 text-[13.5px] text-mosh-muted">
                <code className="mr-2 text-[11.5px]">{step.tw}</code>
                {step.use}
              </span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="radii"
        title="Radii"
        lead="Tighter inside, softer outside. A field inside a card inside a sheet steps down the scale, so the corners stay parallel."
      >
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3">
          {RADII.map((radius) => (
            <li key={radius.name} className="flex flex-col items-center gap-2 text-center">
              <span
                className="block size-16 bg-mosh-fg/10 ring-2 ring-inset ring-mosh-pink"
                style={{ borderRadius: radius.px }}
              />
              <code className="text-[11px]">rounded-mosh-{radius.name}</code>
              <span className="text-[11.5px] leading-snug text-mosh-faint">
                {radius.px}px · {radius.use}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <Ground tone="ink" className="rounded-[28px] bg-mosh-raised p-2 ring-1 ring-inset ring-mosh-line">
            <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
              <span className="font-mono text-[11px] font-semibold text-mosh-faint">sheet · 28px</span>
            </div>
            <Ground tone="paper" className="rounded-[22px] p-1.5">
              <div className="flex items-center justify-between px-3 pb-1.5 pt-1">
                <span className="font-mono text-[11px] font-semibold text-mosh-faint">card · 22px</span>
              </div>
              <div className="flex items-center gap-2 rounded-[16px] bg-mosh-field p-2 ring-1 ring-inset ring-mosh-field-line">
                <span className="rounded-[8px] bg-mosh-ink px-2 py-1 font-mono text-[11px] font-bold text-white">
                  chip · 8px
                </span>
                <span className="font-mono text-[11px] font-semibold text-mosh-faint">field · 16px</span>
              </div>
            </Ground>
          </Ground>
          <Prose>
            Inner radius is roughly the outer radius minus the padding between them. When the padding is large, the
            inner corner can’t follow; drop a step on the scale instead of inventing a new value.
          </Prose>
        </div>
      </DocSection>

      <DocSection
        id="breakpoints"
        title="Breakpoints"
        lead="Tailwind’s defaults. Styles start at the phone and add from there."
      >
        <TableFrame>
          <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
            <caption className="sr-only">Breakpoints and what changes at each</caption>
            <thead>
              <tr className="border-b border-mosh-line">
                <Th className="w-[90px]">Prefix</Th>
                <Th className="w-[110px]">From</Th>
                <Th>What changes</Th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((row) => (
                <tr key={row.name} className="border-b border-mosh-line align-top last:border-0">
                  <td className="px-4 py-3.5">
                    <code className="text-[12px]">{row.name === 'base' ? '—' : `${row.name}:`}</code>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-[13px] font-bold tabular-nums text-white">
                    {row.min}
                  </td>
                  <td className="px-4 py-3.5 leading-relaxed text-mosh-muted">{row.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableFrame>
      </DocSection>

      <DocSection
        id="touch"
        title="Touch targets"
        lead="Anything pressable is 44px from the md size up. Smaller icon buttons are for dense desktop toolbars, and even there the hit area can be bigger than the disc."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-4 rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line">
            <span className="inline-flex rounded-full outline-dashed outline-2 outline-offset-4 outline-mosh-pink">
              <Button>Generate</Button>
            </span>
            <p className="text-center text-[13px] leading-snug text-mosh-muted">
              <span className="font-bold text-white">md button, 44px.</span> The default size.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line">
            <span className="relative grid size-11 place-items-center rounded-full outline-dashed outline-2 outline-offset-0 outline-mosh-pink">
              <IconButton size="sm" aria-label="More actions">
                <MoreHorizontal />
              </IconButton>
            </span>
            <p className="text-center text-[13px] leading-snug text-mosh-muted">
              <span className="font-bold text-white">A 36px disc in a 44px hit area.</span> Pad it, don’t shrink
              the target.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line">
            <span className="flex gap-2">
              <IconButton size="md" aria-label="Previous photo" variant="soft">
                <ChevronLeft />
              </IconButton>
              <IconButton size="md" aria-label="Next photo" variant="soft">
                <ChevronRight />
              </IconButton>
            </span>
            <p className="text-center text-[13px] leading-snug text-mosh-muted">
              <span className="font-bold text-white">8px between targets.</span> Thumbs are wider than cursors.
            </p>
          </div>
        </div>
        <Prose className="mt-5">
          Hover only decorates. Tailwind applies <code>hover:</code> styles only on devices that can hover, so a
          phone never gets stuck in a hover state, and nothing may depend on hovering to be found.
        </Prose>
      </DocSection>

      <DocSection
        id="container-queries"
        title="Container queries"
        lead="A component that lives in a sidebar and in a main column should respond to the space it’s given, not to the window. Mark the wrapper @container and use @sm: (384px), @md: (448px), @lg: (512px) inside."
      >
        <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
          <div>
            <p className="mb-2 font-mono text-[11.5px] font-semibold text-mosh-faint">260px wide</p>
            <PersonaRow />
          </div>
          <div>
            <p className="mb-2 font-mono text-[11.5px] font-semibold text-mosh-faint">Wide column</p>
            <PersonaRow />
          </div>
        </div>
        <CodeSample code={CQ_CODE} caption="influencer-row.tsx" className="mt-6" />
      </DocSection>

      <DocSection
        id="safe-areas"
        title="Safe areas"
        lead="Bars fixed to the edge of the screen add the device’s safe-area inset to their padding, so the home indicator and the notch never cover a button."
      >
        <div className="grid items-center gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
          <div
            aria-hidden
            className="mx-auto w-[220px] overflow-hidden rounded-[38px] bg-mosh-ink p-2 ring-1 ring-inset ring-mosh-line-strong"
          >
            <div className="relative flex h-[380px] flex-col overflow-hidden rounded-[30px] bg-mosh-ink-2">
              <div className="mx-auto mt-2.5 h-5 w-20 rounded-full bg-black" />
              <div className="flex-1 space-y-2 p-3">
                <div className="h-24 rounded-[14px] bg-mosh-fg/8" />
                <div className="h-24 rounded-[14px] bg-mosh-fg/8" />
              </div>
              <div className="border-t border-mosh-line bg-mosh-ink px-3 pt-2">
                <div className="flex items-center justify-around text-mosh-faint">
                  <Home className="size-5 text-mosh-pink" />
                  <Images className="size-5" />
                  <Workflow className="size-5" />
                </div>
                <div className="relative mt-1 h-7 bg-[repeating-linear-gradient(-45deg,rgb(255_45_155/0.28)_0_6px,transparent_6px_12px)]">
                  <span className="absolute bottom-2 left-1/2 h-1 w-20 -translate-x-1/2 rounded-full bg-white/70" />
                </div>
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <Prose>
              The striped band is the inset. The tab bar’s icons sit above it; its background runs through it to
              the edge.
            </Prose>
            <CodeSample code={SAFE_CODE} caption="safe-area.tsx" className="mt-4" />
          </div>
        </div>
      </DocSection>

      <DocSection
        id="checklist"
        title="Check at 390px"
        lead="Before a screen ships, look at it on a 390px phone and tick these off."
      >
        <Checklist
          items={[
            'The page never scrolls sideways. Wide tables scroll inside their own rounded frame.',
            'Every tap target is 44px, with 8px between neighbors.',
            'Dialogs open as bottom sheets and can be closed without swiping.',
            'Rows of actions stack at full width instead of squeezing.',
            'Nothing important truncates: prices, names of plans, error messages.',
            'Body text is 15px or more; nothing readable is under 11px.',
            'Fixed bars clear the home indicator.',
            'Headlines wrap cleanly with text-balance and no word sits alone.',
          ]}
        />
      </DocSection>

      <PrevNext href="/mosh/foundations/layout" />
    </DocPage>
  );
}
