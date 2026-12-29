'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { NavGroup } from './registry';
export function DocsNav({ nav, onNavigate }: { nav: NavGroup[]; onNavigate?: () => void }) {
  const pathname = usePathname() ?? '';
  return (
    <nav aria-label="Mosh UI docs" className="flex flex-col gap-6">
      {nav.map((group) => (
        <div key={group.title}>
          <p className="mosh-kicker mb-2 flex items-center justify-between px-3.5 text-[10px] text-mosh-faint">
            <span>{group.title}</span>
            {group.items.length > 2 ? (
              <span className="tabular-nums tracking-normal">{group.items.length}</span>
            ) : null}
          </p>
          <ul className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'mosh-focus-inset mosh-press flex h-9 items-center justify-between gap-2 rounded-full px-3.5 text-[13.5px] font-bold',
                      active
                        ? 'bg-mosh-pink text-mosh-ink'
                        : 'text-mosh-muted hover:bg-mosh-fg/7 hover:text-mosh-fg',
                    )}
                  >
                    <span className="truncate">{item.title}</span>
                    {item.status ? (
                      <span
                        className={cn(
                          'rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.08em]',
                          active ? 'bg-mosh-ink text-mosh-pink' : 'bg-mosh-pink/15 text-mosh-pink',
                        )}
                      >
                        {item.status}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
