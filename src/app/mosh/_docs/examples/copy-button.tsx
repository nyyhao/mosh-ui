'use client';
import Image from 'next/image';
import { CopyButton } from '@/components/mosh/copy-button';
import { FEED_POSTS } from '@/examples/art';
const APP_URL = 'https://github.com/nyyhao/mosh-ui';
export function CopySiteUrl() {
  return (
    <div className="w-full max-w-[460px]">
      <p className="text-[13px] font-bold text-mosh-fg">Web app</p>
      <div className="mt-2 flex items-center gap-2 rounded-[18px] bg-mosh-field py-1.5 pl-4 pr-1.5 ring-1 ring-inset ring-mosh-field-line">
        <code className="min-w-0 flex-1 truncate font-mono text-[14px] text-mosh-fg">{APP_URL}</code>
        <CopyButton value={APP_URL} label="Copy URL" size="sm" variant="primary" />
      </div>
      <p className="mt-2 text-[12.5px] text-mosh-faint">Share the link to the studio.</p>
    </div>
  );
}
const PROMPT = 'A sunny yellow bicycle on a bridge by the river';
export function CopyPrompt() {
  return (
    <figure className="w-full max-w-[420px] rounded-[24px] bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
      <figcaption className="mosh-kicker text-[10.5px] text-mosh-faint">Prompt</figcaption>
      <blockquote className="mt-3 text-[16px] font-semibold leading-relaxed text-mosh-fg">{PROMPT}</blockquote>
      <CopyButton value={PROMPT} label="Copy prompt" size="sm" className="mt-5" />
    </figure>
  );
}
export function CopyVariants() {
  const photo = FEED_POSTS[1];
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <CopyButton value="PHOTTLY-AMBER" label="Copy code" variant="secondary" />
      <CopyButton value="PHOTTLY-AMBER" label="Copy code" variant="outline" size="sm" />
      <CopyButton value="PHOTTLY-AMBER" label="Copy referral code" iconOnly />
      <div className="relative aspect-[4/5] w-[150px] overflow-hidden rounded-[18px]">
        <Image src={photo.src} alt={photo.alt} fill sizes="150px" className="object-cover" />
        <CopyButton
          value={photo.src}
          label="Copy image link"
          iconOnly
          variant="overlay"
          size="sm"
          className="absolute right-2 top-2"
        />
      </div>
    </div>
  );
}
