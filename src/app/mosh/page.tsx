import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Circled } from '@/components/mosh/marks';
import { CodeBlock } from './_docs/CodeBlock';
import { GroundStrip } from './_docs/GroundStrip';
import { highlightTsx } from './_docs/highlight';
import { CATEGORIES, COMPONENT_DOCS, FOUNDATION_DOCS } from './_docs/registry';
export const metadata: Metadata = {
  title: { absolute: 'Mosh UI · Phottly design system' },
};
const PRINCIPLES = [
  {
    title: 'Four grounds',
    body: 'Components read the paint under them. Put a button on pink and it turns black. No dark-mode props, no variant per background.',
  },
  {
    title: 'Print first, pen second',
    body: 'Rethink Sans caps says the thing. Permanent Marker circles it. The pen never carries a headline on its own.',
  },
  {
    title: 'Press feedback',
    body: 'Everything shrinks when pressed and overshoots on release. Big calls to action lift and tilt. Nothing moves just to look busy.',
  },
  {
    title: 'Loud color, calm layout',
    body: 'Black, hot pink, white and pink paper, with pink as the only accent. Big type, lots of room. Stickers and doodles are seasoning.',
  },
  {
    title: 'Accessible by default',
    body: 'Keyboard controls, visible focus rings, and reduced motion are built into the components.',
  },
];
const SYSTEM = [
  {
    term: 'Palette',
    detail: 'Ink #0a0a0a, hot pink #ff2d9b, white, pink paper #fff5fa, blush #ffd3e8. Pink is the accent color.',
  },
  {
    term: 'Grounds',
    detail:
      'data-ground="ink | pink | paper | white" switches every color token under it. Components read the paint instead of taking color props.',
  },
  {
    term: 'Type',
    detail:
      'Rethink Sans 800 caps for display, DM Sans for UI and body, Permanent Marker only for margin notes, Pirata One only for the Ph♥ttly wordmark.',
  },
  {
    term: 'Shape',
    detail: 'Pills for actions. Radii 12, 16, 22, 28 and 34: fields at 16, cards at 22, sheets at 28.',
  },
  {
    term: 'Motion',
    detail:
      'Press shrinks to 96% and overshoots, big calls to action lift and tilt, menus pop from their trigger, doodles draw once. Everything stops under reduced motion.',
  },
] as const;
const QUICK_START = `import { Button } from '@nyyhao/mosh-ui/button';
import { Ground } from '@nyyhao/mosh-ui/ground';

export function FinalCallToAction() {
  return (
    <Ground tone="pink" className="rounded-[34px] p-10">
      <h2 className="mosh-display text-[64px]">Your photoshoot is cancelled</h2>
      <Button size="xl" className="mt-8">
        Start creating
      </Button>
    </Ground>
  );
}`;
export default function MoshIntroPage() {
  const byCategory = CATEGORIES.map((category) => ({
    category,
    docs: COMPONENT_DOCS.filter((doc) => doc.category === category),
  })).filter((group) => group.docs.length > 0);
  const firstComponent = COMPONENT_DOCS[0];
  return (
    <div className="px-4 pb-28 pt-10 sm:px-8 sm:pt-16 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <header className="grid gap-10 xl:grid-cols-12 xl:items-end">
          <div className="xl:col-span-8">
            <p className="mosh-kicker text-mosh-accent-text">Phottly design system</p>
            <h1 className="mosh-display mt-5 whitespace-nowrap text-[clamp(72px,12vw,164px)] leading-[0.8] text-white max-sm:text-[clamp(64px,21vw,96px)]">
              Mosh{' '}
              <Circled draw stroke={5}>
                UI
              </Circled>
            </h1>
            <p className="mt-8 max-w-[52ch] text-pretty text-[18px] leading-[1.5] text-mosh-muted sm:text-[20px]">
              Phottly uses these {COMPONENT_DOCS.length} React components built with Radix and Tailwind. Try them
              on four backgrounds and explore the motion behind each interaction.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {firstComponent ? (
                <Button asChild size="lg">
                  <Link href={`/mosh/components/${firstComponent.slug}`}>
                    Browse components
                    <ArrowRight data-icon="trailing" />
                  </Link>
                </Button>
              ) : null}
              <Button asChild size="lg" variant="outline">
                <Link href="/mosh/foundations/grounds">How grounds work</Link>
              </Button>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-mosh-line pt-6 xl:col-span-4 xl:grid-cols-1 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
            {[
              { value: COMPONENT_DOCS.length, label: 'components' },
              { value: 4, label: 'grounds' },
              { value: 6, label: 'moves' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:gap-2">
                  <span className="mosh-display text-[40px] leading-none tabular-nums text-white sm:text-[52px]">
                    {stat.value}
                  </span>
                  <span className="text-[13px] font-bold text-mosh-faint">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <section aria-labelledby="grounds" className="mt-20 sm:mt-24">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mosh-kicker text-mosh-faint">The one idea</p>
              <h2 id="grounds" className="mosh-display mt-3 text-[34px] text-white sm:text-[44px]">
                Same code, four grounds
              </h2>
            </div>
            <p className="max-w-[46ch] text-[15px] leading-relaxed text-mosh-muted">
              Nothing below changes between panels except <code>data-ground</code>. Buttons, badges, text and the
              price tag pick their colors from the paint.
            </p>
          </div>
          <GroundStrip />
        </section>

        <section aria-labelledby="one-screen" className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mosh-kicker text-mosh-faint">The system in one screen</p>
            <h2 id="one-screen" className="mosh-display mt-3 text-[34px] text-white sm:text-[44px]">
              What never changes
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-mosh-muted">
              The short version of the design system, for when you only have a minute.
            </p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {SYSTEM.map((row) => (
              <div key={row.term} className="border-t border-mosh-line py-5">
                <dt className="mosh-kicker text-[10.5px] text-mosh-accent-text">{row.term}</dt>
                <dd className="mt-2 text-[14.5px] leading-relaxed text-mosh-muted">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="principles" className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mosh-kicker text-mosh-faint">Principles</p>
            <h2 id="principles" className="mosh-display mt-3 text-[34px] text-white sm:text-[44px]">
              Five rules the kit keeps
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-mosh-muted">
              When a screen looks off, one of these was broken. Start there before adding a variant.
            </p>
          </div>
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map((principle, index) => (
              <li
                key={principle.title}
                className="border-t border-mosh-line py-6 sm:last:odd:col-span-2 sm:last:odd:max-w-[46ch]"
              >
                <span className="mosh-display text-[20px] tabular-nums text-mosh-pink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 text-[19px] font-extrabold leading-tight text-white">{principle.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mosh-muted">{principle.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="quick-start" className="mt-24 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mosh-kicker text-mosh-faint">Quick start</p>
            <h2 id="quick-start" className="mosh-display mt-3 text-[34px] text-white sm:text-[44px]">
              Import and go
            </h2>
            <ol className="mt-6 flex flex-col gap-4">
              {[
                <>
                  Import a component from <code>@nyyhao/mosh-ui/&lt;name&gt;</code>. Import{' '}
                  <code>@nyyhao/mosh-ui/styles.css</code> after Tailwind in your main stylesheet.
                </>,
                <>
                  Wrap each section in a <code>Ground</code>. Everything inside picks its colors from it.
                </>,
                <>Open any component page to try its variants and copy a working example.</>,
              ].map((step, index) => (
                <li key={index} className="flex gap-3 text-[14.5px] leading-relaxed text-mosh-muted">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-mosh-pink text-[12px] font-extrabold text-mosh-ink">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <CodeBlock code={QUICK_START} html={highlightTsx(QUICK_START)} caption="final-cta.tsx" />
          </div>
        </section>

        <section aria-labelledby="index" className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mosh-kicker text-mosh-faint">Everything in the kit</p>
              <h2 id="index" className="mosh-display mt-3 text-[34px] text-white sm:text-[44px]">
                Components
              </h2>
            </div>
            <Link
              href="/mosh/foundations/grounds"
              className="mosh-focus group flex items-center gap-2 rounded-full text-[14px] font-bold text-mosh-muted hover:text-white"
            >
              {FOUNDATION_DOCS.length} foundation pages
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
            {byCategory.map((group) => (
              <div
                key={group.category}
                className="mb-4 break-inside-avoid rounded-[26px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line"
              >
                <p className="mosh-kicker flex items-center justify-between px-2 text-[10.5px] text-mosh-accent-text">
                  {group.category}
                  <span className="tabular-nums tracking-normal text-mosh-faint">{group.docs.length}</span>
                </p>
                <ul className="mt-3 flex flex-col">
                  {group.docs.map((doc) => (
                    <li key={doc.slug}>
                      <Link
                        href={`/mosh/components/${doc.slug}`}
                        className="mosh-focus-inset group flex items-center justify-between gap-3 rounded-[14px] px-2 py-2.5 hover:bg-mosh-fg/6"
                      >
                        <span className="min-w-0">
                          <span className="block text-[15px] font-extrabold text-white">{doc.name}</span>
                          <span className="mt-0.5 line-clamp-1 text-[12.5px] text-mosh-faint">
                            {doc.description}
                          </span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-mosh-faint transition-[translate,color] group-hover:translate-x-0.5 group-hover:text-mosh-pink" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
