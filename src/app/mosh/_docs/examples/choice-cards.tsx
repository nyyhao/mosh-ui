'use client';
import { useState } from 'react';
import { Camera, Clapperboard, Flame, PenNib } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { ChoiceCard, ChoiceCards } from '@/components/mosh/choice-cards';
import { Field } from '@/components/mosh/field';
import { FEED_POSTS } from '@/examples/art';
export function ChoiceCardsModels() {
  return (
    <div className="mx-auto w-full max-w-[380px]">
      <Field label="Model" hint="Price per photo at 1K.">
        <ChoiceCards defaultValue="gpt-image-2-5-flare">
          <ChoiceCard value="gpt-image-2-5-flare" title="GPT 2.5 Flare" meta="15 cr" />
          <ChoiceCard value="nano-banana-2" title="NB2" meta="75 cr" />
          <ChoiceCard value="nano-banana-pro" title="NB Pro" meta="170 cr" />
          <ChoiceCard value="seedream-5-pro" title="Seedream 5" meta="170 cr" />
        </ChoiceCards>
      </Field>
    </div>
  );
}
const PLANS = [
  { value: 'studio', title: 'Studio', meta: '$29/mo', description: 'Your first AI influencer' },
  {
    value: 'atelier',
    title: 'Atelier',
    meta: '$49/mo',
    description: 'Posting every single day',
    badge: 'Most picked',
  },
  { value: 'maison', title: 'Maison', meta: '$161/mo', description: 'Running a whole roster' },
];
export function ChoiceCardsPlans() {
  const [plan, setPlan] = useState('atelier');
  return (
    <div className="w-full">
      <ChoiceCards layout="grid" value={plan} onValueChange={setPlan} aria-label="Plan">
        {PLANS.map((option) => (
          <ChoiceCard
            key={option.value}
            value={option.value}
            title={option.title}
            meta={option.meta}
            description={option.description}
            badge={
              option.badge ? (
                <Badge variant="pink" size="sm">
                  {option.badge}
                </Badge>
              ) : undefined
            }
          />
        ))}
      </ChoiceCards>
    </div>
  );
}
const MODES = [
  {
    value: 'posts',
    title: 'Posts',
    description: 'Lifestyle photos for the grid, a new scene each',
    icon: <Camera />,
  },
  { value: 'viral', title: 'Viral', description: 'Trending looks, one tap each', icon: <Flame /> },
  { value: 'edit', title: 'Edit', description: 'Change one thing with a sentence', icon: <PenNib /> },
  {
    value: 'video',
    title: 'Video',
    description: 'Any photo becomes a 6 to 8 second clip',
    icon: <Clapperboard />,
  },
];
export function ChoiceCardsWithIcons() {
  return (
    <div className="mx-auto w-full max-w-[640px]">
      <ChoiceCards layout="grid" defaultValue="posts" aria-label="Mode">
        {MODES.map((mode) => (
          <ChoiceCard
            key={mode.value}
            value={mode.value}
            title={mode.title}
            description={mode.description}
            media={mode.icon}
          />
        ))}
      </ChoiceCards>
    </div>
  );
}
export function ChoiceCardsWithPhotos() {
  const looks = FEED_POSTS.slice(0, 3);
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <Field label="Start from">
        <ChoiceCards defaultValue={looks[0].src}>
          {looks.map((look, index) => (
            <ChoiceCard
              key={look.src}
              value={look.src}
              media={<img src={look.src} alt="" />}
              title={`Photo ${index + 1}`}
              description="Same outfit and room, new angles"
            />
          ))}
        </ChoiceCards>
      </Field>
    </div>
  );
}
