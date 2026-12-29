'use client';
import { useState } from 'react';
import { Bell, Camera, FolderOpen, Plus, UserRound, Workflow } from '@/components/mosh/icons';
import { Logo } from '@/components/mosh/logo';
import { TabBar, TabBarAction, TabBarItem } from '@/components/mosh/tab-bar';
import { FEED_POSTS } from '@/examples/art';
export function TabBarPhone() {
  const [tab, setTab] = useState('studio');
  return (
    <div className="relative flex h-[620px] w-[340px] max-w-full flex-col overflow-hidden rounded-[44px] bg-mosh-bg ring-[6px] ring-mosh-fg/10">
      <header className="flex h-14 shrink-0 items-center justify-between px-5 pt-2">
        <Logo className="text-[26px] text-mosh-fg" heart="var(--mosh-accent-text)" />
        <span className="rounded-full bg-mosh-fg/8 px-3 py-1.5 text-[12px] font-extrabold tabular-nums text-mosh-fg">
          10,000 cr
        </span>
      </header>
      <div
        className="mosh-no-scrollbar grid flex-1 grid-cols-2 content-start gap-2 overflow-y-auto px-3 pb-4"
        data-lenis-prevent
      >
        {FEED_POSTS.slice(0, 6).map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className="aspect-[4/5] w-full rounded-mosh-md object-cover"
          />
        ))}
      </div>
      <TabBar position="static" aria-label="App">
        <TabBarItem icon={<Camera />} label="Studio" active={tab === 'studio'} onClick={() => setTab('studio')} />
        <TabBarItem
          icon={<FolderOpen />}
          label="Assets"
          active={tab === 'assets'}
          onClick={() => setTab('assets')}
        />
        <TabBarAction icon={<Plus />} label="Create" onClick={() => setTab('studio')} />
        <TabBarItem
          icon={<Workflow />}
          label="Workflows"
          active={tab === 'workflows'}
          onClick={() => setTab('workflows')}
        />
        <TabBarItem icon={<UserRound />} label="You" active={tab === 'you'} onClick={() => setTab('you')} />
      </TabBar>
    </div>
  );
}
export function TabBarBadges() {
  const [tab, setTab] = useState('assets');
  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-mosh-xl ring-1 ring-inset ring-mosh-line">
      <TabBar position="static" aria-label="App">
        <TabBarItem icon={<Camera />} label="Studio" active={tab === 'studio'} onClick={() => setTab('studio')} />
        <TabBarItem
          icon={<FolderOpen />}
          label="Assets"
          badge={6}
          active={tab === 'assets'}
          onClick={() => setTab('assets')}
        />
        <TabBarItem
          icon={<Bell />}
          label="Alerts"
          badge={2}
          active={tab === 'alerts'}
          onClick={() => setTab('alerts')}
        />
        <TabBarItem icon={<UserRound />} label="You" active={tab === 'you'} onClick={() => setTab('you')} />
      </TabBar>
    </div>
  );
}
