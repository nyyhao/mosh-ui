'use client';
import { useState } from 'react';
import {
  ChevronDown,
  Clapperboard,
  Crown,
  Download,
  Flag,
  LogOut,
  MoreHorizontal,
  ScanFace,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  UserRound,
} from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/mosh/dropdown-menu';
import { IconButton } from '@/components/mosh/icon-button';
import { FEED_POSTS } from '@/examples/art';
export function DropdownPhotoActions() {
  const photo = FEED_POSTS[3];
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative aspect-[4/5] w-[220px] overflow-hidden rounded-[20px]">
        <img src={photo.src} alt={photo.alt} className="size-full object-cover" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <IconButton
              aria-label="Photo actions"
              variant="overlay"
              size="sm"
              className="absolute right-2.5 top-2.5"
            >
              <MoreHorizontal />
            </IconButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuItem icon={<Download />} onSelect={() => setLast('Download')}>
              Download
            </DropdownMenuItem>
            <DropdownMenuItem
              icon={<Shuffle />}
              description="Same outfit and room, new angles"
              onSelect={() => setLast('Remix')}
            >
              Remix
            </DropdownMenuItem>
            <DropdownMenuItem
              icon={<Clapperboard />}
              description="A 6 to 8 second clip"
              onSelect={() => setLast('Make a video')}
            >
              Make a video
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem icon={<Flag />} onSelect={() => setLast('Report')}>
              Report a problem
            </DropdownMenuItem>
            <DropdownMenuItem icon={<Trash2 />} variant="danger" onSelect={() => setLast('Delete')}>
              Delete photo
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="text-[13px] font-semibold text-mosh-faint" aria-live="polite">
        {last ? `Picked: ${last}` : 'Open the ⋯ on the photo.'}
      </p>
    </div>
  );
}
export function DropdownViewOptions() {
  const [showFailed, setShowFailed] = useState(false);
  const [showPrompts, setShowPrompts] = useState(true);
  const [sort, setSort] = useState('newest');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="soft">
          <SlidersHorizontal />
          View
          <ChevronDown data-icon="trailing" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64">
        <DropdownMenuLabel>Show</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={showFailed} onCheckedChange={setShowFailed}>
          Failed generations
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={showPrompts} onCheckedChange={setShowPrompts}>
          Prompts on tiles
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Sort</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuRadioItem value="newest">Newest first</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="oldest">Oldest first</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="favorites">Favorites first</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
const PERSONAS = ['Mia Laurent', 'Jade Okafor', 'Luna Park'];
export function DropdownAccount() {
  const [consent, setConsent] = useState(true);
  const [persona, setPersona] = useState(PERSONAS[0]);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="mosh-focus mosh-press flex items-center gap-3 rounded-full bg-mosh-fg/6 py-1.5 pl-1.5 pr-4 text-left ring-1 ring-inset ring-mosh-line hover:bg-mosh-fg/10 data-[state=open]:bg-mosh-invert data-[state=open]:text-mosh-invert-fg"
        >
          <span className="grid size-9 place-items-center rounded-full bg-mosh-pink text-[13px] font-extrabold text-mosh-ink">
            RK
          </span>
          <span className="text-[13.5px] font-bold">Rosa Kim</span>
          <ChevronDown className="size-4 opacity-50" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <div className="px-3 pb-3 pt-2.5">
          <p className="text-[15px] font-extrabold text-mosh-fg">Rosa Kim</p>
          <p className="mt-0.5 text-[12.5px] font-semibold text-mosh-muted">Atelier · 4,210 credits</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem icon={<Crown />}>Upgrade plan</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger icon={<UserRound />}>Switch influencer</DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-56">
              <DropdownMenuRadioGroup value={persona} onValueChange={setPersona}>
                {PERSONAS.map((name) => (
                  <DropdownMenuRadioItem key={name} value={name}>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuCheckboxItem icon={<ScanFace />} checked={consent} onCheckedChange={setConsent}>
            AI data processing
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem icon={<LogOut />}>Log out</DropdownMenuItem>
        <DropdownMenuItem icon={<Trash2 />} variant="danger">
          Delete account
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
