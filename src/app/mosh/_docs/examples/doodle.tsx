'use client';
import { useState } from 'react';
import { Button } from '@/components/mosh/button';
import { DOODLE_KINDS, Doodle } from '@/components/mosh/doodle';
export function DoodleGallery() {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {DOODLE_KINDS.map((kind) => (
        <li
          key={kind}
          className="flex flex-col items-center gap-2 rounded-[16px] px-2 py-4 text-mosh-doodle ring-1 ring-inset ring-mosh-line"
        >
          <Doodle kind={kind} className="h-10 w-14" stroke={3.5} />
          <span className="font-mono text-[11px] text-mosh-faint">{kind}</span>
        </li>
      ))}
    </ul>
  );
}
export function DoodleDraw() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-8">
      <div key={round} className="flex items-center gap-8 text-mosh-doodle">
        <Doodle kind="heart-barbed" draw="mount" drawDuration={1100} className="size-20" stroke={4} />
        <Doodle kind="arrow-curl" draw="mount" drawDelay={300} className="h-16 w-24" stroke={4} />
        <Doodle kind="star" draw="mount" drawDelay={650} className="size-16" stroke={4} />
      </div>
      <Button size="sm" variant="soft" onClick={() => setRound((value) => value + 1)}>
        Draw again
      </Button>
    </div>
  );
}
export function DoodleFilled() {
  const [round, setRound] = useState(0);
  return (
    <div className="flex flex-col items-center gap-8">
      <div key={round} className="flex items-center gap-6 text-mosh-doodle">
        <Doodle kind="heart" filled draw="mount" className="size-14" stroke={3} />
        <Doodle kind="star" filled draw="mount" drawDelay={200} className="size-14" stroke={3} />
        <Doodle kind="bolt" filled draw="mount" drawDelay={400} className="size-14" stroke={3} />
        <Doodle kind="crown" filled draw="mount" drawDelay={600} className="h-12 w-16" stroke={3} />
      </div>
      <Button size="sm" variant="soft" onClick={() => setRound((value) => value + 1)}>
        Draw again
      </Button>
    </div>
  );
}
