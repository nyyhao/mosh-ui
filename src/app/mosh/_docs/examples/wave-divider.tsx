'use client';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { WaveDivider } from '@/components/mosh/wave-divider';
export function WaveBetweenSections() {
  return (
    <div className="overflow-hidden rounded-[24px] ring-1 ring-mosh-line">
      <Ground tone="ink" className="relative px-6 pb-28 pt-10 sm:px-10">
        <p className="mosh-kicker text-mosh-accent-text">How it works</p>
        <h3 className="mosh-display mt-3 text-[36px]">One selfie. Three taps.</h3>
      </Ground>
      <Ground tone="pink" className="relative px-6 pb-28 pt-10 sm:px-10">
        <WaveDivider variant={1} height="72px" />
        <p className="mosh-kicker">What you can make</p>
        <h3 className="mosh-display mt-3 text-[36px]">Posts, carousels and Reels</h3>
      </Ground>
      <Ground tone="paper" className="relative px-6 pb-12 pt-10 sm:px-10">
        <WaveDivider variant={2} height="72px" />
        <p className="mosh-kicker text-mosh-accent-text">Pricing</p>
        <h3 className="mosh-display mt-3 text-[36px]">Plans from $29 a month</h3>
        <Button className="mt-6">See pricing</Button>
      </Ground>
    </div>
  );
}
const SHAPES = [0, 1, 2, 3] as const;
export function WaveShapes() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {SHAPES.map((variant) => (
        <div key={variant} className="overflow-hidden rounded-[20px] ring-1 ring-mosh-line">
          <Ground tone="ink" className="h-20" />
          <Ground tone="white" className="relative flex h-24 items-end px-5 pb-4">
            <WaveDivider variant={variant} height="56px" swell={false} />
            <span className="font-mono text-[12px] text-mosh-faint">variant={variant}</span>
          </Ground>
        </div>
      ))}
    </div>
  );
}
export function WaveColors() {
  return (
    <div className="overflow-hidden rounded-[24px] ring-1 ring-mosh-line">
      <Ground tone="pink" className="h-28" />
      <Ground tone="ink" className="relative px-6 pb-10 pt-8 sm:px-10">
        <WaveDivider variant={3} accent="#ffffff" drift={false} swell={false} />
        <p className="max-w-[40ch] text-[15px] leading-relaxed text-mosh-muted">
          A still wave with a white lip: drift and swell off. For dense pages, or wherever the section above is
          busy.
        </p>
      </Ground>
    </div>
  );
}
