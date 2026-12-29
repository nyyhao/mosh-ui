'use client';
import { Spinner } from '@/components/mosh/spinner';
export function SpinnerSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-mosh-fg">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" label="Loading" className="text-mosh-accent-text" />
    </div>
  );
}
export function SpinnerHeart() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Spinner variant="heart" size="xl" label="Rendering" className="text-mosh-accent-text" />
      <Spinner variant="heart" size="lg" className="text-mosh-fg" />
      <Spinner variant="heart" size="md" className="text-mosh-fg" />
    </div>
  );
}
export function SpinnerWithText() {
  return (
    <div className="flex flex-col gap-4">
      <p role="status" className="flex items-center gap-2.5 text-[14px] font-semibold text-mosh-muted">
        <Spinner size="sm" className="text-mosh-accent-text" />
        Uploading 3 photos…
      </p>
      <p role="status" className="flex items-center gap-2.5 text-[14px] font-semibold text-mosh-muted">
        <Spinner variant="heart" size="sm" className="text-mosh-accent-text" />
        Checking the face in your photo
      </p>
    </div>
  );
}
