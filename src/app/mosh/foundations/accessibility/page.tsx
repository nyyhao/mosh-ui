import type { Metadata } from 'next';
import Link from 'next/link';
import { Heart } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { IconButton } from '@/components/mosh/icon-button';
import { Kbd } from '@/components/mosh/kbd';
import { GROUNDS, GROUND_LABEL } from '@/components/mosh/lib/tokens';
import { DocHeader, DocPage, DocSection, NotesGrid, PrevNext } from '../../_docs/DocPage';
import { contrastRatio, formatRatio } from '../_parts/contrast';
import { CodeSample, TableFrame, Th } from '../_parts/frame';
import { Checklist, RuleList } from '../_parts/guidance';
import { ReducedMotionStatus } from '../_parts/reduced-motion-status';
export const metadata: Metadata = {
  title: 'Accessibility',
  description:
    'Focus, keyboard, contrast, reduced motion and screen reader rules every Mosh UI component follows.',
};
const TOC = [
  { id: 'focus', title: 'Focus you can see' },
  { id: 'keyboard', title: 'Keyboard' },
  { id: 'contrast', title: 'Contrast' },
  { id: 'reduced-motion', title: 'Reduced motion' },
  { id: 'screen-readers', title: 'Screen readers' },
  { id: 'touch', title: 'Touch and pointer' },
  { id: 'checklist', title: 'Before you merge' },
];
type KeyRow = {
  widget: string;
  keys: {
    keys: string[];
    does: string;
  }[];
};
const KEYBOARD: KeyRow[] = [
  { widget: 'Buttons, links, toggles', keys: [{ keys: ['Enter', 'Space'], does: 'Activate' }] },
  {
    widget: 'Menus and selects',
    keys: [
      { keys: ['↑', '↓'], does: 'Move between options' },
      { keys: ['Enter'], does: 'Pick' },
      { keys: ['Esc'], does: 'Close and return focus to the trigger' },
      { keys: ['A–Z'], does: 'Jump to an option by its first letter' },
    ],
  },
  {
    widget: 'Dialogs and sheets',
    keys: [
      { keys: ['Tab'], does: 'Stays inside while open' },
      { keys: ['Esc'], does: 'Close, unless it asks for a decision' },
    ],
  },
  {
    widget: 'Tabs, segmented controls, radio groups',
    keys: [
      { keys: ['←', '→'], does: 'Move the selection' },
      { keys: ['Home', 'End'], does: 'Jump to the first or last' },
    ],
  },
  {
    widget: 'Sliders and steppers',
    keys: [
      { keys: ['←', '→'], does: 'One step' },
      { keys: ['PgUp', 'PgDn'], does: 'Ten steps' },
      { keys: ['Home', 'End'], does: 'Minimum or maximum' },
    ],
  },
  {
    widget: 'Accordions',
    keys: [
      { keys: ['Enter', 'Space'], does: 'Open or close a section' },
      { keys: ['↑', '↓'], does: 'Move between headers' },
    ],
  },
];
const SR_CODE = `<IconButton aria-label="Delete photo" variant="danger">
  <Trash2 />
</IconButton>

<p role="status">Rendering 6 photos…</p>

<div role="progressbar" aria-label="Uploading" aria-valuenow={40} aria-valuemin={0} aria-valuemax={100} />

<Spinner label="Loading plans" />`;
const MOTION_CODE = `<div className="motion-safe:hover:-translate-y-1" />

const reduced = usePrefersReducedMotion();
<motion.div layout={!reduced} drag={reduced ? false : 'y'} />`;
export default function AccessibilityPage() {
  const onPink = contrastRatio('#0a0a0a', '#ff2d9b');
  const whiteOnPink = contrastRatio('#ffffff', '#ff2d9b');
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Accessibility"
        lead="Loud colors, quiet barriers. Every component keeps a visible focus ring, works from the keyboard, reads correctly to a screen reader and holds still when the device asks for less motion."
      />

      <DocSection
        id="focus"
        title="Focus you can see"
        lead="A 3px ring, 3px out, in the ground’s focus color: pink on ink, black on pink, deep pink on paper and white. Press Tab to walk through the live controls; the last button in each panel shows the ring without a keyboard."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {GROUNDS.map((tone) => (
            <Ground key={tone} tone={tone} className="rounded-[24px] p-5 ring-1 ring-inset ring-mosh-line">
              <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">{GROUND_LABEL[tone]}</span>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button size="sm">Generate</Button>
                <IconButton size="sm" aria-label={`Add to favorites, ${GROUND_LABEL[tone]} demo`}>
                  <Heart />
                </IconButton>
                <a
                  href="#focus"
                  className="mosh-focus rounded-md text-[14px] font-bold text-mosh-fg underline decoration-mosh-hl decoration-2 underline-offset-4"
                >
                  See pricing
                </a>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-mosh-line pt-5">
                <Button
                  size="sm"
                  variant="outline"
                  tabIndex={-1}
                  aria-hidden
                  className="pointer-events-none outline-3 outline-offset-3 outline-mosh-focus outline-solid"
                >
                  Focused
                </Button>
                <span className="text-[12.5px] font-semibold text-mosh-faint">what focus looks like here</span>
              </div>
            </Ground>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="keyboard"
        title="Keyboard"
        lead="Interactive widgets sit on Radix primitives, which follow the WAI-ARIA patterns. This is the contract: a component that breaks it has a bug."
      >
        <TableFrame>
          <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
            <caption className="sr-only">Keyboard behavior by widget</caption>
            <thead>
              <tr className="border-b border-mosh-line">
                <Th className="w-[34%]">Widget</Th>
                <Th className="w-[30%]">Keys</Th>
                <Th>Does</Th>
              </tr>
            </thead>
            <tbody>
              {KEYBOARD.map((row, rowIndex) =>
                row.keys.map((entry, index) => (
                  <tr
                    key={`${row.widget}-${entry.does}`}
                    className={
                      index === row.keys.length - 1 && rowIndex < KEYBOARD.length - 1
                        ? 'border-b border-mosh-line'
                        : ''
                    }
                  >
                    {index === 0 ? (
                      <th
                        scope="rowgroup"
                        rowSpan={row.keys.length}
                        className={`px-4 py-3 text-left align-top font-extrabold text-white ${rowIndex < KEYBOARD.length - 1 ? 'border-b border-mosh-line' : ''}`}
                      >
                        {row.widget}
                      </th>
                    ) : null}
                    <td className="px-4 py-2.5">
                      <span className="flex flex-wrap gap-1">
                        {entry.keys.map((key) => (
                          <Kbd key={key}>{key}</Kbd>
                        ))}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-mosh-muted">{entry.does}</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </TableFrame>
      </DocSection>

      <DocSection id="contrast" title="Contrast">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[24px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
            <p className="mosh-display text-[44px] text-white tabular-nums">4.5:1</p>
            <p className="mt-2 text-[14px] leading-snug text-mosh-muted">For any text that has to be read.</p>
          </div>
          <div className="rounded-[24px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
            <p className="mosh-display text-[44px] text-white tabular-nums">3:1</p>
            <p className="mt-2 text-[14px] leading-snug text-mosh-muted">
              For display type, icons, focus rings and field outlines.
            </p>
          </div>
          <Ground tone="pink" className="rounded-[24px] p-5">
            <p className="mosh-display text-[44px] text-mosh-fg tabular-nums">{formatRatio(onPink)}</p>
            <p className="mt-2 text-[14px] font-semibold leading-snug">
              Black on pink. White on pink is {formatRatio(whiteOnPink)}, so it’s for headlines only.
            </p>
          </Ground>
        </div>
        <p className="mt-5 max-w-[64ch] text-[15.5px] leading-relaxed text-mosh-muted">
          Every pair the system uses, with computed ratios, is in the{' '}
          <Link
            href="/mosh/foundations/color#contrast"
            className="font-bold text-white underline decoration-mosh-pink decoration-2 underline-offset-4"
          >
            color contrast table
          </Link>
          . Never carry meaning with color alone: an error has words, a selected chip has a check or an inverted
          fill.
        </p>
      </DocSection>

      <DocSection
        id="reduced-motion"
        title="Reduced motion"
        lead="When the operating system asks for less motion, Mosh UI listens without any code in the component."
      >
        <ReducedMotionStatus />
        <div className="mt-4">
          <NotesGrid
            notes={[
              {
                title: 'Stops',
                items: [
                  'Pop, rise and fade entrances',
                  'Doodles and marks drawing on: they show fully drawn',
                  'Wobble, marquees, shimmer sheens',
                ],
              },
              {
                title: 'Changes',
                items: [
                  'Transitions drop to 1ms: states still change, instantly',
                  'Spinners turn three times slower instead of stopping',
                  'Drag-to-dismiss keeps working, without the spring',
                ],
              },
            ]}
          />
        </div>
        <CodeSample code={MOTION_CODE} caption="Respecting it in your own code" className="mt-4" />
      </DocSection>

      <DocSection id="screen-readers" title="Screen readers">
        <RuleList
          rules={[
            {
              title: 'Icons need names',
              body: 'IconButton won’t type-check without aria-label. Decorative icons next to text stay hidden.',
            },
            {
              title: 'Marks are decoration',
              body: 'Struck words are still read out. Put the real sentence in sr-only text and hide the struck version.',
            },
            {
              title: 'Status is announced, once',
              body: 'Toasts and inline progress use polite live regions. Errors that block the user use assertive ones.',
            },
            {
              title: 'Images say what’s in them',
              body: 'Alt text describes the photo, and says it’s AI-generated when it is.',
            },
            {
              title: 'The logo reads as Phottly',
              body: 'The wordmark carries sr-only text; the heart and letter runs are hidden.',
            },
            {
              title: 'Headings in order',
              body: 'Display size is styling. An h3 can look huge; it stays an h3 if that’s its place in the outline.',
            },
          ]}
        />
        <CodeSample code={SR_CODE} caption="Names, status and progress" className="mt-6" />
      </DocSection>

      <DocSection id="touch" title="Touch and pointer">
        <NotesGrid
          notes={[
            {
              title: 'Targets',
              items: [
                'Everything pressable is 44px from the md size up, with 8px between neighbors.',
                'Smaller icon buttons get padding so the hit area stays 44px.',
              ],
            },
            {
              title: 'Gestures',
              items: [
                'Every swipe has a button: a sheet you can drag down also has a close button.',
                'No long-press-only actions and no hover-only controls. Hover styles apply only on devices that hover.',
              ],
            },
          ]}
        />
      </DocSection>

      <DocSection id="checklist" title="Before you merge">
        <Checklist
          items={[
            'Tab through the screen: every control is reachable, in order, with a visible ring.',
            'Open and close every overlay from the keyboard; focus comes back to where it started.',
            'Turn on a screen reader and hear each icon button’s name.',
            'Check text contrast on the ground it actually sits on.',
            'Turn on Reduce motion: nothing moves that doesn’t have to, and nothing breaks.',
            'Zoom the page to 200%: nothing overlaps or gets cut off.',
            'Use it on a phone at 390px with one thumb.',
            'Errors say what happened and what to do next, in words.',
          ]}
        />
      </DocSection>

      <PrevNext href="/mosh/foundations/accessibility" />
    </DocPage>
  );
}
