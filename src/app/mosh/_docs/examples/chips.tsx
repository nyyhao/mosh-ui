'use client';
import { useState } from 'react';
import { Heart, Image as ImageIcon, TriangleAlert, Video } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Chip, ChipGroup, ChipGroupItem, TagChip } from '@/components/mosh/chips';
export function ChipsFilters() {
  const [filters, setFilters] = useState<string[]>(['photos']);
  return (
    <div className="flex flex-col items-start gap-4">
      <ChipGroup type="multiple" value={filters} onValueChange={setFilters} aria-label="Show">
        <ChipGroupItem value="photos" icon={<ImageIcon />} count={128}>
          Photos
        </ChipGroupItem>
        <ChipGroupItem value="videos" icon={<Video />} count={12}>
          Videos
        </ChipGroupItem>
        <ChipGroupItem value="favorites" icon={<Heart />} count={9}>
          Favorites
        </ChipGroupItem>
        <ChipGroupItem value="failed" icon={<TriangleAlert />} count={3}>
          Failed
        </ChipGroupItem>
      </ChipGroup>
      <p className="text-[13px] font-semibold text-mosh-faint">
        {filters.length ? `Showing ${filters.join(', ')}` : 'Showing everything'}
      </p>
    </div>
  );
}
const SCENES = ['All scenes', 'Beach', 'Café', 'Gym', 'Night out', 'Home', 'Travel', 'Car', 'Mirror'];
export function ChipsSingleScroll() {
  const [scene, setScene] = useState('All scenes');
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <ChipGroup
        type="single"
        scroll
        value={scene}
        onValueChange={(next) => {
          if (next) setScene(next);
        }}
        aria-label="Scene"
      >
        {SCENES.map((name) => (
          <ChipGroupItem key={name} value={name} size="sm">
            {name}
          </ChipGroupItem>
        ))}
      </ChipGroup>
    </div>
  );
}
export function ChipsToggle() {
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip icon={<Heart />} pressed={favoritesOnly} onPressedChange={setFavoritesOnly}>
        Favorites only
      </Chip>
      <Chip defaultPressed>Hide failed</Chip>
      <Chip disabled>Videos</Chip>
    </div>
  );
}
const STARTING_TAGS = ['golden hour', 'denim jacket', 'city rooftop', 'film grain'];
export function ChipsTags() {
  const [tags, setTags] = useState(STARTING_TAGS);
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-col items-start gap-4">
      <div className="flex flex-wrap gap-2" aria-label="Prompt tags" role="list">
        {tags.map((tag) => (
          <span role="listitem" key={tag}>
            <TagChip onRemove={() => setTags((prev) => prev.filter((item) => item !== tag))}>{tag}</TagChip>
          </span>
        ))}
        {tags.length === 0 ? (
          <p className="text-[13px] font-semibold text-mosh-faint">No tags. The prompt runs as written.</p>
        ) : null}
      </div>
      <Button
        size="xs"
        variant="soft"
        onClick={() => setTags(STARTING_TAGS)}
        disabled={tags.length === STARTING_TAGS.length}
      >
        Put them back
      </Button>
    </div>
  );
}
