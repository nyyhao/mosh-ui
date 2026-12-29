'use client';
import { useEffect, useState } from 'react';
import { RotateCcw } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Progress, ProgressRing } from '@/components/mosh/progress';
export function ProgressRender() {
  const [done, setDone] = useState(1);
  const [run, setRun] = useState(0);
  const total = 6;
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDone((value) => (value >= total ? value : value + 1));
    }, 1100);
    return () => window.clearInterval(timer);
  }, [run]);
  const finished = done >= total;
  return (
    <div className="flex w-full max-w-[520px] flex-col gap-4">
      <Progress
        label={finished ? 'Beach day carousel is ready' : 'Rendering 6 photos'}
        value={done}
        max={total}
        striped={!finished}
        showValue={(value, max) => `${value} of ${max}`}
        getValueLabel={(value, max) => `${value} of ${max} photos`}
      />
      <Button
        size="sm"
        variant="soft"
        className="self-start"
        disabled={!finished}
        onClick={() => {
          setDone(0);
          setRun((value) => value + 1);
        }}
      >
        <RotateCcw />
        Render again
      </Button>
    </div>
  );
}
export function ProgressVariants() {
  return (
    <div className="flex w-full max-w-[520px] flex-col gap-6">
      <Progress size="sm" value={30} label="Small" showValue />
      <Progress size="md" value={55} label="Medium" showValue />
      <Progress size="lg" value={80} label="Large" showValue />
      <Progress size="lg" value={64} striped label="Striped: working now" showValue />
      <Progress label="Indeterminate: checking the face in your photo" />
    </div>
  );
}
export function ProgressCredits() {
  const used = 7240;
  const monthly = 10000;
  return (
    <div className="w-full max-w-[520px] rounded-mosh-lg bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
      <Progress
        value={used}
        max={monthly}
        label="Credits used this month"
        showValue={(value, max) => `${value.toLocaleString('en-US')} / ${max.toLocaleString('en-US')}`}
        getValueLabel={(value, max) => `${value} of ${max} credits used`}
      />
      <p className="mt-3 text-[13px] font-semibold text-mosh-muted">2,760 left until your plan renews.</p>
    </div>
  );
}
export function ProgressRings() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <ProgressRing size="sm" value={25} aria-label="Upload" />
      <ProgressRing size="md" value={68} aria-label="Credits used" />
      <ProgressRing size="lg" value={4} max={6} aria-label="Photos rendered">
        4<span className="text-[0.55em] text-mosh-muted">/6</span>
      </ProgressRing>
      <ProgressRing size="xl" value={100} aria-label="Carousel" />
      <ProgressRing size="md" aria-label="Waiting in the queue" />
    </div>
  );
}
