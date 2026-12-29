'use client';
import { MoreHorizontal, Star } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { Button } from '@/components/mosh/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardKicker,
  CardMedia,
  CardTitle,
  Polaroid,
  Ticket,
  TicketBody,
  TicketStub,
} from '@/components/mosh/card';
import { Doodle } from '@/components/mosh/doodle';
import { IconButton } from '@/components/mosh/icon-button';
import { Sticker } from '@/components/mosh/sticker';
import { FEED_POSTS, HERO_WALL, MAKE, UPLOAD } from '@/examples/art';
const PLANS = [
  {
    name: 'Studio',
    price: 29,
    who: 'your first AI influencer',
    highlights: ['Posts, Selfies, Viral, Edit, Inspo', 'Video up to 4K', 'Commercial use'],
  },
  {
    name: 'Atelier',
    price: 49,
    who: 'posting every single day',
    highlights: [
      'Everything in Studio',
      'UltraReal selfies and fits',
      'Remix: new angles of any photo',
      'Daily bonus credits',
    ],
    popular: true,
  },
  {
    name: 'Maison',
    price: 161,
    who: 'running a whole roster',
    highlights: [
      'Everything in Atelier',
      'Priority render queue',
      'Free re-rolls every month',
      'Priority support',
    ],
  },
];
export function CardPlans() {
  return (
    <div className="@container w-full">
      <div className="grid grid-cols-1 items-stretch gap-5 pt-4 @2xl:grid-cols-3">
        {PLANS.map((plan) => (
          <Card
            key={plan.name}
            size="lg"
            variant={plan.popular ? undefined : 'outline'}
            ground={plan.popular ? 'ink' : undefined}
            className={plan.popular ? '@2xl:-translate-y-3 @2xl:-rotate-1' : undefined}
          >
            {plan.popular ? (
              <Sticker className="absolute -top-4 right-6" rotate={5}>
                <Star className="fill-current" />
                Most picked
              </Sticker>
            ) : null}
            <CardHeader>
              <CardTitle className="text-[34px] @[260px]:text-[40px]">{plan.name}</CardTitle>
              <p className="mosh-pen text-[17px] text-mosh-pen">for {plan.who}</p>
            </CardHeader>
            <p className="flex items-end gap-2">
              <span className="mosh-display text-[54px] leading-[0.8] tracking-[-0.04em] @[260px]:text-[64px]">
                ${plan.price}
              </span>
              <span className="mb-1 text-[14px] font-semibold text-mosh-muted">/month</span>
            </p>
            <CardContent>
              <ul className="flex flex-col gap-3">
                {plan.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] font-medium">
                    <Doodle kind="check" stroke={3.5} className="size-5 shrink-0 text-mosh-accent-text" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-3">
              <Button block size="lg">
                Get {plan.name}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
export function CardVariants() {
  return (
    <div className="@container w-full">
      <div className="grid gap-4 @xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardKicker>Raised</CardKicker>
            <CardTitle>Beach day carousel</CardTitle>
            <CardAction>
              <IconButton aria-label="Carousel actions" variant="ghost" size="sm">
                <MoreHorizontal />
              </IconButton>
            </CardAction>
            <CardDescription>Six photos in 9:16, rendered with UltraReal.</CardDescription>
          </CardHeader>
        </Card>
        <Card variant="outline">
          <CardHeader>
            <CardKicker>Outline</CardKicker>
            <CardTitle>Studio plan</CardTitle>
            <CardDescription>Posts, Selfies, Viral, Edit and Inspo, video up to 4K.</CardDescription>
          </CardHeader>
        </Card>
        <Card ground="pink">
          <CardHeader>
            <CardKicker>Ground</CardKicker>
            <CardTitle>Daily bonus</CardTitle>
            <CardDescription>A full ground of its own. Everything inside switches colors with it.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button size="sm">Claim credits</Button>
          </CardFooter>
        </Card>
        <Card variant="ghost">
          <CardHeader>
            <CardKicker>Ghost</CardKicker>
            <CardTitle>No surface</CardTitle>
            <CardDescription>
              Card spacing and parts without a fill, for grouping inside another panel.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
const MODES = [
  { title: 'Posts', dek: 'Six lifestyle photos per tap.', photo: MAKE.posts },
  { title: 'Selfies', dek: 'Outdoors, city, park, studio.', photo: MAKE.selfies },
  { title: 'Viral', dek: 'Trending looks, one tap each.', photo: MAKE.viral },
];
export function CardInteractive() {
  return (
    <div className="@container w-full">
      <div className="grid grid-cols-1 gap-4 @md:grid-cols-3">
        {MODES.map((mode) => (
          <Card key={mode.title} asChild interactive size="sm">
            <a href="#interactive">
              <CardMedia bleed className="aspect-[4/5]">
                <img src={mode.photo.src} alt="" />
              </CardMedia>
              <CardHeader>
                <CardTitle className="text-[24px]">{mode.title}</CardTitle>
                <CardDescription>{mode.dek}</CardDescription>
              </CardHeader>
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
}
export function CardInfluencer() {
  const photo = HERO_WALL[1][2];
  return (
    <Card className="w-[340px] max-w-full">
      <CardMedia bleed className="aspect-[4/5]">
        <img src={photo.src} alt={photo.alt} />
      </CardMedia>
      <CardHeader>
        <CardKicker>AI influencer</CardKicker>
        <CardTitle>Cora Cross</CardTitle>
        <CardAction>
          <IconButton aria-label="Influencer actions" variant="ghost" size="sm">
            <MoreHorizontal />
          </IconButton>
        </CardAction>
        <CardDescription>Dinner dates, city nights, burgundy everything.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-1.5">
        <Badge>UltraReal</Badge>
        <Badge>4K video</Badge>
        <Badge variant="outline">Lifestyle</Badge>
      </CardContent>
      <CardFooter>
        <Button className="flex-1">Open studio</Button>
        <Button variant="soft">Edit face</Button>
      </CardFooter>
    </Card>
  );
}
export function CardPolaroids() {
  const scene = FEED_POSTS[4];
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 py-4">
      <Polaroid caption="the one you upload" rotate={-5} lift>
        <img src={UPLOAD.src} alt={UPLOAD.alt} className="aspect-[3/4] w-40 sm:w-48" />
      </Polaroid>
      <Doodle kind="arrow" stroke={4} className="hidden h-12 w-20 text-mosh-doodle sm:block" />
      <Polaroid caption="Paris, same face" rotate={4} lift>
        <img src={scene.src} alt={scene.alt} className="aspect-[3/4] w-40 sm:w-48" />
      </Polaroid>
    </div>
  );
}
export function CardTickets() {
  return (
    <div className="@container w-full">
      <div className="grid gap-6 @xl:grid-cols-2">
        <Ticket ground="pink">
          <TicketBody>
            <p className="mosh-kicker text-[11px]">Daily bonus</p>
            <p className="mosh-display mt-3 text-[56px] leading-[0.82]">+25 cr</p>
            <p className="mt-3 max-w-[30ch] text-[14.5px] font-medium">
              Today’s credits for posting on Atelier. Claim them and they’re yours.
            </p>
          </TicketBody>
          <TicketStub className="flex items-center justify-between gap-3">
            <span className="text-[12px] font-extrabold uppercase tracking-[0.08em]">Atelier plan</span>
            <Button size="sm">Claim</Button>
          </TicketStub>
        </Ticket>
        <Ticket>
          <TicketBody>
            <p className="mosh-kicker text-[11px] text-mosh-accent-text">Receipt</p>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <span className="text-[15px] font-bold">Atelier · monthly</span>
              <span className="mosh-display text-[34px] tabular-nums">$49</span>
            </div>
            <p className="mt-2 text-[13.5px] text-mosh-muted">Commercial use included. Cancel anytime.</p>
          </TicketBody>
          <TicketStub className="flex items-center justify-between gap-3 text-[13px]">
            <span className="font-semibold text-mosh-muted">Renews Oct 15</span>
            <Button size="xs" variant="soft">
              Manage plan
            </Button>
          </TicketStub>
        </Ticket>
      </div>
    </div>
  );
}
