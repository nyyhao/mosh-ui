import type { ReactNode } from 'react';
import { DocsNav } from './DocsNav';
import type { SearchItem } from './DocsSearch';
import { DocsTopbar } from './DocsTopbar';
import { COMPONENT_DOCS, FOUNDATION_DOCS, PATTERN_DOCS, getDocsNav } from './registry';
export function DocsShell({ children }: { children: ReactNode }) {
  const nav = getDocsNav();
  const searchItems: SearchItem[] = [
    {
      title: 'Introduction',
      href: '/mosh',
      group: 'Get started',
      description: 'What Mosh UI is and how to use it',
    },
    ...FOUNDATION_DOCS.map((doc) => ({
      title: doc.name,
      href: `/mosh/foundations/${doc.slug}`,
      group: 'Foundations',
      description: doc.description,
    })),
    ...PATTERN_DOCS.map((doc) => ({
      title: doc.name,
      href: `/mosh/patterns/${doc.slug}`,
      group: 'Patterns',
      description: doc.description,
    })),
    ...COMPONENT_DOCS.map((doc) => ({
      title: doc.name,
      href: `/mosh/components/${doc.slug}`,
      group: doc.category,
      description: doc.description,
    })),
  ];
  return (
    <div data-ground="ink" className="mosh-docs mosh-ground min-h-dvh font-mosh-body antialiased">
      <a
        href="#docs-main"
        className="mosh-focus sr-only z-(--mosh-z-toast) rounded-full bg-mosh-pink px-4 py-2 text-[13px] font-extrabold text-mosh-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <DocsTopbar nav={nav} searchItems={searchItems} />
      <div className="mx-auto flex w-full max-w-[1480px]">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[260px] shrink-0 border-r border-mosh-line lg:block">
          <div className="mosh-no-scrollbar h-full overflow-y-auto px-3 pb-12 pt-7" data-lenis-prevent>
            <DocsNav nav={nav} />
          </div>
        </aside>
        <main id="docs-main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
