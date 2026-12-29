'use client';
import { useState } from 'react';
import { Camera, FolderOpen, Workflow } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/mosh/tabs';
import { FEED_POSTS } from '@/examples/art';
const LIBRARY = [
  {
    value: 'photos',
    label: 'Photos',
    count: 128,
    photos: FEED_POSTS.slice(0, 3),
    caption: '128 photos from 21 photoshoots',
  },
  {
    value: 'videos',
    label: 'Videos',
    count: 12,
    photos: FEED_POSTS.slice(3, 6),
    caption: '12 clips, 6 to 8 seconds each',
  },
  {
    value: 'favorites',
    label: 'Favorites',
    count: 9,
    photos: FEED_POSTS.slice(1, 4),
    caption: '9 photos you starred',
  },
];
export function TabsLibrary() {
  return (
    <Tabs defaultValue="photos" className="mx-auto w-full max-w-[520px]">
      <TabsList aria-label="Library">
        {LIBRARY.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} count={tab.count}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {LIBRARY.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <div className="grid grid-cols-3 gap-2">
            {tab.photos.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/5] w-full rounded-mosh-md object-cover"
              />
            ))}
          </div>
          <p className="mt-3 text-[13px] font-semibold text-mosh-muted">{tab.caption}</p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
export function TabsSections() {
  return (
    <Tabs defaultValue="studio" variant="underline" className="mx-auto w-full max-w-[560px]">
      <TabsList aria-label="App sections">
        <TabsTrigger value="studio" icon={<Camera />}>
          Studio
        </TabsTrigger>
        <TabsTrigger value="assets" icon={<FolderOpen />}>
          Assets
        </TabsTrigger>
        <TabsTrigger value="workflows" icon={<Workflow />}>
          Workflows
        </TabsTrigger>
      </TabsList>
      <TabsContent value="studio" className="text-[15px] leading-relaxed text-mosh-muted">
        Generate photos and videos of your AI influencer. Pick a mode, set the scene, tap Generate.
      </TabsContent>
      <TabsContent value="assets" className="text-[15px] leading-relaxed text-mosh-muted">
        Every photo, video and face you made or uploaded, in one library you can filter and download.
      </TabsContent>
      <TabsContent value="workflows" className="text-[15px] leading-relaxed text-mosh-muted">
        Chain steps into a flow you can run again: face, scene, six photos, a clip from the best one.
      </TabsContent>
    </Tabs>
  );
}
const MODES = [
  { value: 'posts', label: 'Posts', copy: 'Lifestyle photos for the grid. Six per tap, each in a new scene.' },
  { value: 'selfies', label: 'Selfies', copy: 'Outdoors, city, park, studio. Phone-camera framing.' },
  { value: 'viral', label: 'Viral', copy: 'Trending looks, one tap each.' },
  { value: 'edit', label: 'Edit', copy: 'Change the outfit with one sentence. The rest of the photo stays.' },
  { value: 'inspo', label: 'Inspo', copy: 'Recreate any photo you love with your face in it.' },
  { value: 'video', label: 'Video', copy: 'Any photo becomes a 6 to 8 second clip.' },
  { value: 'remix', label: 'Remix', copy: 'Same outfit, same room, new angles.' },
];
export function TabsOverflow() {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-mosh-lg p-3 ring-1 ring-inset ring-mosh-line">
      <Tabs defaultValue="inspo" size="sm">
        <TabsList aria-label="Mode">
          {MODES.map((mode) => (
            <TabsTrigger key={mode.value} value={mode.value}>
              {mode.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {MODES.map((mode) => (
          <TabsContent
            key={mode.value}
            value={mode.value}
            className="px-1 text-[14px] leading-snug text-mosh-muted"
          >
            {mode.copy}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
export function TabsControlled() {
  const [tab, setTab] = useState('account');
  return (
    <Tabs value={tab} onValueChange={setTab} className="mx-auto w-full max-w-[480px]">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="plan">Plan</TabsTrigger>
        <TabsTrigger value="privacy">Privacy</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="flex flex-col items-start gap-3">
        <p className="text-[15px] leading-relaxed text-mosh-muted">
          You are on Studio: 10,000 credits a month for Posts, Selfies, Viral, Edit and Inspo.
        </p>
        <Button size="sm" onClick={() => setTab('plan')}>
          Compare plans
        </Button>
      </TabsContent>
      <TabsContent value="plan" className="text-[15px] leading-relaxed text-mosh-muted">
        Atelier adds UltraReal selfies, Remix and daily bonus credits for $49 a month.
      </TabsContent>
      <TabsContent value="privacy" className="text-[15px] leading-relaxed text-mosh-muted">
        AI data processing is on. Switch it off from the account menu whenever you like.
      </TabsContent>
    </Tabs>
  );
}
