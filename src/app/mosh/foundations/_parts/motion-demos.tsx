'use client';
import { useState, type ReactNode } from 'react';
import { Pause, Play, RotateCcw } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Doodle } from '@/components/mosh/doodle';
import { useMediaQuery } from '@/components/mosh/lib/hooks';
import { Sticker } from '@/components/mosh/sticker';
import { cn } from '@/lib/utils';
function MoveCard({
  name,
  where,
  code,
  control,
  children,
}: {
  name: string;
  where: string;
  code: string;
  control?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[24px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      <div className="px-5 pt-5">
        <p className="mosh-display text-[26px] text-white">{name}</p>
        <p className="mt-1.5 text-[13px] leading-snug text-mosh-faint">{where}</p>
      </div>
      <div className="flex min-h-[176px] flex-1 items-center justify-center px-5 py-6">{children}</div>
      <div className="flex min-h-[60px] items-center justify-between gap-3 border-t border-mosh-line px-5 py-3">
        <code className="min-w-0 truncate text-[11px]">{code}</code>
        {control}
      </div>
    </article>
  );
}
function ReplayButton({ onClick, label = 'Replay' }: { onClick: () => void; label?: string }) {
  return (
    <Button size="xs" variant="soft" onClick={onClick} className="shrink-0">
      <RotateCcw />
      {label}
    </Button>
  );
}
export function MotionDemos() {
  const [popRound, setPopRound] = useState(0);
  const [drawRound, setDrawRound] = useState(0);
  const [shakeRound, setShakeRound] = useState(0);
  const [wobbling, setWobbling] = useState(true);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return (
    <div className="flex flex-col gap-3">
      {reduced ? (
        <p
          role="status"
          className="rounded-[16px] bg-mosh-warn-soft px-4 py-3 text-[13.5px] font-semibold text-mosh-warn-text"
        >
          Your device asks for less motion, so these demos stay still. That is the reduced-motion behavior working.
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <MoveCard
          name="Press"
          where="Everything pressable. Shrinks on the way down, overshoots on release."
          code="mosh-press"
        >
          <Button size="lg" motion="press">
            Hold me down
          </Button>
        </MoveCard>

        <MoveCard
          name="Lift"
          where="Big calls to action. Rises 2px and tilts on hover; touch screens only press."
          code="mosh-lift"
        >
          <Button size="lg" variant="secondary">
            Hover me
          </Button>
        </MoveCard>

        <MoveCard
          name="Pop"
          where="Things that appear: stickers, menus, toasts. Slapped on, not faded in."
          code="animate-mosh-pop-in"
          control={<ReplayButton onClick={() => setPopRound((round) => round + 1)} />}
        >
          <Sticker key={popRound} motion="pop" size="lg" rotate={-6}>
            Just dropped
          </Sticker>
        </MoveCard>

        <MoveCard
          name="Draw"
          where="Doodles and marks, once, when they scroll into view."
          code={'<Doodle draw />'}
          control={<ReplayButton onClick={() => setDrawRound((round) => round + 1)} />}
        >
          <span key={drawRound} className="flex items-center gap-5 text-mosh-doodle">
            <Doodle kind="arrow-curl" draw="mount" drawDuration={700} stroke={4} className="h-14 w-20" />
            <Doodle
              kind="heart-barbed"
              draw="mount"
              drawDelay={450}
              drawDuration={1000}
              stroke={4}
              className="size-16"
            />
          </span>
        </MoveCard>

        <MoveCard
          name="Wobble"
          where="One thing that wants a look. Stop-motion steps, never a smooth sway."
          code="animate-mosh-wobble"
          control={
            <Button
              size="xs"
              variant="soft"
              aria-pressed={wobbling}
              onClick={() => setWobbling((value) => !value)}
              className="shrink-0"
            >
              {wobbling ? <Pause /> : <Play />}
              {wobbling ? 'Stop' : 'Start'}
            </Button>
          }
        >
          <Sticker motion={wobbling ? 'wobble' : 'none'} tone="white" size="lg" rotate={-4}>
            Look here
          </Sticker>
        </MoveCard>

        <MoveCard
          name="Shake"
          where="A wrong value. Three sideways shakes, then the message says what to do."
          code="animate-mosh-shake"
          control={<ReplayButton label="Wrong code" onClick={() => setShakeRound((round) => round + 1)} />}
        >
          <div className="w-full max-w-[250px]">
            <label htmlFor="motion-shake-code" className="text-[12.5px] font-bold text-mosh-muted">
              Verification code
            </label>
            <input
              key={shakeRound}
              id="motion-shake-code"
              readOnly
              value="4815"
              aria-invalid={shakeRound > 0}
              aria-describedby={shakeRound > 0 ? 'motion-shake-error' : undefined}
              className={cn(
                'mt-1.5 block h-11 w-full rounded-[16px] bg-mosh-field px-4 font-mono text-[16px] font-bold tracking-[0.3em] text-mosh-fg ring-1 ring-inset ring-mosh-field-line outline-none',
                shakeRound > 0 && 'animate-mosh-shake ring-2 ring-mosh-danger-text',
              )}
            />
            <p
              id="motion-shake-error"
              className={cn(
                'mt-1.5 text-[12.5px] font-semibold text-mosh-danger-text',
                shakeRound === 0 && 'invisible',
              )}
            >
              That code expired. We sent a new one.
            </p>
          </div>
        </MoveCard>
      </div>
    </div>
  );
}
