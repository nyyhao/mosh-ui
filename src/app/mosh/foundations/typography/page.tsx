import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Logo } from '@/components/mosh/logo';
import { Note } from '@/components/mosh/marks';
import { DocHeader, DocPage, DocSection, PrevNext } from '../../_docs/DocPage';
import { CodeSample } from '../_parts/frame';
import { RuleList } from '../_parts/guidance';
export const metadata: Metadata = {
  title: 'Typography',
  description: 'The Mosh UI type system: one printed voice, one body face, one pen, one wordmark.',
};
const TOC = [
  { id: 'voices', title: 'Four voices' },
  { id: 'scale', title: 'Type scale' },
  { id: 'numbers', title: 'Numbers' },
  { id: 'setting', title: 'Setting type' },
];
type Voice = {
  name: string;
  face: string;
  classes: string;
  use: string;
  specimen: ReactNode;
};
const VOICES: Voice[] = [
  {
    name: 'Printed',
    face: 'Rethink Sans 800, caps',
    classes: 'mosh-display',
    use: 'Headlines, plan names, prices, big numbers.',
    specimen: (
      <p className="mosh-display text-balance text-[clamp(40px,6vw,56px)] text-white">Post like a real one.</p>
    ),
  },
  {
    name: 'Body',
    face: 'DM Sans, 400 to 800',
    classes: 'font-mosh-body',
    use: 'Paragraphs, interface text, button labels in 800 caps.',
    specimen: (
      <div>
        <p className="max-w-[34ch] text-[17px] leading-[1.5] text-mosh-muted">
          Choose a cover, arrange the pages and share a printed collection.
        </p>
        <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-white">
          <span className="font-medium">Medium</span>
          <span className="font-semibold">Semibold</span>
          <span className="font-bold">Bold</span>
          <span className="font-extrabold">Extrabold</span>
        </p>
      </div>
    ),
  },
  {
    name: 'Pen',
    face: 'Permanent Marker',
    classes: 'mosh-pen · <Note>',
    use: 'A reader’s notes on printed type. Never a headline, never an instruction.',
    specimen: (
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="mosh-display text-[34px] text-white">Your photoshoot</span>
        <Note rotate={-5} className="text-[34px]">
          is cancelled ♥
        </Note>
      </p>
    ),
  },
  {
    name: 'Wordmark',
    face: 'Pirata One',
    classes: '<Logo>',
    use: 'The logo and nothing else.',
    specimen: <Logo className="text-[64px] text-white sm:text-[76px]" />,
  },
];
type ScaleRow = {
  name: string;
  spec: string;
  classes: string;
  use: string;
  sample: ReactNode;
};
const SCALE: ScaleRow[] = [
  {
    name: 'Display 2xl',
    spec: 'clamp(56px, 8vw, 116px) · 0.88',
    classes: 'mosh-display text-[clamp(56px,8vw,116px)]',
    use: 'Marketing section headlines',
    sample: <span className="mosh-display block text-[clamp(56px,8vw,116px)] leading-[0.88]">Before you ask</span>,
  },
  {
    name: 'Display xl',
    spec: 'clamp(44px, 6vw, 92px) · 0.9',
    classes: 'mosh-display text-[clamp(44px,6vw,92px)]',
    use: 'Page titles, hero lines',
    sample: <span className="mosh-display block text-[clamp(44px,6vw,92px)]">One studio</span>,
  },
  {
    name: 'Display lg',
    spec: '40px · 0.9',
    classes: 'mosh-display text-[40px]',
    use: 'Card titles, plan names',
    sample: <span className="mosh-display block text-[40px]">Atelier</span>,
  },
  {
    name: 'Display md',
    spec: '30px · 0.92',
    classes: 'mosh-display text-[30px]',
    use: 'Dialog and sheet titles',
    sample: <span className="mosh-display block text-[30px] leading-[0.92]">Upload your face</span>,
  },
  {
    name: 'Display sm',
    spec: '22px · 1',
    classes: 'mosh-display text-[22px]',
    use: 'Step numbers, table heads',
    sample: <span className="mosh-display block text-[22px] leading-none">Step 02</span>,
  },
  {
    name: 'Price',
    spec: '72px · 0.8 · -0.04em',
    classes: 'mosh-display text-[72px] tracking-[-0.04em]',
    use: 'Prices on plan cards',
    sample: <span className="mosh-display block text-[72px] leading-[0.8] tracking-[-0.04em]">$49</span>,
  },
  {
    name: 'Lead',
    spec: '19px · 1.45 · 500',
    classes: 'text-[19px] leading-[1.45] font-medium',
    use: 'The line under a headline',
    sample: (
      <span className="block text-[19px] font-medium leading-[1.45]">Upload one face. Get a full feed.</span>
    ),
  },
  {
    name: 'Body',
    spec: '15.5px · 1.5 · 400',
    classes: 'text-[15.5px] leading-[1.5]',
    use: 'Paragraphs and descriptions',
    sample: <span className="block text-[15.5px] leading-[1.5]">If a render fails, the credits come back.</span>,
  },
  {
    name: 'Small',
    spec: '13px · 1.45 · 600',
    classes: 'text-[13px] font-semibold',
    use: 'Meta, captions, helper text',
    sample: (
      <span className="block text-[13px] font-semibold leading-[1.45]">Billed monthly · cancel anytime</span>
    ),
  },
  {
    name: 'Micro',
    spec: '11px · 1.3 · 700',
    classes: 'text-[11px] font-bold',
    use: 'Timestamps and counts on tiles',
    sample: <span className="block text-[11px] font-bold leading-[1.3]">2 min ago · 6 photos</span>,
  },
  {
    name: 'Kicker',
    spec: '12px · 1 · 800 · 0.14em',
    classes: 'mosh-kicker',
    use: 'The label above a headline',
    sample: <span className="mosh-kicker block text-mosh-accent-text">How it works</span>,
  },
  {
    name: 'Button caps',
    spec: '10.5 to 15px · 800 · 0.07em',
    classes: 'mosh-caps',
    use: 'Button and chip labels; the component sets the size',
    sample: <span className="mosh-caps block text-[12.5px]">Generate</span>,
  },
];
const CREDITS = ['1,111', '8,888', '4,715', '1,017'];
const CAPS_CODE = `<h2 className="mosh-display text-[clamp(44px,6vw,92px)] text-balance">
  Cheaper than one photoshoot
</h2>

<p className="max-w-[62ch] text-[15.5px] leading-relaxed text-mosh-muted">
  Plans from $29 a month. If a render fails, the credits come back.
</p>`;
export default function TypographyPage() {
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Typography"
        lead="A printed magazine with a reader’s pen in the margin. Rethink Sans prints the headlines, DM Sans does the talking, Permanent Marker makes the notes, and Pirata One signs the logo."
      />

      <DocSection
        id="voices"
        title="Four voices"
        lead="Each face has one job. Mixing jobs is how a page starts to look like a zine collage."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {VOICES.map((voice) => (
            <article
              key={voice.name}
              className="flex flex-col overflow-hidden rounded-[26px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line"
            >
              <div className="flex min-h-[210px] flex-1 items-center px-6 py-8">{voice.specimen}</div>
              <div className="border-t border-mosh-line px-6 py-5">
                <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="mosh-kicker text-mosh-accent-text">{voice.name}</span>
                  <span className="text-[13px] font-bold text-white">{voice.face}</span>
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-mosh-muted">{voice.use}</p>
                <code className="mt-3 inline-block text-[11.5px]">{voice.classes}</code>
              </div>
            </article>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="scale"
        title="Type scale"
        lead="Display sizes come from the homepage and the studio; body sizes from the app. Anything pressable reads at 12.5px or more."
      >
        <ul className="border-t border-mosh-line">
          {SCALE.map((row) => (
            <li
              key={row.name}
              className="grid gap-x-8 gap-y-3 border-b border-mosh-line py-6 md:grid-cols-[210px_minmax(0,1fr)] md:items-center"
            >
              <div>
                <p className="text-[15px] font-extrabold text-white">{row.name}</p>
                <p className="mt-1 font-mono text-[12px] font-semibold text-mosh-faint">{row.spec}</p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-mosh-faint">{row.use}</p>
              </div>
              <div className="min-w-0">
                <div className="min-w-0 break-words text-white">{row.sample}</div>
                <code className="mt-3 inline-block max-w-full truncate align-top text-[11px]">{row.classes}</code>
              </div>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="numbers"
        title="Numbers"
        lead={
          <>
            Prices, credits and counts should line up in a column and hold still when they change. Rethink Sans has
            tabular figures built in. DM Sans, as loaded, only has proportional ones, so <code>tabular-nums</code>{' '}
            changes nothing in body text: a 1 stays narrower than an 8.
          </>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              label: 'DM Sans · proportional',
              note: 'The ones pull the column out of line.',
              className: 'font-mosh-body font-extrabold text-[30px] leading-tight',
            },
            {
              label: 'Rethink Sans · tabular',
              note: 'Every digit is the same width.',
              className: 'mosh-display text-[34px] leading-[1.05]',
            },
          ].map((column) => (
            <div
              key={column.label}
              className="rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line"
            >
              <p className="mosh-kicker text-[10.5px] text-mosh-faint">{column.label}</p>
              <ul className={`mt-5 flex flex-col items-end text-white ${column.className}`}>
                {CREDITS.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] font-semibold text-mosh-faint">{column.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 max-w-[64ch] text-[15.5px] leading-relaxed text-mosh-muted">
          Numbers that must align, like plan prices, credit balances and table columns, go in{' '}
          <code>mosh-display</code>. A body-size number that ticks, like a timer, gets a fixed <code>min-w</code>{' '}
          so its neighbors don’t shift.
        </p>
      </DocSection>

      <DocSection id="setting" title="Setting type">
        <RuleList
          rules={[
            {
              title: 'Sentence case in the source',
              body: 'Write “Cheaper than one photoshoot”. mosh-display, mosh-kicker and mosh-caps set the caps in CSS.',
            },
            {
              title: 'Paragraphs stop at about 62ch',
              body: 'Past 65 characters a line gets hard to track back from. max-w-[62ch] on body copy.',
            },
            {
              title: 'Balance headlines, pretty paragraphs',
              body: 'text-balance evens out headline lines; text-pretty keeps a lone word off the last line of a paragraph.',
            },
            {
              title: 'Tight display, open caps',
              body: 'Display type tracks in (-0.025em) and sits at 0.88 to 0.92 leading. Small caps track out (0.07 to 0.14em).',
            },
            {
              title: 'No italics in the app',
              body: 'Emphasis is weight, the highlighter or a note. Slanted text reads as a different product.',
            },
            {
              title: 'One headline voice per view',
              body: 'The pen sits next to printed type, never instead of it. Pirata One stays in the logo.',
            },
          ]}
        />
        <CodeSample code={CAPS_CODE} caption="headline.tsx" className="mt-6" />
      </DocSection>

      <PrevNext href="/mosh/foundations/typography" />
    </DocPage>
  );
}
