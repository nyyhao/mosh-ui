'use client';
import { useState } from 'react';
import { Button } from '@/components/mosh/button';
import { Skeleton, SkeletonAvatar, SkeletonText, SkeletonTile } from '@/components/mosh/skeleton';
import { FEED_POSTS } from '@/examples/art';
export function SkeletonGrid() {
  return (
    <div aria-busy="true" className="w-full max-w-[640px]">
      <span className="sr-only">Generating 6 photos…</span>
      <div className="mb-4 flex items-center justify-between gap-4">
        <SkeletonText lines={1} size="lg" className="max-w-[220px]" />
        <Skeleton radius="full" className="h-9 w-28" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <SkeletonTile key={index} aspect="4 / 5" />
        ))}
      </div>
    </div>
  );
}
export function SkeletonSwap() {
  const [loading, setLoading] = useState(true);
  const photos = FEED_POSTS.slice(0, 6);
  return (
    <div className="flex w-full max-w-[640px] flex-col gap-4">
      <Button size="sm" variant="soft" className="self-start" onClick={() => setLoading((value) => !value)}>
        {loading ? 'Show the photos' : 'Show the skeleton'}
      </Button>
      <div aria-busy={loading} className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {loading ? <span className="sr-only">Loading photos…</span> : null}
        {photos.map((photo) =>
          loading ? (
            <SkeletonTile key={photo.src} aspect="4 / 5" />
          ) : (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="aspect-[4/5] w-full animate-mosh-fade-in rounded-mosh-lg object-cover"
            />
          ),
        )}
      </div>
    </div>
  );
}
export function SkeletonList() {
  return (
    <div aria-busy="true" className="w-full max-w-[460px]">
      <span className="sr-only">Loading conversations…</span>
      <ul className="divide-y divide-mosh-line rounded-mosh-lg bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
        {Array.from({ length: 3 }, (_, index) => (
          <li key={index} className="flex items-center gap-3 px-4 py-3.5">
            <SkeletonAvatar shape="squircle" />
            <SkeletonText lines={2} size="sm" className="flex-1" />
            <Skeleton radius="full" className="h-6 w-14 shrink-0" />
          </li>
        ))}
      </ul>
    </div>
  );
}
export function SkeletonCalm() {
  return (
    <div
      aria-busy="true"
      className="w-[300px] rounded-mosh-xl bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line"
    >
      <span className="sr-only">Loading profile…</span>
      <div className="flex items-center gap-3">
        <SkeletonAvatar size="lg" calm />
        <SkeletonText lines={2} calm className="flex-1" />
      </div>
      <Skeleton calm radius="lg" className="mt-5 h-32 w-full" />
      <SkeletonText lines={3} size="sm" calm className="mt-5" />
    </div>
  );
}
