import type { Metadata } from 'next';
import { DocHeader, DocPage, DocSection, NotesGrid, PrevNext } from '../../_docs/DocPage';
import { EasingGraphs } from '../_parts/easing-graphs';
import { CodeSample, TableFrame, Th } from '../_parts/frame';
import { MotionDemos } from '../_parts/motion-demos';
import { readMotionTokens } from '../_parts/read-motion-tokens';
export const metadata: Metadata = {
  title: 'Motion',
  description: 'The six Mosh UI moves, the easing curves behind them and the rules for using them.',
};
const TOC = [
  { id: 'moves', title: 'Six moves' },
  { id: 'curves', title: 'Curves' },
  { id: 'timing', title: 'Timing' },
  { id: 'rules', title: 'Rules' },
];
const CSS_CODE = `<button className="mosh-press">…</button>
<a className="mosh-lift">…</a>

<div className="transition-[translate] duration-320 ease-mosh-spring-soft motion-safe:hover:-translate-y-1" />

<span className="transition-[scale] duration-600 ease-mosh-spring-pop" />`;
const FRAMER_CODE = `import { AnimatePresence, motion } from 'framer-motion';

import { popVariants, springs, usePrefersReducedMotion } from '@/components/mosh/lib/motion';

const reduced = usePrefersReducedMotion();

<AnimatePresence>
  {toasts.map((toast) => (
    <motion.li
      key={toast.id}
      layout={!reduced}
      variants={popVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      drag={reduced ? false : 'x'}
      transition={springs.pop}
    />
  ))}
</AnimatePresence>`;
export default async function MotionPage() {
  const { curves, timings } = await readMotionTokens();
  return (
    <DocPage toc={TOC}>
      <DocHeader
        kicker="Foundations"
        title="Motion"
        lead="Mosh UI moves like stickers and marker ink: things get pressed, slapped on and drawn. There are six moves. A seventh needs a reason."
      />

      <DocSection
        id="moves"
        title="Six moves"
        lead="Try each one. They are the same classes and components the library ships."
      >
        <MotionDemos />
      </DocSection>

      <DocSection
        id="curves"
        title="Curves"
        lead="Three cubic-beziers for everyday transitions and three real damped springs sampled into linear(). The graphs are drawn from tokens.css, and the dot runs the curve with the browser’s own easing."
      >
        <EasingGraphs curves={curves} />
      </DocSection>

      <DocSection
        id="timing"
        title="Timing"
        lead="Read from the stylesheets. Exits are about half as long as entrances: people wait for things to arrive, not to leave."
      >
        <TableFrame>
          <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
            <caption className="sr-only">Motion durations</caption>
            <thead>
              <tr className="border-b border-mosh-line">
                <Th className="w-[34%]">Token</Th>
                <Th className="w-[26%]">Value</Th>
                <Th>Used for</Th>
              </tr>
            </thead>
            <tbody>
              {timings.map((row) => (
                <tr key={row.token} className="border-b border-mosh-line last:border-0">
                  <td className="px-4 py-3">
                    <code className="text-[12px]">{row.token}</code>
                  </td>
                  <td className="px-4 py-3 font-mono text-[13px] font-bold tabular-nums text-white">
                    {row.value}
                  </td>
                  <td className="px-4 py-3 text-mosh-muted">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableFrame>
      </DocSection>

      <DocSection id="rules" title="Rules">
        <NotesGrid
          notes={[
            {
              title: 'What moves',
              items: [
                'Animate translate, scale, rotate and opacity. Height only for things measured on purpose, like an accordion panel.',
                'Use the individual translate, scale and rotate properties, the ones Tailwind writes, so recipes and classes add up.',
                'Entrances fill backwards: when they finish, hover and press work again.',
              ],
            },
            {
              title: 'How long',
              items: [
                'Presses and hovers 160ms. State changes 220ms. Entrances 320ms. Exits 160ms.',
                'Springs run at their paired duration: 500, 600 or 900ms.',
                'Loops are for status only: spinners, a live dot. Decoration stops after one play.',
              ],
            },
            {
              title: 'Reduced motion',
              items: [
                'Keyframe animations, draws, marquees and wobbles stop.',
                'Transition tokens drop to 1ms, so state still changes, just instantly.',
                'Spinners keep turning three times slower: they are the only sign something is still working.',
              ],
            },
            {
              title: 'framer-motion',
              items: [
                'Drag with velocity: sheets and toasts you can throw away.',
                'Layout animation: a list closing a gap, a pill sliding between tabs.',
                'Exits of items leaving a list. Everything else is CSS.',
              ],
            },
          ]}
        />
        <div className="mt-6 grid gap-4">
          <CodeSample code={CSS_CODE} caption="In CSS" />
          <CodeSample code={FRAMER_CODE} caption="In framer-motion" />
        </div>
      </DocSection>

      <PrevNext href="/mosh/foundations/motion" />
    </DocPage>
  );
}
