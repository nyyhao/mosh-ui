'use client';
import { useRef, useState } from 'react';
import { Download, Heart, MoreHorizontal, RotateCcw } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import { IconButton } from '@/components/mosh/icon-button';
import { MediaTile } from '@/components/mosh/media-tile';
import { FEED_POSTS, MAKE } from '@/examples/art';
export function MediaTileStates() {
  const [retrying, setRetrying] = useState(false);
  const timer = useRef<number | null>(null);
  const retry = () => {
    setRetrying(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setRetrying(false), 2600);
  };
  const photo = FEED_POSTS[0];
  return (
    <div className="grid w-full max-w-[760px] grid-cols-2 gap-3 sm:grid-cols-4">
      <MediaTile status="loading" progress="2 of 6" />
      <MediaTile status="saving" />
      <MediaTile
        status={retrying ? 'loading' : 'failed'}
        failedAction={
          <Button size="xs" variant="soft" onClick={retry}>
            <RotateCcw />
            Retry
          </Button>
        }
      />
      <MediaTile src={photo.src} alt={photo.alt} />
    </div>
  );
}
export function MediaTileGrid() {
  const photos = FEED_POSTS.slice(0, 6);
  const [opened, setOpened] = useState<string | null>(null);
  const [liked, setLiked] = useState<string[]>([photos[1].src]);
  const toggleLike = (src: string) =>
    setLiked((current) => (current.includes(src) ? current.filter((item) => item !== src) : [...current, src]));
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-4">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {photos.map((photo, index) => {
          const isLiked = liked.includes(photo.src);
          return (
            <MediaTile
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              appear
              appearIndex={index}
              onOpen={() => setOpened(photo.alt)}
              topEnd={
                <>
                  <IconButton
                    aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
                    aria-pressed={isLiked}
                    variant="overlay"
                    size="xs"
                    onClick={() => toggleLike(photo.src)}
                  >
                    <Heart className={isLiked ? 'fill-current' : undefined} />
                  </IconButton>
                  <IconButton aria-label="Photo actions" variant="overlay" size="xs">
                    <MoreHorizontal />
                  </IconButton>
                </>
              }
            />
          );
        })}
      </div>
      <p role="status" className="text-[13px] font-semibold text-mosh-faint">
        {opened ? `Opened: ${opened.replace('', '')}` : 'Click a photo to open it. Actions show on hover.'}
      </p>
    </div>
  );
}
export function MediaTileSelect() {
  const photos = FEED_POSTS.slice(2, 8);
  const [selected, setSelected] = useState<string[]>([photos[1].src, photos[4].src]);
  const setPicked = (src: string, picked: boolean) =>
    setSelected((current) => (picked ? [...current, src] : current.filter((item) => item !== src)));
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-4">
      <div className="flex min-h-9 items-center justify-between gap-3">
        <p aria-live="polite" className="text-[14px] font-bold text-mosh-fg">
          {selected.length ? `${selected.length} selected` : 'Pick photos to download'}
        </p>
        <Button size="sm" disabled={selected.length === 0}>
          <Download />
          Download{selected.length ? ` ${selected.length}` : ''}
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {photos.map((photo) => (
          <MediaTile
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aspect="4/5"
            selectable
            selected={selected.includes(photo.src)}
            onSelectedChange={(picked) => setPicked(photo.src, picked)}
          />
        ))}
      </div>
    </div>
  );
}
export function MediaTileCaption() {
  return (
    <div className="grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-2">
      <MediaTile
        src={MAKE.posts.src}
        alt={MAKE.posts.alt}
        aspect="4/5"
        radius="xl"
        caption={{ title: 'Posts', dek: 'Abstract studies in a series of six.' }}
        topStart={<Badge variant="pink">Series 01</Badge>}
      />
      <MediaTile
        src={MAKE.cover.src}
        alt={MAKE.cover.alt}
        aspect="4/5"
        radius="xl"
        caption={{ title: 'Posters', dek: 'Bold shapes and contrasting colors.' }}
        topStart={<Badge variant="solid">Print</Badge>}
      />
    </div>
  );
}
const ASPECTS = ['9/16', '4/5', '1/1', '16/9'] as const;
export function MediaTileAspects() {
  return (
    <div className="flex w-full flex-wrap items-end justify-center gap-4">
      {ASPECTS.map((aspect, index) => (
        <figure key={aspect} className="flex flex-col items-center gap-2">
          <MediaTile
            src={FEED_POSTS[index + 3].src}
            alt={FEED_POSTS[index + 3].alt}
            aspect={aspect}
            className={aspect === '16/9' ? 'w-56' : 'w-32'}
          />
          <figcaption className="font-mono text-[12px] text-mosh-faint">{aspect}</figcaption>
        </figure>
      ))}
    </div>
  );
}
