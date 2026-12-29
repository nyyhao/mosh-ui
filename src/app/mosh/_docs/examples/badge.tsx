'use client';
import { Camera, Crown } from '@/components/mosh/icons';
import { Badge } from '@/components/mosh/badge';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="solid">Atelier</Badge>
      <Badge variant="pink">
        <Camera />
        New
      </Badge>
      <Badge>6 photos</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="danger">Failed</Badge>
      <Badge variant="warn">Low credits</Badge>
    </div>
  );
}
export function BadgeDot() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge dot="live" variant="pink" size="lg">
        Rendering
      </Badge>
      <Badge dot variant="soft" size="lg">
        Queued
      </Badge>
      <Badge dot variant="danger" size="lg">
        Blocked
      </Badge>
    </div>
  );
}
export function BadgeInContext() {
  return (
    <ul className="w-full max-w-[420px] divide-y divide-mosh-line rounded-[20px] bg-mosh-raised ring-1 ring-inset ring-mosh-raised-line">
      {[
        {
          name: 'Beach day carousel',
          meta: '6 photos',
          badge: (
            <Badge dot="live" variant="pink">
              Rendering
            </Badge>
          ),
        },
        { name: 'Mirror selfies', meta: '4 photos', badge: <Badge variant="soft">Done</Badge> },
        { name: 'Studio portrait', meta: '1 photo', badge: <Badge variant="danger">Failed</Badge> },
      ].map((row) => (
        <li key={row.name} className="flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="min-w-0">
            <span className="block truncate text-[14px] font-bold text-mosh-fg">{row.name}</span>
            <span className="block text-[12px] font-semibold text-mosh-faint">{row.meta}</span>
          </span>
          {row.badge}
        </li>
      ))}
      <li className="flex items-center justify-between gap-3 px-4 py-3.5">
        <span className="text-[14px] font-bold text-mosh-fg">Your plan</span>
        <Badge variant="solid">
          <Crown />
          Maison
        </Badge>
      </li>
    </ul>
  );
}
const BADGE_CONTROLS: PlaygroundControl[] = [
  { type: 'text', name: 'children', label: 'Text', default: 'Rendering', maxLength: 20 },
  {
    type: 'select',
    name: 'variant',
    label: 'Variant',
    options: ['solid', 'pink', 'soft', 'outline', 'danger', 'warn'],
    default: 'pink',
  },
  { type: 'select', name: 'size', label: 'Size', options: ['sm', 'md', 'lg'], default: 'lg' },
  { type: 'select', name: 'dot', label: 'Dot', options: ['none', 'dot', 'live'], default: 'live' },
];
function renderBadge(values: PlaygroundValues) {
  const dot = values.dot === 'none' ? undefined : values.dot === 'live' ? 'live' : true;
  return (
    <Badge variant={values.variant as 'soft'} size={values.size as 'md'} dot={dot}>
      {String(values.children) || 'Rendering'}
    </Badge>
  );
}
function badgeCode(values: PlaygroundValues) {
  const props = [
    jsxProp('variant', values.variant, 'soft'),
    jsxProp('size', values.size, 'md'),
    values.dot === 'none' ? '' : values.dot === 'live' ? ' dot="live"' : ' dot',
  ].join('');
  return `import { Badge } from '@/components/mosh/badge';\n\n<Badge${props}>${String(values.children) || 'Rendering'}</Badge>`;
}
export function BadgePlayground() {
  return <Playground controls={BADGE_CONTROLS} render={renderBadge} code={badgeCode} minHeight={180} />;
}
