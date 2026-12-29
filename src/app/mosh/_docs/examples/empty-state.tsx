'use client';
import { useState } from 'react';
import { LayoutGrid, Upload } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { EmptyState } from '@/components/mosh/empty-state';
export function EmptyLibrary() {
  return (
    <EmptyState
      variant="dashed"
      doodle="heart-barbed"
      title="No influencers yet"
      description="Upload one clear photo of a face. Every shoot in the studio is built around it."
      actions={
        <>
          <Button size="lg">
            <Upload />
            Pick a cover
          </Button>
          <Button size="lg" variant="outline">
            <LayoutGrid />
            Browse templates
          </Button>
        </>
      }
    />
  );
}
export function EmptyFirstShoot() {
  return (
    <EmptyState
      doodle="arrow-curl"
      title="Your first shoot goes here"
      description="Pick a mode in the composer and press Generate. Six photos land in about two minutes."
    />
  );
}
export function EmptySearch() {
  const [query, setQuery] = useState('yacht at night');
  return query ? (
    <EmptyState
      doodle="swirl"
      title={`Nothing for “${query}”`}
      description="No photos match that search. Try a scene, an outfit or a mode."
      actions={
        <Button variant="soft" onClick={() => setQuery('')}>
          Clear search
        </Button>
      }
    />
  ) : (
    <div className="flex flex-col items-center gap-3 py-10">
      <p className="text-[14px] font-semibold text-mosh-muted">Search cleared: 214 photos.</p>
      <Button size="sm" variant="ghost" onClick={() => setQuery('yacht at night')}>
        Show the empty state again
      </Button>
    </div>
  );
}
export function EmptyInPanel() {
  return (
    <aside className="w-[290px] rounded-mosh-lg bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      <p className="mosh-kicker border-b border-mosh-line px-5 py-4 text-[10.5px] text-mosh-faint">Favorites</p>
      <EmptyState
        size="sm"
        doodle="star"
        title="No favorites"
        description="Tap the heart on any photo to keep it here."
        actions={
          <Button size="sm" variant="soft">
            Open library
          </Button>
        }
      />
    </aside>
  );
}
