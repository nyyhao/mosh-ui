'use client';
import { useState } from 'react';
import { Star } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Sticker } from '@/components/mosh/sticker';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function StickerTones() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Sticker>Most picked</Sticker>
      <Sticker tone="white" rotate={3}>
        4K video
      </Sticker>
      <Sticker tone="ink" rotate={-2}>
        Atelier+
      </Sticker>
      <Sticker tone="blush" rotate={5}>
        Save 20%
      </Sticker>
    </div>
  );
}
export function StickerShapes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Sticker size="lg">
        <Star className="fill-current" />
        Most picked
      </Sticker>
      <Sticker shape="circle" tone="white" rotate={8}>
        -20% yearly
      </Sticker>
      <Sticker shape="burst" size="lg" rotate={-10}>
        New
      </Sticker>
    </div>
  );
}
export function StickerOnCard() {
  return (
    <div data-ground="ink" className="mosh-ground relative w-[280px] rounded-[28px] p-7 shadow-mosh-float">
      <Sticker className="absolute -top-3.5 right-6" rotate={5}>
        <Star className="fill-current" />
        Most picked
      </Sticker>
      <p className="mosh-display text-[34px]">Atelier</p>
      <p className="mosh-pen mt-1 text-[17px] text-mosh-pen">for posting every day</p>
      <p className="mt-6 flex items-end gap-2">
        <span className="mosh-display text-[60px] leading-[0.8]">$49</span>
        <span className="mb-1 text-[13px] font-semibold text-mosh-muted">/month</span>
      </p>
      <Button block className="mt-7">
        Get Atelier
      </Button>
    </div>
  );
}
export function StickerMotion() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Sticker key={key} motion="pop" rotate={-6}>
          Just dropped
        </Sticker>
        <Sticker motion="wobble" tone="white">
          Look here
        </Sticker>
        <Sticker asChild interactive tone="ink" rotate={4}>
          <a href="#api">Hover me</a>
        </Sticker>
      </div>
      <Button size="sm" variant="soft" onClick={() => setKey((value) => value + 1)}>
        Pop it again
      </Button>
    </div>
  );
}
const STICKER_CONTROLS: PlaygroundControl[] = [
  { type: 'text', name: 'children', label: 'Text', default: 'Most picked', maxLength: 24 },
  { type: 'select', name: 'tone', label: 'Tone', options: ['pink', 'white', 'ink', 'blush'], default: 'pink' },
  { type: 'select', name: 'shape', label: 'Shape', options: ['pill', 'circle', 'burst'], default: 'pill' },
  { type: 'select', name: 'size', label: 'Size', options: ['sm', 'md', 'lg'], default: 'lg' },
  { type: 'select', name: 'rotate', label: 'Tilt', options: ['-8', '-4', '0', '4', '8'], default: '-4' },
  { type: 'select', name: 'motion', label: 'Motion', options: ['none', 'pop', 'wobble'], default: 'none' },
];
function renderSticker(values: PlaygroundValues) {
  return (
    <Sticker
      key={`${values.motion}-${values.shape}`}
      tone={values.tone as 'pink'}
      shape={values.shape as 'pill'}
      size={values.size as 'md'}
      rotate={Number(values.rotate)}
      motion={values.motion as 'none'}
    >
      {String(values.children) || 'Most picked'}
    </Sticker>
  );
}
function stickerCode(values: PlaygroundValues) {
  const props = [
    jsxProp('tone', values.tone, 'pink'),
    jsxProp('shape', values.shape, 'pill'),
    jsxProp('size', values.size, 'md'),
    values.rotate === '-4' ? '' : ` rotate={${values.rotate}}`,
    jsxProp('motion', values.motion, 'none'),
  ].join('');
  return `import { Sticker } from '@/components/mosh/sticker';\n\n<Sticker${props}>${String(values.children) || 'Most picked'}</Sticker>`;
}
export function StickerPlayground() {
  return <Playground controls={STICKER_CONTROLS} render={renderSticker} code={stickerCode} />;
}
