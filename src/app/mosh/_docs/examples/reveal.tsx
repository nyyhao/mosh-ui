'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Camera } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Reveal, RevealStagger } from '@/components/mosh/reveal';
import { FEED_POSTS } from '@/examples/art';
const STEPS = [
  { n: '01', title: 'Upload one face', body: 'One clear photo. We save her face and reuse it in every render.' },
  { n: '02', title: 'Pick a scene', body: 'Beach, café, mirror selfie, 151 viral looks. Or write your own.' },
  {
    n: '03',
    title: 'Get 6 photos per tap',
    body: 'New outfits and angles each time. Failed renders give the credits back.',
  },
];
export function RevealSteps() {
  return (
    <div
      className="mosh-scroll h-[380px] w-full overflow-y-auto rounded-[22px] ring-1 ring-inset ring-mosh-line"
      data-lenis-prevent
    >
      <div className="flex flex-col gap-5 p-5 pb-24 sm:p-8 sm:pb-32">
        <p className="flex h-[260px] items-center justify-center text-center text-[14px] font-semibold text-mosh-faint">
          Scroll inside this box
        </p>
        {STEPS.map((step) => (
          <Reveal
            key={step.n}
            className="rounded-[24px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line"
          >
            <span className="mosh-display text-[20px] text-mosh-accent-display">{step.n}</span>
            <h3 className="mosh-display mt-2 text-[30px] text-mosh-fg">{step.title}</h3>
            <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-mosh-muted">{step.body}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
const VARIANTS = ['rise', 'pop', 'fade', 'wipe'] as const;
export function RevealVariants() {
  return (
    <div
      className="mosh-scroll h-[380px] w-full overflow-y-auto rounded-[22px] ring-1 ring-inset ring-mosh-line"
      data-lenis-prevent
    >
      <div className="flex flex-col items-center gap-10 px-5 pb-28 pt-5 sm:px-8">
        <p className="flex h-[260px] items-center text-[14px] font-semibold text-mosh-faint">
          Scroll inside this box
        </p>
        {VARIANTS.map((variant) => (
          <Reveal
            key={variant}
            variant={variant}
            className="w-full max-w-[420px] rounded-[22px] bg-mosh-primary px-6 py-7 text-mosh-primary-fg"
          >
            <p className="mosh-kicker text-[11px] opacity-70">variant=&quot;{variant}&quot;</p>
            <p className="mosh-display mt-2 text-[34px]">Posts, carousels and Reels</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
export function RevealStaggerGrid() {
  return (
    <div
      className="mosh-scroll h-[420px] w-full overflow-y-auto rounded-[22px] ring-1 ring-inset ring-mosh-line"
      data-lenis-prevent
    >
      <div className="p-5 pb-24 sm:p-8">
        <p className="flex h-[300px] items-center justify-center text-[14px] font-semibold text-mosh-faint">
          Scroll inside this box
        </p>
        <RevealStagger variant="pop" as="ul" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FEED_POSTS.slice(0, 6).map((photo) => (
            <li key={photo.src} className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-mosh-raised">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 45vw, 240px"
                className="object-cover"
              />
            </li>
          ))}
        </RevealStagger>
      </div>
    </div>
  );
}
export function RevealOnMount() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex w-full flex-col items-start gap-8">
      <RevealStagger key={round} when="mount" stagger={110} className="flex flex-col items-start">
        <p className="mosh-kicker text-mosh-accent-text">AI influencer studio</p>
        <h2 className="mosh-display mt-4 max-w-[12ch] text-[clamp(40px,7vw,64px)] text-mosh-fg">
          Post like a real one
        </h2>
        <p className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-mosh-muted">
          Upload one face. Get selfies, feed posts and Reels of her in any scene.
        </p>
        <Button size="lg" className="mt-6">
          <Camera />
          Create your AI influencer
        </Button>
      </RevealStagger>
      <Button size="sm" variant="soft" onClick={() => setRound((value) => value + 1)}>
        Play again
      </Button>
    </div>
  );
}
