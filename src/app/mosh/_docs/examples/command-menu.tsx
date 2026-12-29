'use client';
import { useEffect, useState } from 'react';
import {
  Camera,
  Clapperboard,
  Coins,
  CreditCard,
  Images,
  LayoutGrid,
  Search,
  Shuffle,
  Upload,
  UserRound,
  Workflow,
} from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandLoading,
  CommandMenu,
  CommandSeparator,
  useCommandShortcut,
} from '@/components/mosh/command-menu';
import { Kbd, KbdGroup } from '@/components/mosh/kbd';
export function CommandMenuStudio() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  useCommandShortcut(() => setOpen((value) => !value), { key: 'j' });
  return (
    <div className="flex flex-col items-center gap-4">
      <Button variant="soft" onClick={() => setOpen(true)}>
        <Search />
        Search the studio
        <KbdGroup className="ml-1">
          <Kbd>⌘</Kbd>
          <Kbd>J</Kbd>
        </KbdGroup>
      </Button>
      <p className="text-[13px] font-semibold text-mosh-faint" aria-live="polite">
        {last ? `Ran: ${last}` : 'Try typing “vid”, “top up” or “sel”.'}
      </p>

      <CommandMenu open={open} onOpenChange={setOpen} placeholder="Search actions, shoots and pages…">
        <CommandGroup heading="Recent">
          <CommandItem icon={<Images />} hint="6 photos · Posts" onSelect={() => setLast('Beach day carousel')}>
            Beach day carousel
          </CommandItem>
          <CommandItem icon={<Images />} hint="4 photos · Selfies" onSelect={() => setLast('Mirror selfies')}>
            Mirror selfies
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Create">
          <CommandItem
            icon={<Camera />}
            shortcut={['⌘', '↵']}
            keywords={['photoshoot', 'generate']}
            onSelect={() => setLast('New photoshoot')}
          >
            New photoshoot
          </CommandItem>
          <CommandItem
            icon={<Clapperboard />}
            keywords={['reel', 'clip', 'tiktok']}
            onSelect={() => setLast('Make a video')}
          >
            Make a video
          </CommandItem>
          <CommandItem
            icon={<Shuffle />}
            keywords={['angles', 'carousel']}
            onSelect={() => setLast('Remix a photo')}
          >
            Remix a photo
          </CommandItem>
          <CommandItem
            icon={<Upload />}
            keywords={['face', 'avatar', 'influencer']}
            onSelect={() => setLast('Pick a cover')}
          >
            Pick a cover
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Go to">
          <CommandItem icon={<Camera />} onSelect={() => setLast('Studio')}>
            Studio
          </CommandItem>
          <CommandItem icon={<LayoutGrid />} keywords={['library', 'photos']} onSelect={() => setLast('Assets')}>
            Assets
          </CommandItem>
          <CommandItem icon={<Workflow />} onSelect={() => setLast('Workflows')}>
            Workflows
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Account">
          <CommandItem
            icon={<Coins />}
            hint="Packs from $4.99"
            keywords={['top up', 'pack']}
            onSelect={() => setLast('Buy credits')}
          >
            Buy credits
          </CommandItem>
          <CommandItem
            icon={<CreditCard />}
            keywords={['subscription', 'upgrade', 'billing']}
            onSelect={() => setLast('Plans')}
          >
            Plans and billing
          </CommandItem>
        </CommandGroup>
        <CommandEmpty>Nothing matches. Try a mode name like “Selfies”.</CommandEmpty>
      </CommandMenu>
    </div>
  );
}
const PEOPLE = [
  { name: 'Mia Laurent', photos: 214 },
  { name: 'Jade Okafor', photos: 96 },
  { name: 'Luna Park', photos: 38 },
  { name: 'Ava Moretti', photos: 12 },
];
export function CommandInline() {
  const [loading, setLoading] = useState(true);
  const [picked, setPicked] = useState('Mia Laurent');
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-3">
      <div className="h-[340px] overflow-hidden rounded-[24px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
        <Command label="Influencers" placeholder="Find an influencer" loading={loading} className="h-full">
          {loading ? (
            <CommandLoading>Loading your influencers…</CommandLoading>
          ) : (
            <CommandGroup heading="Your influencers">
              {PEOPLE.map((person) => (
                <CommandItem
                  key={person.name}
                  icon={<UserRound />}
                  hint={`${person.photos} photos${person.name === picked ? ' · selected' : ''}`}
                  onSelect={() => setPicked(person.name)}
                >
                  {person.name}
                </CommandItem>
              ))}
            </CommandGroup>
          )}
          <CommandEmpty>No influencer by that name.</CommandEmpty>
        </Command>
      </div>
      <p className="text-center text-[13px] font-semibold text-mosh-faint">Selected: {picked}</p>
    </div>
  );
}
