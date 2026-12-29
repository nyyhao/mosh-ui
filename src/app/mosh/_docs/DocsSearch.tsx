'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowRight, Search } from '@/components/mosh/icons';
import { Kbd, KbdGroup } from '@/components/mosh/kbd';
import { cn } from '@/lib/utils';
export type SearchItem = {
  title: string;
  href: string;
  group: string;
  description?: string;
};
function rank(item: SearchItem, query: string) {
  const title = item.title.toLowerCase();
  if (!query) return 1;
  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (item.group.toLowerCase().includes(query)) return 30;
  if (item.description?.toLowerCase().includes(query)) return 20;
  return 0;
}
export function DocsSearch({ items, className }: { items: SearchItem[]; className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement | null>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (event.key === '/' && !typing) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .map((item) => ({ item, score: rank(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item)
      .slice(0, 40);
  }, [items, query]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);
  const go = (item: SearchItem | undefined) => {
    if (!item) return;
    setOpen(false);
    setQuery('');
    router.push(item.href);
  };
  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className={cn(
            'mosh-focus mosh-press flex h-10 items-center gap-2.5 rounded-full bg-mosh-fg/8 pl-3.5 pr-2 text-left text-[13px] font-semibold text-mosh-faint ring-1 ring-inset ring-mosh-line hover:bg-mosh-fg/12 hover:text-mosh-muted',
            className,
          )}
        >
          <Search className="size-4 shrink-0" />
          <span className="min-w-0 flex-1 truncate">Search components</span>
          <KbdGroup className="hidden sm:inline-flex">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="docs-scrim fixed inset-0 z-(--mosh-z-modal) bg-mosh-ink/70 backdrop-blur-[3px] data-[state=open]:animate-mosh-fade-in" />
        <DialogPrimitive.Content
          data-ground="paper"
          aria-describedby={undefined}
          className="docs-search mosh-ground fixed left-1/2 top-[max(12vh,16px)] z-(--mosh-z-modal) flex max-h-[min(560px,76vh)] w-[calc(100%-24px)] max-w-[600px] -translate-x-1/2 flex-col overflow-hidden rounded-[26px] font-mosh-body shadow-mosh-sheet outline-none data-[state=open]:animate-mosh-pop-in"
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setActive((value) => Math.min(results.length - 1, value + 1));
            } else if (event.key === 'ArrowUp') {
              event.preventDefault();
              setActive((value) => Math.max(0, value - 1));
            } else if (event.key === 'Enter') {
              event.preventDefault();
              go(results[active]);
            }
          }}
        >
          <DialogPrimitive.Title className="sr-only">Search the docs</DialogPrimitive.Title>
          <div className="flex items-center gap-3 border-b border-mosh-line px-5">
            <Search className="size-5 shrink-0 text-mosh-faint" />
            <input
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              placeholder="Button, dialog, grounds…"
              aria-label="Search"
              aria-controls="mosh-docs-search-results"
              aria-activedescendant={results[active] ? `mosh-docs-search-${active}` : undefined}
              className="h-16 min-w-0 flex-1 bg-transparent text-[17px] font-semibold text-mosh-fg placeholder:text-mosh-faint focus:outline-none"
            />
            <Kbd className="hidden sm:inline-flex">esc</Kbd>
          </div>
          <ul
            ref={listRef}
            id="mosh-docs-search-results"
            role="listbox"
            aria-label="Results"
            className="mosh-scroll overflow-y-auto p-2"
            data-lenis-prevent
          >
            {results.length === 0 ? (
              <li className="px-4 py-10 text-center text-[14px] font-semibold text-mosh-faint">
                Nothing called “{query}”.
              </li>
            ) : (
              results.map((item, index) => (
                <li
                  key={item.href}
                  id={`mosh-docs-search-${index}`}
                  role="option"
                  aria-selected={index === active}
                  data-index={index}
                  onMouseMove={() => setActive(index)}
                  onClick={() => go(item)}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-[14px] px-3.5 py-2.5',
                    index === active ? 'bg-mosh-ink text-white' : 'text-mosh-fg',
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14.5px] font-extrabold">{item.title}</span>
                    {item.description ? (
                      <span
                        className={cn(
                          'mt-0.5 block truncate text-[12.5px]',
                          index === active ? 'text-white/60' : 'text-mosh-faint',
                        )}
                      >
                        {item.description}
                      </span>
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      'shrink-0 text-[10px] font-extrabold uppercase tracking-[0.1em]',
                      index === active ? 'text-mosh-pink' : 'text-mosh-faint',
                    )}
                  >
                    {item.group}
                  </span>
                  <ArrowRight
                    className={cn('size-4 shrink-0', index === active ? 'text-mosh-pink' : 'opacity-0')}
                  />
                </li>
              ))
            )}
          </ul>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
