'use client';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
export type TocItem = {
  id: string;
  title: string;
  depth?: 1 | 2;
};
const READ_LINE = 140;
export function OnThisPage({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= READ_LINE) current = item.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);
  return (
    <nav aria-label="On this page">
      <p className="mosh-kicker text-[10px] text-mosh-faint">On this page</p>
      <ul className="mt-4 flex flex-col border-l border-mosh-line">
        {items.map((item) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? 'location' : undefined}
                className={cn(
                  'mosh-focus-inset -ml-px block border-l-2 py-1.5 text-[13px] font-semibold leading-snug transition-colors',
                  item.depth === 2 ? 'pl-6' : 'pl-3.5',
                  current
                    ? 'border-mosh-pink text-white'
                    : 'border-transparent text-mosh-faint hover:text-mosh-muted',
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
