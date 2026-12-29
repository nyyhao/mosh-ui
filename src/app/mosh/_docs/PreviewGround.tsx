'use client';
import { useCallback, useSyncExternalStore } from 'react';
import { GROUNDS, GROUND_LABEL, type Ground } from '@/components/mosh/lib/tokens';
import { cn } from '@/lib/utils';
const STORAGE_KEY = 'mosh-docs:preview-ground';
const listeners = new Set<() => void>();
let memoryGround: Ground | null = null;
let epoch = 0;
function readGround(): Ground | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (GROUNDS as readonly string[]).includes(stored)) return stored as Ground;
  } catch {}
  return memoryGround;
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}
function writeGround(ground: Ground) {
  memoryGround = ground;
  epoch += 1;
  try {
    window.localStorage.setItem(STORAGE_KEY, ground);
  } catch {}
  listeners.forEach((listener) => listener());
}
export function usePreviewGround() {
  const ground = useSyncExternalStore(subscribe, readGround, () => null);
  const version = useSyncExternalStore(
    subscribe,
    () => epoch,
    () => 0,
  );
  const setGround = useCallback((next: Ground) => writeGround(next), []);
  return { ground, version, setGround };
}
const SWATCH: Record<Ground, string> = {
  ink: 'bg-mosh-ink ring-white/25',
  pink: 'bg-mosh-pink ring-black/10',
  paper: 'bg-mosh-paper ring-black/10',
  white: 'bg-white ring-black/10',
};
export function GroundSwitch({
  value,
  onChange,
  label = 'Preview ground',
  size = 'md',
  className,
}: {
  value: Ground;
  onChange: (ground: Ground) => void;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = GROUNDS.indexOf(value);
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0;
    if (!delta) return;
    event.preventDefault();
    const next = GROUNDS[(index + delta + GROUNDS.length) % GROUNDS.length];
    onChange(next);
    (event.currentTarget.querySelector(`[data-ground-chip="${next}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn('flex items-center gap-1', className)}
    >
      {GROUNDS.map((ground) => {
        const active = ground === value;
        return (
          <button
            key={ground}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={GROUND_LABEL[ground]}
            title={GROUND_LABEL[ground]}
            tabIndex={active ? 0 : -1}
            data-ground-chip={ground}
            onClick={() => onChange(ground)}
            className={cn(
              'mosh-focus mosh-press relative grid shrink-0 place-items-center rounded-full',
              size === 'sm' ? 'size-7' : 'size-8',
              active ? 'bg-mosh-fg/12' : 'hover:bg-mosh-fg/8',
            )}
          >
            <span
              className={cn(
                'block rounded-full ring-1 ring-inset transition-[scale] duration-220 ease-mosh-pop',
                size === 'sm' ? 'size-3.5' : 'size-4',
                SWATCH[ground],
                active ? 'scale-110 outline-2 outline-offset-2 outline-mosh-fg' : 'scale-90',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
