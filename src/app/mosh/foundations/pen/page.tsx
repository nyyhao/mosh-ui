import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Check, X } from '@/components/mosh/icons';
import { Doodle } from '@/components/mosh/doodle';
import { Ground } from '@/components/mosh/ground';
import { Circled, Highlight, Note, Scribbled, Strike, Underlined } from '@/components/mosh/marks';
import { DocHeader, DocPage, DocSection, NotesGrid, PrevNext } from '../../_docs/DocPage';
import { CodeSample, Prose } from '../_parts/frame';
import { DoDont } from '../_parts/guidance';
export const metadata: Metadata = {
  title: 'Pen & doodles',
  description:
    'The Mosh UI marker layer: highlights, cross-outs, circles, notes and doodles, and when they turn into a gimmick.',
};
const TOC = [
  { id: 'layer', title: 'The marker layer' },
  { id: 'marks', title: 'Seven marks' },
  { id: 'sizing', title: 'Stroke size' },
  { id: 'correction', title: 'The correction' },
  { id: 'restraint', title: 'Restraint' },
  { id: 'accessibility', title: 'Accessibility' },
];
type MarkRow = {
  name: string;
  component: string;
  purpose: string;
  demo: ReactNode;
};
const MARKS: MarkRow[] = [
  {
    name: 'Highlight',
    component: '<Highlight>',
    purpose: 'Pulls one or two words forward. The loudest mark; one per screen.',
    demo: (
      <>
        Six photos per <Highlight draw>tap</Highlight>
      </>
    ),
  },
  {
    name: 'Strike',
    component: '<Strike>',
    purpose: 'Crosses out a line that the next words correct.',
    demo: (
      <>
        No <Strike draw>photoshoots</Strike> needed
      </>
    ),
  },
  {
    name: 'Circled',
    component: '<Circled>',
    purpose: 'Points at the single word that carries the promise.',
    demo: (
      <>
        Post like a <Circled draw>real</Circled> one
      </>
    ),
  },
  {
    name: 'Scribbled',
    component: '<Scribbled>',
    purpose: 'An energetic underline for a price or a comparison.',
    demo: (
      <>
        Cheaper than <Scribbled draw>one photoshoot</Scribbled>
      </>
    ),
  },
  {
    name: 'Underlined',
    component: '<Underlined>',
    purpose: 'A quieter line when Scribbled is too much.',
    demo: (
      <>
        Same face in <Underlined draw>every scene</Underlined>
      </>
    ),
  },
  {
    name: 'Note',
    component: '<Note>',
    purpose: 'A reader’s aside next to printed type. A few words, never a sentence.',
    demo: (
      <>
        4K video included <Note className="ml-1 text-[22px]">yes, really</Note>
      </>
    ),
  },
  {
    name: 'Doodle',
    component: '<Doodle>',
    purpose: 'A star, heart or arrow beside type. Decoration, never an icon.',
    demo: (
      <span className="inline-flex items-center gap-3">
        Atelier
        <Doodle kind="star" draw stroke={3.5} className="size-7 text-mosh-doodle" />
      </span>
    ),
  },
];
const SIZES = [
  { note: 20, stroke: 2.2 },
  { note: 36, stroke: 4 },
  { note: 56, stroke: 6.2 },
];
const CORRECTION_CODE = `<h2 className="mosh-display text-[clamp(42px,11vw,120px)] leading-[0.86]">
  <span className="sr-only">Your photoshoot is cancelled.</span>
  <span aria-hidden className="block">Your photoshoot</span>
  <span aria-hidden className="relative block w-fit">
    <Strike draw>is at 9am</Strike>
    <Note rotate={-6} className="absolute left-[calc(100%+0.3em)] top-[0.1em] whitespace-nowrap text-[0.42em]">
      is cancelled ♥
    </Note>
  </span>
</h2>`;
const A11Y_CODE = `<p>
  <span className="sr-only">No photoshoots needed.</span>
  <span aria-hidden>
    No <Strike>photoshoots</Strike> needed
  </span>
</p>

<Doodle kind="check" title="Included" className="size-5 text-mosh-doodle" />`;
export default function PenPage() {
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Pen & doodles"
        lead="Printed type says what Phottly does. The pen is a reader who got excited about one line: a circle, a cross-out, a note in the margin. Used once, it gives a page a pulse. Used everywhere, it turns into a zine collage."
      />

      <DocSection
        id="layer"
        title="The marker layer"
        lead="Marks decorate words that already make sense on their own. Take every mark off a page and nothing should be lost but a little energy."
      >
        <Ground tone="white" className="rounded-[26px] px-6 py-12 sm:px-10 sm:py-16">
          <p className="mosh-kicker text-mosh-accent-text">Pricing</p>
          <p className="mosh-display mt-4 max-w-[15ch] text-balance text-[clamp(40px,7vw,72px)] text-mosh-fg">
            Cheaper than <Scribbled draw>one photoshoot</Scribbled>
          </p>
          <p className="mt-6 max-w-[40ch] text-[16px] font-medium text-mosh-muted">
            Plans from $29 a month. If a render fails, the credits come back.
          </p>
        </Ground>
      </DocSection>

      <DocSection
        id="marks"
        title="Seven marks"
        lead="Colors come from the ground: the highlighter, the pen and doodle tokens. Each mark can draw itself once when it scrolls into view."
      >
        <ul className="flex flex-col gap-3">
          {MARKS.map((mark) => (
            <li
              key={mark.name}
              className="relative grid overflow-hidden rounded-[24px] bg-mosh-raised after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-mosh-raised-line md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <div className="p-5 sm:p-6">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="mosh-display text-[26px] text-white">{mark.name}</span>
                  <code className="text-[11.5px]">{mark.component}</code>
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-mosh-muted">{mark.purpose}</p>
              </div>
              <Ground
                tone="ink"
                className="flex min-h-[112px] items-center px-6 py-6 text-[24px] font-extrabold leading-snug md:rounded-none"
              >
                <p>{mark.demo}</p>
              </Ground>
            </li>
          ))}
        </ul>
        <Prose className="mt-5">
          Every shape the pen can draw is on the{' '}
          <Link
            href="/mosh/components/doodle"
            className="font-bold text-white underline decoration-mosh-pink decoration-2 underline-offset-4"
          >
            Doodle
          </Link>{' '}
          page; the components are documented under{' '}
          <Link
            href="/mosh/components/marks"
            className="font-bold text-white underline decoration-mosh-pink decoration-2 underline-offset-4"
          >
            Marks
          </Link>
          .
        </Prose>
      </DocSection>

      <DocSection
        id="sizing"
        title="Stroke size"
        lead="A doodle’s stroke should look like the same marker wrote the note beside it: about 0.11em of the note’s size. Doodle strokes are measured in screen pixels, so they stay that weight at any scale."
      >
        <ul className="overflow-hidden rounded-[24px] ring-1 ring-inset ring-mosh-line">
          {SIZES.map((size) => (
            <li
              key={size.note}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-mosh-line px-5 py-5 last:border-0 sm:px-6"
            >
              <span className="w-[132px] shrink-0 font-mono text-[12px] font-semibold text-mosh-faint">
                {size.note}px note
                <br />
                stroke {size.stroke}
              </span>
              <span className="flex min-w-0 items-center gap-3 text-mosh-pen">
                <Doodle
                  kind="arrow"
                  stroke={size.stroke}
                  className="shrink-0 text-mosh-doodle"
                  style={{ width: size.note * 1.6, height: size.note * 0.9 }}
                />
                <Note rotate={-3} style={{ fontSize: size.note }}>
                  new angles
                </Note>
              </span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="correction"
        title="The correction"
        lead="The one place the pen talks back: strike the old line, write the new one. It works once per site, at the end of a page, in the footer or the final call to action. Earlier than that it reads as a joke."
      >
        <Ground tone="pink" className="overflow-hidden rounded-[26px] px-6 py-12 sm:px-10 sm:py-16">
          <h3 className="mosh-display text-[clamp(38px,8vw,82px)] leading-[0.86] text-mosh-fg">
            <span className="sr-only">Your photoshoot is cancelled.</span>
            <span aria-hidden className="block">
              Your photoshoot
            </span>
            <span aria-hidden className="relative block w-fit">
              <Strike draw>is at 9am</Strike>
              <Note
                rotate={-6}
                className="mt-4 block text-[0.52em] sm:absolute sm:left-[calc(100%+0.3em)] sm:top-[0.1em] sm:mt-0 sm:whitespace-nowrap sm:text-[0.42em]"
              >
                is cancelled ♥
              </Note>
            </span>
          </h3>
        </Ground>
        <CodeSample code={CORRECTION_CODE} caption="final-cta.tsx" className="mt-4" />
      </DocSection>

      <DocSection id="restraint" title="Restraint">
        <div className="flex flex-col gap-4">
          <DoDont
            doSide={{
              align: 'start',
              text: 'One mark per headline, on the word that matters.',
              demo: (
                <p className="mosh-display text-left text-[30px] leading-[0.92] text-mosh-fg">
                  Post like a <Circled>real</Circled> one
                </p>
              ),
            }}
            dontSide={{
              align: 'start',
              text: 'Three marks in one line. Nothing stands out when everything does.',
              demo: (
                <p className="mosh-display text-left text-[30px] leading-[0.92] text-mosh-fg">
                  <Highlight>Post</Highlight> like a <Circled>real</Circled> <Scribbled>one</Scribbled>
                </p>
              ),
            }}
          />
          <DoDont
            doSide={{
              text: 'An icon where the shape means something: check for included, x for close.',
              demo: (
                <span className="flex items-center gap-4 text-[15px] font-bold text-mosh-fg">
                  <span className="flex items-center gap-2">
                    <Check className="size-5 text-mosh-accent-text" />
                    Commercial use
                  </span>
                  <span
                    className="grid size-10 place-items-center rounded-full bg-mosh-fg/8 ring-1 ring-inset ring-mosh-line"
                    aria-hidden
                  >
                    <X className="size-[18px]" />
                  </span>
                </span>
              ),
            }}
            dontSide={{
              text: 'A doodle standing in for an icon. It reads as decoration, and a close button has to read as a button.',
              demo: (
                <span className="flex items-center gap-4 text-[15px] font-bold text-mosh-fg">
                  <span className="flex items-center gap-2">
                    <Doodle kind="check" stroke={3} className="size-5 text-mosh-doodle" />
                    Commercial use
                  </span>
                  <span className="grid size-10 place-items-center" aria-hidden>
                    <Doodle kind="x" stroke={3} className="size-5 text-mosh-doodle" />
                  </span>
                </span>
              ),
            }}
          />
          <DoDont
            doSide={{
              align: 'start',
              text: 'Print the headline; let the pen add a word beside it.',
              demo: (
                <p className="text-left">
                  <span className="mosh-display text-[30px] leading-[0.92] text-mosh-fg">
                    One selfie. A full feed.
                  </span>{' '}
                  <Note className="text-[20px]">no prompts</Note>
                </p>
              ),
            }}
            dontSide={{
              align: 'start',
              text: 'A headline in Permanent Marker. The pen can’t carry a promise on its own.',
              demo: (
                <p className="mosh-pen text-left text-[32px] leading-[1.05] text-mosh-fg">
                  One selfie. A full feed.
                </p>
              ),
            }}
          />
        </div>
      </DocSection>

      <DocSection id="accessibility" title="Accessibility">
        <NotesGrid
          notes={[
            {
              title: 'Screen readers',
              items: [
                'Marks are decoration: the words inside them are read like any other text.',
                'A struck line is still read out. Give the real sentence once in sr-only text and hide the struck version.',
                'Doodles are hidden from assistive tech unless they get a title.',
              ],
            },
            {
              title: 'Motion and contrast',
              items: [
                'Drawing stops under reduced motion: every mark shows fully drawn.',
                'Highlighted text keeps its contrast: black on pink, never white on pink at small sizes.',
                'Notes on pink are white and belong at display sizes, where 3.4:1 is enough.',
              ],
            },
          ]}
        />
        <CodeSample code={A11Y_CODE} caption="accessible-marks.tsx" className="mt-6" />
      </DocSection>

      <PrevNext href="/mosh/foundations/pen" />
    </DocPage>
  );
}
