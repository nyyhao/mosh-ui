'use client';
import { useState } from 'react';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Menu, X } from '@/components/mosh/icons';
import { IconButton } from '@/components/mosh/icon-button';
import { Logo } from '@/components/mosh/logo';
import { DocsNav } from './DocsNav';
import { DocsSearch, type SearchItem } from './DocsSearch';
import { GroundSwitch, usePreviewGround } from './PreviewGround';
import type { NavGroup } from './registry';
function Wordmark() {
  return (
    <Link
      href="/mosh"
      className="mosh-focus group flex items-center gap-3 rounded-full pr-2"
      aria-label="Mosh UI home"
    >
      <span className="text-[26px] text-white transition-colors group-hover:text-mosh-blush">
        <Logo />
      </span>
      <span aria-hidden className="h-6 w-px rotate-12 bg-mosh-line-strong" />
      <span className="mosh-display whitespace-nowrap text-[19px] leading-none tracking-[-0.01em] text-white">
        Mosh <span className="text-mosh-pink">UI</span>
      </span>
    </Link>
  );
}
export function DocsTopbar({ nav, searchItems }: { nav: NavGroup[]; searchItems: SearchItem[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { ground, setGround } = usePreviewGround();
  return (
    <header className="sticky top-0 z-(--mosh-z-nav) border-b border-mosh-line bg-mosh-ink/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1480px] items-center gap-3 px-3 sm:px-5">
        <DialogPrimitive.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <DialogPrimitive.Trigger asChild>
            <IconButton aria-label="Open navigation" variant="ghost" size="sm" className="lg:hidden">
              <Menu />
            </IconButton>
          </DialogPrimitive.Trigger>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="docs-scrim fixed inset-0 z-(--mosh-z-modal) bg-mosh-ink/70 backdrop-blur-[3px] data-[state=open]:animate-mosh-fade-in" />
            <DialogPrimitive.Content
              data-ground="ink"
              aria-describedby={undefined}
              className="docs-drawer mosh-ground fixed inset-y-0 left-0 z-(--mosh-z-modal) flex w-[min(320px,86vw)] flex-col border-r border-mosh-line font-mosh-body shadow-mosh-sheet outline-none"
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-4">
                <DialogPrimitive.Title className="mosh-display text-[19px] text-white">
                  Mosh <span className="text-mosh-pink">UI</span>
                </DialogPrimitive.Title>
                <DialogPrimitive.Close asChild>
                  <IconButton aria-label="Close navigation" variant="ghost" size="sm">
                    <X />
                  </IconButton>
                </DialogPrimitive.Close>
              </div>
              <div className="mosh-no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-10" data-lenis-prevent>
                <DocsNav nav={nav} onNavigate={() => setMenuOpen(false)} />
              </div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        <Wordmark />

        <div className="ml-auto flex min-w-0 items-center gap-2">
          <DocsSearch
            items={searchItems}
            className="w-10 justify-center px-0 sm:w-[260px] sm:justify-start sm:px-3.5 [&>span]:hidden sm:[&>span]:block"
          />
          <div className="hidden items-center gap-2 border-l border-mosh-line pl-3 md:flex">
            <span className="mosh-kicker text-[9.5px] text-mosh-faint">Preview</span>
            <GroundSwitch
              value={ground ?? 'ink'}
              onChange={setGround}
              label="Ground for every preview"
              size="sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
