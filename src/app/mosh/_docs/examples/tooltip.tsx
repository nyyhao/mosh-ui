'use client';
import { useState } from 'react';
import { Camera, Clapperboard, Download, Heart, Shuffle, Trash2 } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { IconButton } from '@/components/mosh/icon-button';
import { Tip, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/mosh/tooltip';
export function TooltipToolbar() {
  const [liked, setLiked] = useState(false);
  return (
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label="Photo actions"
        className="flex items-center gap-1.5 rounded-full bg-mosh-fg/6 p-1.5 ring-1 ring-inset ring-mosh-line"
      >
        <Tip label="Download">
          <IconButton aria-label="Download" variant="ghost">
            <Download />
          </IconButton>
        </Tip>
        <Tip label="Remix: new angles">
          <IconButton aria-label="Remix" variant="ghost">
            <Shuffle />
          </IconButton>
        </Tip>
        <Tip label="Make a video">
          <IconButton aria-label="Make a video" variant="ghost">
            <Clapperboard />
          </IconButton>
        </Tip>
        <Tip label={liked ? 'Remove from favorites' : 'Add to favorites'}>
          <IconButton
            aria-label="Favorite"
            aria-pressed={liked}
            variant="ghost"
            onClick={() => setLiked((value) => !value)}
          >
            <Heart className={liked ? 'fill-current' : undefined} />
          </IconButton>
        </Tip>
        <Tip label="Delete">
          <IconButton aria-label="Delete" variant="danger">
            <Trash2 />
          </IconButton>
        </Tip>
      </div>
    </TooltipProvider>
  );
}
const SIDES = ['top', 'right', 'bottom', 'left'] as const;
export function TooltipSides() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {SIDES.map((side) => (
          <Tip key={side} label={`Opens ${side}`} side={side}>
            <Button variant="outline" size="sm" className="capitalize">
              {side}
            </Button>
          </Tip>
        ))}
      </div>
    </TooltipProvider>
  );
}
export function TooltipWithShortcut() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button size="lg" tag="90 cr">
          <Camera />
          Generate
        </Button>
      </TooltipTrigger>
      <TooltipContent shortcut={['⌘', '↵']}>Generate from the prompt field</TooltipContent>
    </Tooltip>
  );
}
