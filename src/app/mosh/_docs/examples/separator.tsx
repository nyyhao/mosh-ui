'use client';
import { Download, Heart, Share2, Trash2 } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { IconButton } from '@/components/mosh/icon-button';
import { Separator } from '@/components/mosh/separator';
export function SeparatorBasics() {
  return (
    <div className="flex w-[520px] max-w-full flex-col gap-8">
      <div>
        <p className="text-[16px] font-extrabold text-mosh-fg">Beach day carousel</p>
        <p className="mt-1 text-[14px] text-mosh-muted">Six photos, rendered with UltraReal.</p>
        <Separator className="my-5" />
        <p className="text-[14px] text-mosh-muted">Saved to your library and ready to post.</p>
      </div>
      <div className="flex h-11 items-center gap-2 self-start rounded-full bg-mosh-raised px-2 ring-1 ring-inset ring-mosh-raised-line">
        <IconButton aria-label="Add to favorites" variant="ghost" size="sm">
          <Heart />
        </IconButton>
        <IconButton aria-label="Share" variant="ghost" size="sm">
          <Share2 />
        </IconButton>
        <Separator orientation="vertical" className="my-2.5" />
        <IconButton aria-label="Download" variant="ghost" size="sm">
          <Download />
        </IconButton>
        <Separator orientation="vertical" className="my-2.5" />
        <IconButton aria-label="Delete photo" variant="danger" size="sm">
          <Trash2 />
        </IconButton>
      </div>
    </div>
  );
}
export function SeparatorScribble() {
  return (
    <div className="flex w-[420px] max-w-full flex-col gap-5 text-center">
      <p className="mosh-display text-[30px] text-mosh-fg">Every plan</p>
      <p className="text-[15px] text-mosh-muted">
        Posts, Selfies, Viral, Edit and Inspo. Video up to 4K. Commercial use.
      </p>
      <Separator variant="scribble" className="mx-auto w-24" />
      <p className="mosh-display text-[30px] text-mosh-fg">Atelier and up</p>
      <p className="text-[15px] text-mosh-muted">UltraReal, Remix and daily bonus credits.</p>
    </div>
  );
}
export function SeparatorLabel() {
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-3">
      <Button variant="secondary" block>
        Continue with Google
      </Button>
      <Button variant="secondary" block>
        Continue with Apple
      </Button>
      <Separator label="or" className="my-2" />
      <Button variant="outline" block>
        Continue with email
      </Button>
    </div>
  );
}
