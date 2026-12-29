'use client';
import { Circled, Highlight, Note, Scribbled, Strike, Underlined } from '@/components/mosh/marks';
export function MarksHeadline() {
  return (
    <h2 className="mosh-display max-w-[14ch] text-[clamp(40px,7vw,68px)] text-mosh-fg">
      Create an AI influencer. Post like a <Circled draw>real</Circled> one.
    </h2>
  );
}
export function MarksCorrection() {
  return (
    <h2 className="mosh-display text-[clamp(38px,7vw,64px)] leading-[0.86] text-mosh-fg">
      <span className="sr-only">Your photoshoot is cancelled.</span>
      <span aria-hidden className="block">
        Your photoshoot
      </span>
      <span aria-hidden className="relative block w-fit">
        <Strike draw>is at 9am</Strike>
        <Note
          rotate={-6}
          className="mt-3 block text-[0.5em] sm:absolute sm:left-[calc(100%+0.3em)] sm:top-[0.1em] sm:mt-0 sm:whitespace-nowrap"
        >
          is cancelled ♥
        </Note>
      </span>
    </h2>
  );
}
export function MarksAll() {
  return (
    <div className="flex flex-col gap-6 text-[26px] font-extrabold leading-snug text-mosh-fg sm:text-[30px]">
      <p>
        Six photos per <Highlight>tap</Highlight>
      </p>
      <p>
        No <Strike>photoshoots</Strike> needed
      </p>
      <p>
        Cheaper than <Scribbled>one photoshoot</Scribbled>
      </p>
      <p>
        Same face, <Underlined>every scene</Underlined>
      </p>
      <p>
        <Circled>4K</Circled> video included <Note className="ml-2 text-[20px]">yes, really</Note>
      </p>
    </div>
  );
}
export function MarksDraw() {
  return (
    <div className="mosh-scroll h-[260px] w-full overflow-y-auto pr-2" data-lenis-prevent>
      <div className="flex flex-col gap-40 pb-24 pt-6 text-[28px] font-extrabold text-mosh-fg">
        <p className="text-[14px] font-semibold text-mosh-faint">Scroll down inside this box.</p>
        <p>
          Upload <Highlight draw>one face</Highlight>
        </p>
        <p>
          Pick a <Circled draw>scene</Circled>
        </p>
        <p>
          Get a <Scribbled draw>full feed</Scribbled>
        </p>
      </div>
    </div>
  );
}
