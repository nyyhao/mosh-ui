'use client';
import { useMediaQuery } from '@/components/mosh/lib/hooks';
import { cn } from '@/lib/utils';
export function ReducedMotionStatus() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return (
    <p
      role="status"
      className="flex items-start gap-3 rounded-[20px] bg-mosh-raised p-4 ring-1 ring-inset ring-mosh-raised-line sm:items-center"
    >
      <span
        className={cn(
          'mt-1 size-2.5 shrink-0 rounded-full sm:mt-0',
          reduced ? 'bg-mosh-amber' : 'bg-mosh-pink animate-mosh-pulse',
        )}
        aria-hidden
      />
      <span className="text-[14.5px] leading-snug text-mosh-muted">
        {reduced ? (
          <>
            <span className="font-extrabold text-white">Your device asks for less motion.</span> Every page in
            these docs is running in reduced mode for you right now.
          </>
        ) : (
          <>
            <span className="font-extrabold text-white">Your device allows motion.</span> Turn on Reduce motion in
            your system settings to see the reduced mode.
          </>
        )}
      </span>
    </p>
  );
}
