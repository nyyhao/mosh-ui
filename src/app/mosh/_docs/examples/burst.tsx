'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Camera, Check } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import { burst, BurstButton } from '@/components/mosh/burst';
import { Ground } from '@/components/mosh/ground';
import { HERO_WALL } from '@/examples/art';
export function BurstFirstInfluencer() {
  const [created, setCreated] = useState(false);
  const face = HERO_WALL[0][2];
  return (
    <Ground
      tone="paper"
      className="flex w-full max-w-[380px] flex-col items-center rounded-[30px] px-7 pb-7 pt-8 text-center shadow-mosh-float"
    >
      <div className="relative size-28 overflow-hidden rounded-full ring-4 ring-mosh-pink">
        <Image src={face.src} alt={face.alt} fill sizes="112px" className="object-cover" />
      </div>
      <p className="mosh-display mt-5 text-[30px]">Amber Rowe</p>
      {created ? (
        <>
          <Badge variant="pink" size="lg" className="mt-3">
            <Check />
            Ready to shoot
          </Badge>
          <Button variant="soft" size="sm" className="mt-6" onClick={() => setCreated(false)}>
            Start over
          </Button>
        </>
      ) : (
        <>
          <p className="mt-2 text-[14px] text-mosh-muted">Face saved from one photo.</p>
          <BurstButton block size="lg" className="mt-6" onClick={() => setCreated(true)}>
            <Camera />
            Create influencer
          </BurstButton>
        </>
      )}
    </Ground>
  );
}
export function BurstFromClick() {
  return (
    <button
      type="button"
      onClick={(event) => burst(event, { spread: 360, count: 22, power: 0.8 })}
      className="mosh-focus flex h-56 w-full items-center justify-center rounded-[24px] border-2 border-dashed border-mosh-line-strong text-[15px] font-bold text-mosh-muted hover:border-mosh-pink hover:text-mosh-fg"
    >
      Click anywhere in here
    </button>
  );
}
export function BurstOptionsExample() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <BurstButton variant="secondary" burstOptions={{ shapes: ['heart'], count: 14 }}>
        Hearts only
      </BurstButton>
      <BurstButton variant="outline" burstOptions={{ shapes: ['star', 'spark'], spread: 90, power: 1.25 }}>
        Stars, narrow
      </BurstButton>
      <BurstButton burstOptions={{ count: 40, spread: 360, power: 1.3 }}>Big one</BurstButton>
    </div>
  );
}
