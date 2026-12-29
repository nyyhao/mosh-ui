'use client';
import Image from 'next/image';
import { Button } from '@/components/mosh/button';
import { Rail, RailControls, RailDots, RailItem, RailViewport } from '@/components/mosh/rail';
import { HERO_STRIP } from '@/examples/art';
export function RailScenes() {
  return (
    <Rail className="w-full">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="mosh-kicker text-mosh-accent-text">Same face</p>
          <h3 className="mosh-display mt-2 text-[30px] text-mosh-fg">Six scenes, one tap</h3>
        </div>
        <RailControls />
      </div>
      <RailViewport label="Scenes">
        {HERO_STRIP.map((photo) => (
          <RailItem key={photo.src} className="w-[64%] sm:w-[220px]">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-mosh-raised">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 64vw, 220px"
                className="object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-mosh-ink">
                {photo.scene}
              </figcaption>
            </figure>
          </RailItem>
        ))}
      </RailViewport>
      <RailDots className="mt-3" />
    </Rail>
  );
}
const PROMPTS = [
  'Mirror selfie',
  'Beach at sunset',
  'Café at night',
  'Gym check-in',
  'Airport lounge',
  'Birthday dinner',
  'Rainy window',
  'Road trip',
];
export function RailPrompts() {
  return (
    <Rail className="w-full max-w-[520px]">
      <RailViewport label="Prompt ideas" gap={8}>
        {PROMPTS.map((prompt) => (
          <RailItem key={prompt}>
            <Button size="sm" variant="soft">
              {prompt}
            </Button>
          </RailItem>
        ))}
      </RailViewport>
    </Rail>
  );
}
const PLANS = [
  { name: 'Studio', price: 29, who: 'your first AI influencer' },
  { name: 'Atelier', price: 49, who: 'posting every single day' },
  { name: 'Maison', price: 161, who: 'running a whole roster' },
];
export function RailPlans() {
  return (
    <Rail className="w-full max-w-[420px]">
      <RailViewport label="Plans" snap="center" gap={12} className="py-2">
        {PLANS.map((plan) => (
          <RailItem key={plan.name} className="w-[82%]">
            <div className="flex h-full flex-col rounded-[26px] bg-mosh-raised p-6 ring-1 ring-inset ring-mosh-raised-line">
              <p className="mosh-display text-[30px] text-mosh-fg">{plan.name}</p>
              <p className="mosh-pen mt-1 text-[16px] text-mosh-pen">for {plan.who}</p>
              <p className="mosh-display mt-5 text-[52px] leading-[0.85] text-mosh-fg">${plan.price}</p>
              <Button block className="mt-6">
                Get {plan.name}
              </Button>
            </div>
          </RailItem>
        ))}
      </RailViewport>
      <RailDots className="mt-3" />
    </Rail>
  );
}
