'use client';
import { useMemo, useState } from 'react';
import { Avatar } from '@/components/mosh/avatar';
import { Badge } from '@/components/mosh/badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableCheck,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/mosh/table';
import { HERO_WALL } from '@/examples/art';
const TIERS = [
  { name: 'Studio', price: 29, popular: false },
  { name: 'Atelier', price: 49, popular: true },
  { name: 'Maison', price: 161, popular: false },
];
const FEATURES: {
  label: string;
  values: Array<boolean | string>;
}[] = [
  { label: 'Posts, Selfies, Viral, Edit, Inspo', values: [true, true, true] },
  { label: 'Video up to 4K', values: [true, true, true] },
  { label: 'UltraReal', values: [false, true, true] },
  { label: 'Remix', values: [false, true, true] },
  { label: 'Daily bonus credits', values: [false, '25 to 150', '25 to 150'] },
  { label: 'Free re-rolls', values: [false, false, true] },
  { label: 'Priority queue', values: [false, false, true] },
  { label: 'Commercial use', values: [true, true, true] },
];
export function TableCompare() {
  return (
    <Table variant="boxed" minWidth={640}>
      <TableCaption className="sr-only">Compare plans</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="h-auto py-5 text-mosh-fg normal-case tracking-normal">
            <span className="mosh-display text-[24px]">Compare</span>
          </TableHead>
          {TIERS.map((tier) => (
            <TableHead
              key={tier.name}
              align="center"
              highlight={tier.popular}
              className={
                tier.popular
                  ? 'h-auto py-5 normal-case tracking-normal'
                  : 'h-auto py-5 normal-case tracking-normal text-mosh-fg'
              }
            >
              <span className="mosh-display block text-[24px]">{tier.name}</span>
              <span className="mt-1 block text-[13px] font-semibold">${tier.price}/mo</span>
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {FEATURES.map((feature) => (
          <TableRow key={feature.label}>
            <TableHead
              scope="row"
              className="h-auto py-3.5 text-[15px] font-semibold normal-case tracking-normal text-mosh-fg"
            >
              {feature.label}
            </TableHead>
            {feature.values.map((value, index) => (
              <TableCell key={TIERS[index].name} align="center" highlight={TIERS[index].popular}>
                <TableCheck value={value} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
type Shoot = {
  name: string;
  mode: string;
  photos: number;
  credits: number;
  date: string;
  status: 'done' | 'rendering' | 'failed';
};
const SHOOTS: Shoot[] = [
  { name: 'Beach day carousel', mode: 'Posts', photos: 6, credits: 90, date: '2026-09-14', status: 'rendering' },
  { name: 'Mirror selfies', mode: 'Selfies', photos: 4, credits: 60, date: '2026-09-12', status: 'done' },
  { name: 'Paris balcony', mode: 'UltraReal', photos: 6, credits: 120, date: '2026-09-10', status: 'done' },
  { name: 'Gym, new angles', mode: 'Remix', photos: 3, credits: 45, date: '2026-09-09', status: 'failed' },
  { name: 'Mango onesie edit', mode: 'Edit', photos: 1, credits: 15, date: '2026-09-07', status: 'done' },
];
const STATUS_BADGE = {
  done: <Badge>Done</Badge>,
  rendering: (
    <Badge variant="pink" dot="live">
      Rendering
    </Badge>
  ),
  failed: <Badge variant="danger">Refunded</Badge>,
};
export function TableSortable() {
  const [sort, setSort] = useState<{
    key: 'credits' | 'date';
    dir: 'asc' | 'desc';
  }>({ key: 'date', dir: 'desc' });
  const rows = useMemo(() => {
    const sorted = SHOOTS.slice().sort((a, b) =>
      sort.key === 'credits' ? a.credits - b.credits : a.date.localeCompare(b.date),
    );
    return sort.dir === 'asc' ? sorted : sorted.reverse();
  }, [sort]);
  const toggle = (key: 'credits' | 'date') =>
    setSort((current) => ({ key, dir: current.key === key && current.dir === 'desc' ? 'asc' : 'desc' }));
  const formatDate = (iso: string) =>
    new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return (
    <Table minWidth={620}>
      <TableCaption>Your last five shoots. Failed renders refund their credits.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Shoot</TableHead>
          <TableHead>Mode</TableHead>
          <TableHead align="end">Photos</TableHead>
          <TableHead align="end" sort={sort.key === 'credits' ? sort.dir : false} onSort={() => toggle('credits')}>
            Credits
          </TableHead>
          <TableHead sort={sort.key === 'date' ? sort.dir : false} onSort={() => toggle('date')}>
            Date
          </TableHead>
          <TableHead align="end">Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((shoot) => (
          <TableRow key={shoot.name}>
            <TableCell className="font-bold">{shoot.name}</TableCell>
            <TableCell className="text-mosh-muted">{shoot.mode}</TableCell>
            <TableCell align="end" className="tabular-nums">
              {shoot.photos}
            </TableCell>
            <TableCell align="end" className="tabular-nums">
              {shoot.credits} cr
            </TableCell>
            <TableCell className="whitespace-nowrap text-mosh-muted">{formatDate(shoot.date)}</TableCell>
            <TableCell align="end">{STATUS_BADGE[shoot.status]}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
const ROSTER = [
  {
    name: 'Alina Rowan',
    photo: HERO_WALL[0][0].src,
    photos: 214,
    videos: 18,
    favorites: 36,
    topMode: 'UltraReal',
    lastShoot: 'Today',
  },
  {
    name: 'Amber Rowe',
    photo: HERO_WALL[0][2].src,
    photos: 158,
    videos: 9,
    favorites: 21,
    topMode: 'Selfies',
    lastShoot: 'Yesterday',
  },
  {
    name: 'Cleo Lake',
    photo: HERO_WALL[0][4].src,
    photos: 96,
    videos: 4,
    favorites: 12,
    topMode: 'Posts',
    lastShoot: 'Sep 11',
  },
  {
    name: 'Gia Blair',
    photo: HERO_WALL[1][4].src,
    photos: 41,
    videos: 2,
    favorites: 7,
    topMode: 'Viral',
    lastShoot: 'Sep 3',
  },
];
export function TableStickyColumn() {
  return (
    <Table variant="boxed" density="compact" stickyFirstColumn minWidth={720}>
      <TableCaption className="sr-only">Influencer library</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Influencer</TableHead>
          <TableHead align="end">Photos</TableHead>
          <TableHead align="end">Videos</TableHead>
          <TableHead align="end">Favorites</TableHead>
          <TableHead>Most used mode</TableHead>
          <TableHead align="end">Last shoot</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROSTER.map((person) => (
          <TableRow key={person.name}>
            <TableHead scope="row" className="h-auto py-2.5 normal-case tracking-normal text-mosh-fg">
              <span className="flex items-center gap-3">
                <Avatar src={person.photo} name={person.name} size="sm" shape="squircle" />
                <span className="text-[14px] font-bold">{person.name}</span>
              </span>
            </TableHead>
            <TableCell align="end" className="tabular-nums">
              {person.photos}
            </TableCell>
            <TableCell align="end" className="tabular-nums">
              {person.videos}
            </TableCell>
            <TableCell align="end" className="tabular-nums">
              {person.favorites}
            </TableCell>
            <TableCell className="text-mosh-muted">{person.topMode}</TableCell>
            <TableCell align="end" className="whitespace-nowrap text-mosh-muted">
              {person.lastShoot}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
