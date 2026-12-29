'use client';
import { useState } from 'react';
import { Plus, User } from '@/components/mosh/icons';
import { Avatar, AvatarGroup } from '@/components/mosh/avatar';
import { HERO_WALL } from '@/examples/art';
import { cn } from '@/lib/utils';
export function AvatarSizes() {
  const photo = HERO_WALL[0][0].src;
  return (
    <div className="flex flex-wrap items-end justify-center gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} src={photo} name="Alina Rowan" size={size} />
      ))}
    </div>
  );
}
export function AvatarFallbacks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Avatar name="Maya Okafor" size="lg" />

      <Avatar name="Jules Park" shape="squircle" size="lg" />
      <Avatar src={HERO_WALL[2][0].src} name="Nyra Quinn" size="lg" shape="squircle" />
      <Avatar name="Guest" size="lg" shape="squircle" fallback={<User className="size-6" />} />
    </div>
  );
}
export function AvatarStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <figure className="flex flex-col items-center gap-3">
        <Avatar src={HERO_WALL[1][0].src} name="Alina Fox" size="lg" status="online" />
        <figcaption className="text-[12px] font-semibold text-mosh-faint">Online</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-3">
        <Avatar src={HERO_WALL[1][2].src} name="Cora Cross" size="lg" status="busy" />
        <figcaption className="text-[12px] font-semibold text-mosh-faint">Busy</figcaption>
      </figure>
      <figure className="flex flex-col items-center gap-3">
        <Avatar src={HERO_WALL[2][2].src} name="Sage Vale" size="xl" shape="squircle" generating />
        <figcaption className="text-[12px] font-semibold text-mosh-faint">Rendering 6 photos</figcaption>
      </figure>
    </div>
  );
}
const ROSTER = [
  { name: 'Alina Rowan', src: HERO_WALL[0][0].src },
  { name: 'Amber Rowe', src: HERO_WALL[0][2].src },
  { name: 'Cleo Lake', src: HERO_WALL[0][4].src },
  { name: 'Alina Fox', src: HERO_WALL[1][0].src },
  { name: 'Cora Cross', src: HERO_WALL[1][2].src },
  { name: 'Gia Blair', src: HERO_WALL[1][4].src },
  { name: 'Nyra Quinn', src: HERO_WALL[2][0].src },
];
export function AvatarGroups() {
  return (
    <div className="flex w-[420px] max-w-full items-center justify-between gap-4 rounded-mosh-lg bg-mosh-raised p-4 ring-1 ring-inset ring-mosh-raised-line">
      <div className="min-w-0">
        <p className="text-[15px] font-extrabold text-mosh-fg">Your roster</p>
        <p className="text-[13px] text-mosh-muted">{ROSTER.length} AI influencers</p>
      </div>
      <AvatarGroup max={4} size="md" className="[--mosh-avatar-ring:var(--mosh-raised)]">
        {ROSTER.map((person) => (
          <Avatar key={person.name} src={person.src} name={person.name} />
        ))}
      </AvatarGroup>
    </div>
  );
}
export function AvatarRail() {
  const [active, setActive] = useState(ROSTER[1].name);
  return (
    <div
      className="mosh-no-scrollbar -mx-2 flex w-[640px] max-w-[calc(100%+16px)] gap-4 overflow-x-auto px-2 py-3"
      data-lenis-prevent
    >
      <button
        type="button"
        aria-label="New influencer"
        className="mosh-focus mosh-press flex w-[72px] shrink-0 flex-col items-center gap-2 rounded-mosh-sm"
      >
        <span className="grid size-16 place-items-center rounded-[30%] border-2 border-dashed border-mosh-line-strong text-mosh-muted">
          <Plus className="size-6" />
        </span>
        <span className="text-[12px] font-bold text-mosh-muted">New</span>
      </button>
      {ROSTER.filter((person) => person.name !== 'Alina Fox').map((person, index) => {
        const selected = person.name === active;
        return (
          <button
            key={person.name}
            type="button"
            aria-label={index === 0 ? `${person.name}, photos rendering` : person.name}
            aria-pressed={selected}
            onClick={() => setActive(person.name)}
            className="mosh-focus mosh-press flex w-[72px] shrink-0 flex-col items-center gap-2 rounded-mosh-sm"
          >
            <Avatar
              src={person.src}
              name={person.name}
              shape="squircle"
              size="xl"
              generating={index === 0}
              className={cn(
                'size-16 transition-[box-shadow] duration-220',
                selected && 'ring-[3px] ring-mosh-primary ring-offset-2 ring-offset-mosh-bg',
              )}
            />
            <span
              className={cn(
                'max-w-full truncate text-[12px] font-bold',
                selected ? 'text-mosh-fg' : 'text-mosh-muted',
              )}
            >
              {person.name.split(' ')[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
