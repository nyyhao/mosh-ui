'use client';
import { useRef } from 'react';
import { SectionRail } from '@/components/mosh/section-rail';
const PAGE = [
  { id: 'rail-how', label: 'How it works', ground: 'ink', title: 'One selfie. Three taps. A full feed.' },
  { id: 'rail-formats', label: 'Formats', ground: 'pink', title: 'Posts, carousels and Reels.' },
  { id: 'rail-pricing', label: 'Pricing', ground: 'paper', title: 'Cheaper than one photoshoot.' },
  { id: 'rail-faq', label: 'FAQ', ground: 'ink', title: 'Before you ask.' },
  { id: 'rail-start', label: 'Start', ground: 'white', title: 'Your photoshoot is cancelled.' },
] as const;
const RAIL = PAGE.map(({ id, label }) => ({ id, label }));
const HERO_RAIL = [
  { id: 'rail-hero-top', label: 'Top' },
  ...PAGE.slice(0, 3).map(({ id, label }) => ({ id: `${id}-hero`, label })),
];
export function SectionRailScroller() {
  const scroller = useRef<HTMLDivElement | null>(null);
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-mosh-xl ring-1 ring-mosh-line-strong">
      <div ref={scroller} className="mosh-no-scrollbar h-full overflow-y-auto" data-lenis-prevent>
        {PAGE.map((section) => (
          <section
            key={section.id}
            id={section.id}
            data-ground={section.ground}
            className="mosh-ground flex min-h-[300px] flex-col justify-end p-6 pr-16 sm:p-8"
          >
            <p className="mosh-kicker text-mosh-accent-text">{section.label}</p>
            <h3 className="mosh-display mt-3 max-w-[16ch] text-[clamp(28px,5vw,44px)]">{section.title}</h3>
          </section>
        ))}
      </div>
      <SectionRail
        sections={RAIL}
        position="static"
        hideBelow="none"
        scrollContainer={scroller}
        className="absolute right-3 top-1/2 -translate-y-1/2"
      />
    </div>
  );
}
export function SectionRailHero() {
  const scroller = useRef<HTMLDivElement | null>(null);
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-mosh-xl ring-1 ring-mosh-line-strong">
      <div ref={scroller} className="mosh-no-scrollbar h-full overflow-y-auto" data-lenis-prevent>
        <section
          id="rail-hero-top"
          data-ground="ink"
          className="mosh-ground flex min-h-[380px] flex-col justify-center p-8 pl-16"
        >
          <h3 className="mosh-display max-w-[12ch] text-[clamp(32px,6vw,52px)]">Create an AI influencer.</h3>
          <p className="mt-4 text-[14px] font-semibold text-mosh-muted">
            Scroll down: the rail slides in after the hero.
          </p>
        </section>
        {PAGE.slice(0, 3).map((section) => (
          <section
            key={section.id}
            id={`${section.id}-hero`}
            data-ground={section.ground}
            className="mosh-ground flex min-h-[300px] flex-col justify-end p-6 pl-16 sm:p-8 sm:pl-16"
          >
            <p className="mosh-kicker text-mosh-accent-text">{section.label}</p>
            <h3 className="mosh-display mt-3 max-w-[16ch] text-[clamp(28px,5vw,44px)]">{section.title}</h3>
          </section>
        ))}
      </div>
      <SectionRail
        sections={HERO_RAIL}
        position="static"
        side="left"
        hideBelow="none"
        hideOnFirst
        scrollContainer={scroller}
        className="absolute left-3 top-1/2 -translate-y-1/2"
      />
    </div>
  );
}
