import { Camera } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import { Kbd, KbdGroup } from '@/components/mosh/kbd';
import { GROUNDS, GROUND_LABEL, type Ground as GroundTone } from '@/components/mosh/lib/tokens';
import { Sticker } from '@/components/mosh/sticker';
const USE: Record<GroundTone, string> = {
  ink: 'The studio and every dark page',
  pink: 'Loud sections and final calls to action',
  paper: 'Pricing, forms, light pages',
  white: 'Neutral light sections',
};
export function GroundStrip() {
  return (
    <div className="grid overflow-hidden rounded-[30px] ring-1 ring-mosh-line sm:grid-cols-2 xl:grid-cols-4">
      {GROUNDS.map((tone, index) => (
        <Ground key={tone} tone={tone} className="relative flex min-h-[300px] flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="mosh-kicker text-[10.5px] text-mosh-accent-text">{GROUND_LABEL[tone]}</span>
            <Badge variant="soft" size="sm">
              6 photos
            </Badge>
          </div>
          <p className="mosh-display mt-5 text-[40px] leading-[0.86] text-mosh-fg">
            Beach
            <br />
            day <span className="text-mosh-accent-display">set</span>
          </p>
          <p className="mt-3 max-w-[26ch] text-[13.5px] leading-snug text-mosh-muted">{USE[tone]}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
            <Button size="sm" tag="90 cr">
              <Camera />
              Generate
            </Button>
            <Button size="sm" variant="outline">
              Edit
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-[11.5px] font-semibold text-mosh-faint">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>↵</Kbd>
            </KbdGroup>
            to run
          </div>
          {index === 1 ? (
            <Sticker tone="white" rotate={-6} className="absolute bottom-7 right-6">
              Same code
            </Sticker>
          ) : null}
        </Ground>
      ))}
    </div>
  );
}
