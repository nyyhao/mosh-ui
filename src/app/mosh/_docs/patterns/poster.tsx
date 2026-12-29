'use client';
import { useId, useState } from 'react';
import { Input } from '@/components/mosh/input';
import { Slider } from '@/components/mosh/slider';
import { Button } from '@/components/mosh/button';
import { SwitchRow } from '@/components/mosh/switch';
import { Ground } from '@/components/mosh/ground';
export function Poster() {
  const [title, setTitle] = useState('Sound check');
  const [angle, setAngle] = useState(-8);
  const [invert, setInvert] = useState(false);
  const id = useId();
  return (
    <div className="mx-auto grid max-w-3xl items-center gap-8 p-5 @2xl:grid-cols-2 @2xl:p-10">
      <Ground
        tone={invert ? 'ink' : 'pink'}
        className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-mosh-xl p-6 ring-1 ring-mosh-fg/15"
      >
        <p className="mosh-kicker absolute top-6 left-6">Studio series / 01</p>
        <div
          className="mosh-display text-center text-[clamp(34px,11cqw,68px)] leading-[0.86] [overflow-wrap:anywhere]"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          {title || 'Untitled'}
        </div>
        <span className="mosh-pen absolute right-6 bottom-6 -rotate-6 text-3xl text-mosh-pen">All ages!</span>
      </Ground>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <label className="mosh-kicker" htmlFor={id}>
            Headline
          </label>
          <Input id={id} value={title} maxLength={20} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <p className="mosh-kicker mb-3">Rotation</p>
          <Slider
            aria-label="Rotation"
            min={-20}
            max={20}
            value={[angle]}
            onValueChange={([next]) => setAngle(next)}
            format={(v) => `${v}°`}
          />
        </div>
        <SwitchRow label="Use ink background" checked={invert} onCheckedChange={setInvert} />
        <Button
          onClick={() => {
            setTitle('Sound check');
            setAngle(-8);
            setInvert(false);
          }}
        >
          Reset poster
        </Button>
      </div>
    </div>
  );
}
