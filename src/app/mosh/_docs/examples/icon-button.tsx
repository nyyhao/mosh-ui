'use client';
import { useState } from 'react';
import { Download, Heart, MoreHorizontal, RotateCcw, Share2, Trash2, X } from '@/components/mosh/icons';
import { IconButton } from '@/components/mosh/icon-button';
import { FEED_POSTS } from '@/examples/art';
export function IconButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <IconButton aria-label="More actions">
        <MoreHorizontal />
      </IconButton>
      <IconButton aria-label="Close" variant="ghost">
        <X />
      </IconButton>
      <IconButton aria-label="Regenerate" variant="primary">
        <RotateCcw />
      </IconButton>
      <IconButton aria-label="Share" variant="secondary">
        <Share2 />
      </IconButton>
      <IconButton aria-label="Download" variant="outline">
        <Download />
      </IconButton>
      <IconButton aria-label="Delete photo" variant="danger">
        <Trash2 />
      </IconButton>
    </div>
  );
}
export function IconButtonToggle() {
  const [liked, setLiked] = useState(true);
  return (
    <div className="flex items-center gap-4">
      <IconButton aria-label="Add to favorites" aria-pressed={liked} onClick={() => setLiked((value) => !value)}>
        <Heart className={liked ? 'fill-current' : undefined} />
      </IconButton>
      <span className="text-[14px] font-semibold text-mosh-muted">
        {liked ? 'In favorites' : 'Not in favorites'}
      </span>
    </div>
  );
}
export function IconButtonOverlay() {
  const photo = FEED_POSTS[2];
  return (
    <div className="relative aspect-[4/5] w-[220px] overflow-hidden rounded-[20px]">
      <img src={photo.src} alt={photo.alt} className="size-full object-cover" />
      <div className="absolute right-2.5 top-2.5 flex flex-col gap-2">
        <IconButton aria-label="Photo actions" variant="overlay" size="sm">
          <MoreHorizontal />
        </IconButton>
        <IconButton aria-label="Download photo" variant="overlay" size="sm">
          <Download />
        </IconButton>
      </div>
    </div>
  );
}
export function IconButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <IconButton key={size} aria-label={`More, ${size}`} size={size}>
          <MoreHorizontal />
        </IconButton>
      ))}
    </div>
  );
}
