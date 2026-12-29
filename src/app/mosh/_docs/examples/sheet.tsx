'use client';
import { useState } from 'react';
import { Camera, Check, Images, LayoutGrid, SlidersHorizontal, Workflow } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/mosh/sheet';
import { FEED_POSTS } from '@/examples/art';
import { cn } from '@/lib/utils';
const FILTERS = [
  { title: 'Type', options: ['Photos', 'Videos', 'Carousels'] },
  { title: 'Mode', options: ['Posts', 'Selfies', 'Viral', 'Edit', 'Inspo', 'Remix'] },
  { title: 'Influencer', options: ['Mia Laurent', 'Jade Okafor', 'Luna Park'] },
];
export function SheetFilters() {
  const [picked, setPicked] = useState<string[]>(['Photos', 'Selfies']);
  const toggle = (option: string) =>
    setPicked((current) =>
      current.includes(option) ? current.filter((value) => value !== option) : [...current, option],
    );
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="soft">
          <SlidersHorizontal />
          Filters
          {picked.length ? (
            <span className="mosh-tabular -mr-1 rounded-full bg-mosh-pink px-2 py-0.5 text-[10px] text-mosh-ink">
              {picked.length}
            </span>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader kicker="Library">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the library. Changes apply when you tap Show.</SheetDescription>
        </SheetHeader>
        <SheetBody className="flex flex-col gap-7">
          {FILTERS.map((group) => (
            <fieldset key={group.title}>
              <legend className="mosh-kicker mb-3 text-[10px] text-mosh-faint">{group.title}</legend>
              <div className="flex flex-wrap gap-2">
                {group.options.map((option) => {
                  const on = picked.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(option)}
                      className={cn(
                        'mosh-focus mosh-press inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-bold',
                        on
                          ? 'bg-mosh-invert text-mosh-invert-fg'
                          : 'bg-mosh-fg/8 text-mosh-fg hover:bg-mosh-fg/14',
                      )}
                    >
                      {on ? <Check className="size-3.5" /> : null}
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </SheetBody>
        <SheetFooter>
          <Button variant="ghost" onClick={() => setPicked([])}>
            Reset
          </Button>
          <SheetClose asChild>
            <Button>Show 48 photos</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
const SIDES = ['left', 'right', 'top', 'bottom'] as const;
export function SheetSides() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {SIDES.map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </SheetTrigger>
          <SheetContent side={side} size="sm">
            <SheetHeader>
              <SheetTitle className="capitalize">From the {side}</SheetTitle>
              <SheetDescription>
                {side === 'bottom'
                  ? 'Drag the handle down to close it.'
                  : 'Press Escape or tap outside to close it.'}
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose asChild>
                <Button>Done</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
const DETAILS = [
  ['Mode', 'Posts'],
  ['Model', 'NB Pro'],
  ['Aspect', '4:5'],
  ['Influencer', 'Mia Laurent'],
  ['Created', 'Today, 14:32'],
];
export function SheetPhotoDetails() {
  const photo = FEED_POSTS[1];
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">
          <Images />
          Photo details
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Photo details</SheetTitle>
        </SheetHeader>
        <SheetBody>
          <div className="flex gap-4">
            <img
              src={photo.src}
              alt={photo.alt}
              className="aspect-[4/5] w-28 shrink-0 rounded-[16px] object-cover"
            />
            <dl className="grid min-w-0 flex-1 grid-cols-[auto_1fr] content-start gap-x-4 gap-y-2.5 text-[14px]">
              {DETAILS.map(([term, value]) => (
                <div key={term} className="contents">
                  <dt className="font-semibold text-mosh-faint">{term}</dt>
                  <dd className="truncate font-bold text-mosh-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </SheetBody>
        <SheetFooter>
          <Button variant="soft">Remix</Button>
          <Button>Download</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
const NAV = [
  { label: 'Studio', icon: Camera, active: true },
  { label: 'Assets', icon: LayoutGrid },
  { label: 'Workflows', icon: Workflow },
];
export function SheetMobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="soft">Open navigation</Button>
      </SheetTrigger>
      <SheetContent side="left" size="sm" aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <SheetBody>
          <nav aria-label="App">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.label}>
                  <SheetClose asChild>
                    <a
                      href="#examples"
                      aria-current={item.active ? 'page' : undefined}
                      className={cn(
                        'mosh-focus mosh-press flex h-12 items-center gap-3 rounded-full px-4 text-[15px] font-bold',
                        item.active
                          ? 'bg-mosh-pink text-mosh-ink'
                          : 'text-mosh-muted hover:bg-mosh-fg/8 hover:text-mosh-fg',
                      )}
                    >
                      <item.icon className="size-5" strokeWidth={2.2} />
                      {item.label}
                    </a>
                  </SheetClose>
                </li>
              ))}
            </ul>
          </nav>
        </SheetBody>
        <SheetFooter className="flex-col items-stretch">
          <p className="text-[12px] font-bold text-mosh-faint">Credits</p>
          <p className="mosh-display text-[28px] text-mosh-fg">4,210</p>
          <Button variant="secondary">Get more</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
