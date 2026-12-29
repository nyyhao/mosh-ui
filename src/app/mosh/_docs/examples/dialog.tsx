'use client';
import { useState } from 'react';
import { Check } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/mosh/dialog';
import { cn } from '@/lib/utils';
const PACKS = [
  { id: 'credits-1000', name: 'Tiny Pack', credits: '1,000', price: '$4.99' },
  { id: 'credits-5000', name: 'Starter Pack', credits: '5,000', price: '$19.99' },
  { id: 'credits-10000', name: 'Pro Pack', credits: '10,000', price: '$39.99', note: 'Best per dollar' },
  { id: 'credits-15000', name: 'Studio Pack', credits: '15,000', price: '$59.99' },
];
export function DialogBuyCredits() {
  const [packId, setPackId] = useState('credits-10000');
  const pack = PACKS.find((option) => option.id === packId) ?? PACKS[2];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Buy credits</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader kicker="Credits">
          <DialogTitle>Top up credits</DialogTitle>
          <DialogDescription>Packs never expire and work with every model.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="grid grid-cols-2 gap-2">
            {PACKS.map((option) => {
              const selected = option.id === packId;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPackId(option.id)}
                  className={cn(
                    'mosh-focus mosh-press relative flex flex-col items-start rounded-[20px] p-4 text-left',
                    selected
                      ? 'bg-mosh-invert text-mosh-invert-fg'
                      : 'bg-mosh-fg/6 text-mosh-fg ring-1 ring-inset ring-mosh-line hover:bg-mosh-fg/10',
                  )}
                >
                  <span className="text-[12px] font-bold opacity-70">{option.name}</span>
                  <span className="mosh-display mt-2 text-[30px] leading-none">{option.credits}</span>
                  <span className="mt-2 text-[13px] font-bold">{option.price}</span>
                  {option.note ? (
                    <span
                      className={cn(
                        'mt-2 text-[11px] font-extrabold uppercase tracking-[0.06em]',
                        selected ? 'text-mosh-pink-deep' : 'text-mosh-accent-text',
                      )}
                    >
                      {option.note}
                    </span>
                  ) : null}
                  {selected ? (
                    <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-mosh-pink text-mosh-ink">
                      <Check className="size-3.5" />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Not now</Button>
          </DialogClose>
          <Button tag={pack.price}>Buy {pack.credits} credits</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
const SIZES = [
  { size: 'sm', label: 'Small', text: '420px wide. One field or one decision.' },
  {
    size: 'md',
    label: 'Medium',
    text: '560px wide, the default. A short form or a choice between a few options.',
  },
  { size: 'lg', label: 'Large', text: '760px wide. Photo grids and side-by-side comparisons.' },
] as const;
export function DialogSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {SIZES.map((entry) => (
        <Dialog key={entry.size}>
          <DialogTrigger asChild>
            <Button variant="outline">{entry.label}</Button>
          </DialogTrigger>
          <DialogContent size={entry.size}>
            <DialogHeader>
              <DialogTitle>{entry.label} dialog</DialogTitle>
              <DialogDescription>{entry.text}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Got it</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
const PROMPTS = [
  'Golden hour on a Lisbon rooftop, linen shirt, film grain',
  'A tram winding through a mountain village',
  'Farmers market in Paris, striped top, basket of peaches',
  'Night drive, city lights through the windshield, leather jacket',
  'Poolside in Palm Springs, oversized sunglasses, pink towel',
  'Record store aisle, holding a vinyl, band tee',
  'Snowy street in Tokyo, puffer coat, neon signs',
  'Brunch table from above, iced latte, pastel nails',
  'Gym mirror, matching set, morning light',
  'Beach bonfire, knit sweater, sparklers',
  'Airport window seat, headphones, sunrise over clouds',
  'Bookshop cafe, reading glasses, rainy window',
];
export function DialogScrolling() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Prompt history</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader kicker="Mia Laurent">
          <DialogTitle>Prompt history</DialogTitle>
          <DialogDescription>The header and buttons stay put. Only the list scrolls.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <ol className="flex flex-col divide-y divide-mosh-line">
            {PROMPTS.map((prompt, index) => (
              <li key={prompt} className="flex gap-3 py-3.5 text-[14.5px] leading-snug text-mosh-fg">
                <span className="mosh-tabular w-5 shrink-0 pt-px text-[12px] font-bold text-mosh-faint">
                  {index + 1}
                </span>
                {prompt}
              </li>
            ))}
          </ol>
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="soft">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
export function DialogOnPaper() {
  const [name, setName] = useState('Mia Laurent');
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Rename influencer</Button>
      </DialogTrigger>
      <DialogContent size="sm" ground="paper">
        <DialogHeader>
          <DialogTitle>Rename</DialogTitle>
          <DialogDescription>Only you see this name. It labels her photos in your library.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <label htmlFor="influencer-name" className="text-[13px] font-bold text-mosh-fg">
            Name
          </label>
          <input
            id="influencer-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            className="mt-2 h-12 w-full rounded-[16px] bg-mosh-field px-4 text-[15px] font-semibold text-mosh-fg ring-1 ring-inset ring-mosh-field-line focus:outline-none focus-visible:ring-2 focus-visible:ring-mosh-focus"
          />
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button disabled={!name.trim()}>Save name</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
