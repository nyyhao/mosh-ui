'use client';
import { Ground } from '@/components/mosh/ground';
import { Logo, LogoMark } from '@/components/mosh/logo';
export function LogoOnGrounds() {
  return (
    <div className="grid overflow-hidden rounded-[22px] ring-1 ring-mosh-line sm:grid-cols-2">
      <Ground tone="ink" className="flex h-40 items-center justify-center">
        <Logo className="text-[56px] text-white" />
      </Ground>
      <Ground tone="pink" className="flex h-40 items-center justify-center">
        <Logo className="text-[56px] text-white" heart="#0a0a0a" />
      </Ground>
      <Ground tone="paper" className="flex h-40 items-center justify-center">
        <Logo className="text-[56px] text-mosh-ink" />
      </Ground>
      <Ground tone="white" className="flex h-40 items-center justify-center">
        <Logo className="text-[56px] text-mosh-ink" />
      </Ground>
    </div>
  );
}
export function LogoMarks() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      <LogoMark className="size-20" />
      <LogoMark className="size-20" tile="#0a0a0a" />
      <LogoMark className="size-14" tile="#ff2d9b" heart="#0a0a0a" />
      <LogoMark className="size-10" tile="#fff5fa" />
    </div>
  );
}
