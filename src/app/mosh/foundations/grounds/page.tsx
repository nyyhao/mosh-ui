import type { Metadata } from 'next';
import { ChevronDown, Download, Link2, Trash2 } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { Kbd, KbdGroup } from '@/components/mosh/kbd';
import { GROUNDS, GROUND_LABEL, type Ground as GroundTone } from '@/components/mosh/lib/tokens';
import { Sticker } from '@/components/mosh/sticker';
import { DocHeader, DocPage, DocSection, NotesGrid, PrevNext } from '../../_docs/DocPage';
import { CodeSample, DemoFrame, Prose, SubHead } from '../_parts/frame';
import { TokenMatrix } from '../_parts/token-matrix';
export const metadata: Metadata = {
  title: 'Grounds',
  description: 'Ink, pink, paper and white: the paint every Mosh UI component reads its colors from.',
};
const TOC = [
  { id: 'same-props', title: 'Same props, four grounds' },
  { id: 'setting', title: 'Setting a ground' },
  { id: 'nesting', title: 'Nesting' },
  { id: 'which', title: 'Which ground, where' },
  { id: 'portals', title: 'Layers outside the tree' },
  { id: 'stickers', title: 'Stickers keep their color' },
  { id: 'tokens', title: 'Token matrix' },
];
const USES: Record<
  GroundTone,
  {
    line: string;
    items: string[];
  }
> = {
  ink: {
    line: 'The default, and the studio.',
    items: [
      'App chrome, sidebars, the composer',
      'Dark marketing sections and the footer',
      'Anything that shows photos: they read best on black',
    ],
  },
  pink: {
    line: 'The loud one. Once or twice a page.',
    items: [
      'The formats section and the final call to action',
      'Announcement strips',
      'Never behind forms or long text',
    ],
  },
  paper: {
    line: 'Warm light, for reading and deciding.',
    items: ['Pricing and checkout', 'Forms on light pages', 'Menus, selects and toasts'],
  },
  white: {
    line: 'Neutral light, for plain facts.',
    items: ['How it works', 'Comparison tables', 'Sections next to paper, so the change shows'],
  },
};
const STICKER_TONE: Record<GroundTone, 'pink' | 'white' | 'ink'> = {
  ink: 'pink',
  pink: 'white',
  paper: 'ink',
  white: 'pink',
};
const SET_CODE = `<section data-ground="pink" className="mosh-ground px-6 py-20">
  <Button size="lg">Start creating</Button>
</section>

<Ground tone="paper" className="rounded-[28px] p-8">
  <Button>Get Atelier</Button>
</Ground>

<Ground tone="ink" paint={false} asChild>
  <aside className="bg-mosh-raised">…</aside>
</Ground>`;
const NEST_CODE = `<Ground tone="ink" className="p-6">
  <Button>Generate</Button>

  <Ground tone="paper" className="mt-6 rounded-[22px] p-6">
    <Button>Get Atelier</Button>

    <Ground tone="pink" className="mt-6 rounded-[16px] p-4">
      <Button>Claim 20% off</Button>
    </Ground>
  </Ground>
</Ground>`;
const PORTAL_CODE = `<DropdownMenuPrimitive.Portal>
  <DropdownMenuPrimitive.Content data-ground="paper" className="mosh-ground rounded-[20px] shadow-mosh-float">
    …
  </DropdownMenuPrimitive.Content>
</DropdownMenuPrimitive.Portal>`;
const TOKEN_CODE = `<div className="rounded-[22px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
  <p className="mosh-kicker text-mosh-accent-text">Credits</p>
  <p className="mt-2 text-mosh-muted">1,480 left this month</p>
  <button className="bg-mosh-fg/8 hover:bg-mosh-fg/14">Top up</button>
</div>`;
export default function GroundsPage() {
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Grounds"
        lead="A ground is the paint a component sits on: ink, pink, paper or white. Components read their colors from it, so the same button is pink in the studio and black on a pink section, with no prop to change."
      />

      <DocSection id="same-props" title="Same props, four grounds">
        <figure>
          <div className="grid gap-3 sm:grid-cols-2">
            {GROUNDS.map((tone) => (
              <Ground
                key={tone}
                tone={tone}
                className="relative flex min-h-[244px] flex-col justify-between gap-7 overflow-hidden rounded-[26px] p-6 ring-1 ring-inset ring-mosh-line"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">{GROUND_LABEL[tone]}</span>
                  <Sticker tone="blush" size="sm" rotate={6} className="-mr-1 -mt-1">
                    Most picked
                  </Sticker>
                </div>
                <div>
                  <p className="mosh-display text-[30px] leading-[0.92] text-mosh-fg">Beach day carousel</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13.5px] font-medium text-mosh-muted">
                    <Badge>6 photos</Badge>
                    <span>90 credits · run it with</span>
                    <KbdGroup>
                      <Kbd>⌘</Kbd>
                      <Kbd>↵</Kbd>
                    </KbdGroup>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm">Generate</Button>
                  <Button size="sm" variant="secondary">
                    Upload a face
                  </Button>
                </div>
              </Ground>
            ))}
          </div>
          <figcaption className="mt-3 max-w-[64ch] text-[13.5px] leading-relaxed text-mosh-faint">
            The four panels share every prop. The ground sets every color except the sticker’s, which is printed.
          </figcaption>
        </figure>
      </DocSection>

      <DocSection
        id="setting"
        title="Setting a ground"
        lead={
          <>
            Put <code>data-ground</code> on any element, or wrap content in <code>{'<Ground>'}</code>. The
            attribute only switches the tokens; <code>mosh-ground</code> paints the background and text color with
            them. Pages start on ink.
          </>
        }
      >
        <CodeSample code={SET_CODE} caption="Three ways to set a ground" />
      </DocSection>

      <DocSection
        id="nesting"
        title="Nesting"
        lead="Grounds nest, and the nearest one wins. A paper card in the studio gets paper tokens; a pink strip inside that card gets pink ones."
      >
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <Ground tone="ink" className="rounded-[26px] p-5 ring-1 ring-inset ring-mosh-line sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">Ink · the studio</span>
              <Button size="sm">Generate</Button>
            </div>
            <Ground tone="paper" className="mt-5 rounded-[22px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">Paper · a plan card</span>
                <Button size="sm">Get Atelier</Button>
              </div>
              <Ground
                tone="pink"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] p-4"
              >
                <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">Pink · an offer</span>
                <Button size="sm">Claim 20% off</Button>
              </Ground>
            </Ground>
          </Ground>
          <CodeSample code={NEST_CODE} caption="nesting.tsx" />
        </div>
      </DocSection>

      <DocSection id="which" title="Which ground, where">
        <div className="grid gap-3 sm:grid-cols-2">
          {GROUNDS.map((tone) => (
            <Ground key={tone} tone={tone} className="rounded-[26px] p-6 ring-1 ring-inset ring-mosh-line">
              <p className="mosh-display text-[34px] text-mosh-fg">{GROUND_LABEL[tone]}</p>
              <p className="mt-2 text-[15px] font-bold text-mosh-fg">{USES[tone].line}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {USES[tone].items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14px] leading-snug text-mosh-muted">
                    <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-mosh-fg" />
                    {item}
                  </li>
                ))}
              </ul>
            </Ground>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="portals"
        title="Layers outside the tree"
        lead="Menus, selects, toasts, dialogs and tooltips render at the end of the page, outside every ground, so they can’t inherit one. Each sets a ground on its own content: menus, selects and toasts are paper, tooltips are ink."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <DemoFrame
            ground="ink"
            className="min-h-[260px] ring-1 ring-inset ring-mosh-line"
            caption="A paper menu opened from the studio."
          >
            <div className="flex flex-col items-start">
              <span className="inline-flex h-10 items-center gap-2 rounded-full bg-mosh-fg/8 pl-4 pr-3 text-[13px] font-bold text-mosh-fg ring-1 ring-inset ring-mosh-line">
                Photo actions
                <ChevronDown className="size-4" />
              </span>
              <Ground tone="paper" className="mt-2 w-[230px] rounded-[20px] p-1.5 shadow-mosh-float" aria-hidden>
                {[
                  { icon: Download, label: 'Download' },
                  { icon: Link2, label: 'Copy link' },
                ].map(({ icon: Icon, label }, index) => (
                  <span
                    key={label}
                    className={`flex h-10 items-center gap-2.5 rounded-[12px] px-3 text-[14px] font-semibold ${index === 0 ? 'bg-mosh-blush' : ''}`}
                  >
                    <Icon className="size-4" />
                    {label}
                  </span>
                ))}
                <span className="mx-2 my-1 block h-px bg-mosh-line" />
                <span className="flex h-10 items-center gap-2.5 rounded-[12px] px-3 text-[14px] font-semibold text-mosh-danger-text">
                  <Trash2 className="size-4" />
                  Delete photo
                </span>
              </Ground>
            </div>
          </DemoFrame>
          <DemoFrame
            ground="paper"
            className="flex min-h-[260px] items-center justify-center"
            caption="An ink tooltip on a paper page."
          >
            <div className="flex flex-col items-center gap-2.5">
              <Ground
                tone="ink"
                className="relative rounded-full px-3 py-1.5 text-[12px] font-bold ring-1 ring-inset ring-white/10"
                aria-hidden
              >
                Regenerate · 15 credits
              </Ground>
              <Button variant="outline" size="sm">
                Regenerate
              </Button>
            </div>
          </DemoFrame>
        </div>
        <CodeSample code={PORTAL_CODE} caption="portal.tsx" className="mt-4" />
      </DocSection>

      <DocSection
        id="stickers"
        title="Stickers keep their color"
        lead="A sticker is printed, so it ignores the ground. That means a pink sticker disappears on a pink section: choose the tone for the ground it lands on."
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {GROUNDS.map((tone) => (
            <Ground
              key={tone}
              tone={tone}
              className="flex h-40 flex-col items-center justify-center gap-4 rounded-[22px] ring-1 ring-inset ring-mosh-line"
            >
              <Sticker tone={STICKER_TONE[tone]} rotate={-5}>
                Save 20%
              </Sticker>
              <code className="text-[11.5px]">tone=&quot;{STICKER_TONE[tone]}&quot;</code>
            </Ground>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="tokens"
        title="Token matrix"
        lead="Every ground token, rendered inside each ground. The values come from the stylesheet in your browser, so this table can’t drift from tokens.css."
      >
        <TokenMatrix />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div>
            <SubHead>Using tokens</SubHead>
            <Prose className="mt-2">
              Tokens are Tailwind colors with a <code>mosh-</code> prefix. Opacity modifiers work too:{' '}
              <code>bg-mosh-fg/8</code> is a tint that suits any ground.
            </Prose>
          </div>
          <CodeSample code={TOKEN_CODE} caption="card.tsx" />
        </div>
        <div className="mt-10">
          <NotesGrid
            notes={[
              {
                title: 'Rules',
                items: [
                  'Components never set a ground, except surfaces that portal or invert on purpose.',
                  'No hex in class names. If a color isn’t a token, it isn’t in the system.',
                  'Neighboring sections change ground, so the edge between them reads without a divider line.',
                ],
              },
              {
                title: 'Common mistakes',
                items: [
                  'Setting text-white inside a ground. Use text-mosh-fg and it follows the paint.',
                  'Painting a card bg-mosh-ink on a light page without data-ground="ink": the buttons inside turn black on black.',
                  'Forgetting --pk-logo-cut outside a ground: the knockout around the logo heart shows as a dark halo.',
                ],
              },
            ]}
          />
        </div>
      </DocSection>

      <PrevNext href="/mosh/foundations/grounds" />
    </DocPage>
  );
}
