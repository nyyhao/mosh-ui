'use client';
import { Kbd, KbdGroup } from '@/components/mosh/kbd';
export function KbdShortcut() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>↵</Kbd>
      </KbdGroup>
      <Kbd>esc</Kbd>
      <KbdGroup>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>D</Kbd>
      </KbdGroup>
    </div>
  );
}
export function KbdInline() {
  return (
    <p className="max-w-[44ch] text-[15px] leading-relaxed text-mosh-muted">
      Press{' '}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>↵</Kbd>
      </KbdGroup>{' '}
      to generate without leaving the prompt, or <Kbd>esc</Kbd> to close the picker.
    </p>
  );
}
