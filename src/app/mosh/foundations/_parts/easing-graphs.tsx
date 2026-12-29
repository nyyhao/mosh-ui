'use client';
import { useCallback, useEffect, useRef } from 'react';
import { Hourglass, Play } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { IconButton } from '@/components/mosh/icon-button';
import { useInView, useMediaQuery } from '@/components/mosh/lib/hooks';
import { easingPath, type Curve } from './curves';
const W = 300;
const H = 140;
const PAD_Y = 28;
const RANGE: [number, number] = [-0.12, 1.34];
const yOf = (value: number) => PAD_Y + (H - ((value - RANGE[0]) / (RANGE[1] - RANGE[0])) * H);
function utilityFor(token: string) {
  return token.startsWith('mosh-ease-') ? `ease-mosh-${token.slice('mosh-ease-'.length)}` : `ease-${token}`;
}
function Graph({ curve }: { curve: Curve }) {
  const plot = useRef<HTMLDivElement | null>(null);
  const dotX = useRef<HTMLSpanElement | null>(null);
  const dotY = useRef<HTMLSpanElement | null>(null);
  const chip = useRef<HTMLSpanElement | null>(null);
  const track = useRef<HTMLDivElement | null>(null);
  const [viewRef, inView] = useInView<HTMLElement>({ threshold: 0.5 });
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const played = useRef(false);
  const play = useCallback(
    (slow: boolean) => {
      if (!plot.current || !dotX.current || !dotY.current || !chip.current || !track.current) return;
      const duration = reduced ? 1 : Math.max(curve.duration, 120) * (slow ? 4 : 1);
      const width = plot.current.clientWidth;
      const travel = track.current.clientWidth - chip.current.offsetWidth - 8;
      const rise = yOf(0) - yOf(1);
      const timing = { duration, fill: 'forwards' as const };
      dotX.current.animate([{ translate: '0 0' }, { translate: `${width}px 0` }], { ...timing, easing: 'linear' });
      dotY.current.animate([{ translate: '0 0' }, { translate: `0 ${-rise}px` }], {
        ...timing,
        easing: curve.easing,
      });
      chip.current.animate([{ translate: '0 0' }, { translate: `${travel}px 0` }], {
        ...timing,
        easing: curve.easing,
      });
    },
    [curve.duration, curve.easing, reduced],
  );
  useEffect(() => {
    if (!inView || played.current) return;
    played.current = true;
    play(false);
  }, [inView, play]);
  return (
    <figure
      ref={viewRef}
      className="flex flex-col overflow-hidden rounded-[24px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line"
    >
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <div className="min-w-0">
          <p className="font-mono text-[14px] font-bold text-white">{curve.label}</p>
          <p className="mt-1 text-[12.5px] leading-snug text-mosh-faint">{curve.use}</p>
        </div>
        <span className="shrink-0 rounded-full bg-mosh-fg/8 px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums text-mosh-muted">
          {curve.duration}ms
        </span>
      </div>

      <div className="px-5 pt-3">
        <div ref={plot} className="relative w-full" style={{ height: H + PAD_Y * 2 }}>
          <svg
            viewBox={`0 0 ${W} ${H + PAD_Y * 2}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden
          >
            {[0, 1].map((value) => (
              <line
                key={value}
                x1={0}
                x2={W}
                y1={yOf(value)}
                y2={yOf(value)}
                stroke="var(--mosh-line-strong)"
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <path
              d={easingPath(curve.easing, W, H, RANGE)}
              transform={`translate(0 ${PAD_Y})`}
              fill="none"
              stroke="var(--mosh-pink)"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <span
            aria-hidden
            className="absolute left-0 -translate-y-full pb-1 font-mono text-[10px] font-semibold text-mosh-faint"
            style={{ top: yOf(1) }}
          >
            1
          </span>
          <span
            aria-hidden
            className="absolute right-0 pt-1 font-mono text-[10px] font-semibold text-mosh-faint"
            style={{ top: yOf(0) }}
          >
            0
          </span>
          <span ref={dotX} aria-hidden className="absolute left-0 block" style={{ top: yOf(0) }}>
            <span
              ref={dotY}
              className="absolute -left-[7px] -top-[7px] block size-3.5 rounded-full bg-white shadow-[0_0_0_4px_rgb(255_45_155/0.4)]"
            />
          </span>
        </div>
      </div>

      <div ref={track} aria-hidden className="relative mx-5 mt-3 h-9 rounded-full bg-mosh-fg/6">
        <span ref={chip} className="absolute left-1 top-1 block h-7 w-12 rounded-full bg-mosh-pink" />
      </div>

      <figcaption className="mt-auto flex items-center justify-between gap-2 px-5 pb-5 pt-4">
        <code className="min-w-0 truncate text-[11px]">{utilityFor(curve.token)}</code>
        <span className="flex shrink-0 items-center gap-1.5">
          <IconButton
            size="xs"
            variant="ghost"
            aria-label={`Play ${curve.label} four times slower`}
            onClick={() => play(true)}
          >
            <Hourglass />
          </IconButton>
          <Button size="xs" variant="soft" onClick={() => play(false)}>
            <Play />
            Replay
          </Button>
        </span>
      </figcaption>
    </figure>
  );
}
export function EasingGraphs({ curves }: { curves: Curve[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {curves.map((curve) => (
        <Graph key={curve.token} curve={curve} />
      ))}
    </div>
  );
}
