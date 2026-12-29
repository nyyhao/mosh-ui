'use client';
import Image from 'next/image';
import { Doodle } from '@/components/mosh/doodle';
import { Ground } from '@/components/mosh/ground';
import { Marquee } from '@/components/mosh/marquee';
import { HERO_STRIP, HERO_WALL } from '@/examples/art';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function MarqueePhotoWall() {
  return (
    <div className="grid h-[460px] grid-cols-3 gap-3 overflow-hidden rounded-[24px]">
      {HERO_WALL.map((column, index) => (
        <Marquee
          key={column[0].src}
          direction={index === 1 ? 'down' : 'up'}
          speed={index === 1 ? 30 : 22}
          gap={12}
          fade={72}
          className="h-full"
        >
          {column.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[9/16] w-full overflow-hidden rounded-[18px] bg-mosh-raised"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 30vw, 200px"
                className="object-cover"
              />
            </div>
          ))}
        </Marquee>
      ))}
    </div>
  );
}
export function MarqueeScenes() {
  return (
    <Marquee label="Scenes" gap={12} speed={36} pauseOnHover pauseButton fade className="rounded-[24px]">
      {HERO_STRIP.map((photo) => (
        <figure
          key={photo.src}
          className="relative aspect-[4/5] w-[168px] overflow-hidden rounded-[20px] bg-mosh-raised sm:w-[200px]"
        >
          <Image src={photo.src} alt={photo.alt} fill sizes="200px" className="object-cover" />
          <figcaption className="absolute bottom-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-mosh-ink">
            {photo.scene}
          </figcaption>
        </figure>
      ))}
    </Marquee>
  );
}
const FACTS = ['6 photos per tap', 'Video up to 4K', 'Commercial use on every plan', 'Failed renders refunded'];
export function MarqueeFactsBand() {
  return (
    <Ground tone="pink" className="-mx-5 py-4 sm:-mx-10">
      <Marquee label="What every plan includes" speed={70} gap={28} pauseButton>
        {FACTS.map((fact) => (
          <span key={fact} className="flex items-center gap-7 whitespace-nowrap">
            <span className="mosh-display text-[28px] sm:text-[34px]">{fact}</span>
            <Doodle kind="star" filled stroke={2} className="size-5 text-mosh-ink" />
          </span>
        ))}
      </Marquee>
    </Ground>
  );
}
const MODES = ['Posts', 'Selfies', 'Viral', 'Edit', 'Inspo', 'UltraReal', 'Remix', 'Video'];
export function MarqueeDirections() {
  return (
    <div className="flex flex-col gap-3">
      <Marquee speed={45} gap={8} fade={40}>
        {MODES.map((mode) => (
          <span
            key={mode}
            className="rounded-full bg-mosh-fg/8 px-4 py-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-mosh-fg"
          >
            {mode}
          </span>
        ))}
      </Marquee>
      <Marquee direction="right" speed={45} gap={8} fade={40}>
        {MODES.map((mode) => (
          <span
            key={mode}
            className="rounded-full bg-mosh-primary px-4 py-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-mosh-primary-fg"
          >
            {mode}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
const MARQUEE_CONTROLS: PlaygroundControl[] = [
  { type: 'select', name: 'direction', label: 'Direction', options: ['left', 'right'], default: 'left' },
  { type: 'select', name: 'speed', label: 'Speed (px/s)', options: ['20', '40', '80'], default: '40' },
  { type: 'boolean', name: 'fade', label: 'Fade edges', default: true },
  { type: 'boolean', name: 'pauseOnHover', label: 'Pause on hover', default: true },
  { type: 'boolean', name: 'pauseButton', label: 'Pause button', default: false },
];
function renderMarquee(values: PlaygroundValues) {
  return (
    <div className="w-full">
      <Marquee
        direction={values.direction as 'left' | 'right'}
        speed={Number(values.speed)}
        fade={Boolean(values.fade)}
        pauseOnHover={Boolean(values.pauseOnHover)}
        pauseButton={Boolean(values.pauseButton)}
        gap={10}
      >
        {MODES.map((mode) => (
          <span
            key={mode}
            className="rounded-full bg-mosh-fg/8 px-4 py-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-mosh-fg"
          >
            {mode}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
function marqueeCode(values: PlaygroundValues) {
  const props = [
    jsxProp('direction', values.direction, 'left'),
    values.speed === '40' ? '' : ` speed={${values.speed}}`,
    jsxProp('fade', values.fade),
    jsxProp('pauseOnHover', values.pauseOnHover),
    jsxProp('pauseButton', values.pauseButton),
  ].join('');
  return `import { Marquee } from '@/components/mosh/marquee';\n\n<Marquee${props}>\n  {modes.map((mode) => (\n    <span key={mode}>{mode}</span>\n  ))}\n</Marquee>`;
}
export function MarqueePlayground() {
  return <Playground controls={MARQUEE_CONTROLS} render={renderMarquee} code={marqueeCode} minHeight={160} />;
}
