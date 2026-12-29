'use client';
import { Stat, StatGroup } from '@/components/mosh/stat';
export function StatCredits() {
  return (
    <div className="w-[360px] max-w-full rounded-mosh-lg bg-mosh-raised p-5 ring-1 ring-inset ring-mosh-raised-line">
      <Stat
        label="Credits left"
        value="21,540"
        unit="cr"
        delta={{ value: '+25', direction: 'up', label: 'daily bonus today' }}
        hint="Of 30,000 on Atelier. Renews Oct 15."
      />
    </div>
  );
}
export function StatRow() {
  return (
    <StatGroup className="w-full">
      <Stat
        label="Photos this month"
        value="318"
        delta={{ value: '+42', direction: 'up', label: 'since last week' }}
      />
      <Stat label="Videos" value="12" delta={{ value: '0', direction: 'flat', label: 'since last week' }} />
      <Stat label="Credits used" value="8,460" unit="cr" hint="Of 30,000 on Atelier" />
      <Stat
        label="Failed renders"
        value="3"
        delta={{ value: '-2', direction: 'down', positive: true, label: 'fewer than last week' }}
        hint="All refunded"
      />
    </StatGroup>
  );
}
export function StatLarge() {
  return (
    <Stat
      size="lg"
      label="Photos per tap"
      value="6"
      hint="Every Posts generation renders six scenes of the same face at once."
      className="w-[420px] max-w-full"
    />
  );
}
