'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Camera, Download, Plus, Trash2 } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Ground } from '@/components/mosh/ground';
import type { Ground as GroundTone } from '@/components/mosh/lib/tokens';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Generate</Button>
      <Button variant="secondary">Pick a cover</Button>
      <Button variant="outline">See pricing</Button>
      <Button variant="soft">Filters</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="link">Read the terms</Button>
    </div>
  );
}
const GROUNDS: GroundTone[] = ['ink', 'pink', 'paper', 'white'];
export function ButtonOnGrounds() {
  return (
    <div className="grid overflow-hidden rounded-[22px] ring-1 ring-mosh-line sm:grid-cols-2">
      {GROUNDS.map((tone) => (
        <Ground key={tone} tone={tone} className="flex flex-col gap-4 p-6">
          <span className="mosh-kicker text-[10px] text-mosh-faint">{tone}</span>
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Generate</Button>
            <Button size="sm" variant="secondary">
              Upload
            </Button>
            <Button size="sm" variant="outline">
              Pricing
            </Button>
          </div>
        </Ground>
      ))}
    </div>
  );
}
export function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
    </div>
  );
}
export function ButtonWithIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <Camera />
        Generate
      </Button>
      <Button variant="secondary">
        <Plus />
        New influencer
      </Button>
      <Button variant="outline" size="lg">
        Create your AI influencer
        <ArrowRight data-icon="trailing" />
      </Button>
      <Button variant="soft" size="sm">
        <Download />
        Download all
      </Button>
      <Button variant="danger" size="sm">
        <Trash2 />
        Delete 12 photos
      </Button>
    </div>
  );
}
export function ButtonTag() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="lg" tag="90 cr">
        Generate
      </Button>
      <Button variant="secondary" tag="15 cr">
        Regenerate
      </Button>
    </div>
  );
}
export function ButtonLoading() {
  const [busy, setBusy] = useState(false);
  const run = () => {
    setBusy(true);
    window.setTimeout(() => setBusy(false), 2200);
  };
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading={busy} onClick={run} tag="90 cr">
        Generate
      </Button>
      <Button variant="secondary" loading={busy} loadingText="Uploading…" onClick={run}>
        Pick a cover
      </Button>
      <Button variant="soft" onClick={run}>
        {busy ? 'Running…' : 'Try it'}
      </Button>
    </div>
  );
}
export function ButtonAsLink() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button asChild size="lg">
        <Link href="/mosh/components/button">
          Open the studio
          <ArrowRight data-icon="trailing" />
        </Link>
      </Button>
      <Button asChild variant="link">
        <a href="#api">Jump to the API</a>
      </Button>
    </div>
  );
}
const BUTTON_CONTROLS: PlaygroundControl[] = [
  { type: 'text', name: 'children', label: 'Label', default: 'Generate' },
  {
    type: 'select',
    name: 'variant',
    label: 'Variant',
    options: ['primary', 'secondary', 'outline', 'soft', 'ghost', 'danger', 'link'],
    default: 'primary',
  },
  { type: 'select', name: 'size', label: 'Size', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'lg' },
  { type: 'select', name: 'motion', label: 'Motion', options: ['auto', 'lift', 'press', 'none'], default: 'auto' },
  { type: 'select', name: 'icon', label: 'Icon', options: ['none', 'leading', 'trailing'], default: 'leading' },
  { type: 'text', name: 'tag', label: 'Tag', default: '90 cr', maxLength: 12 },
  { type: 'boolean', name: 'loading', label: 'Loading', default: false },
  { type: 'boolean', name: 'disabled', label: 'Disabled', default: false },
];
function renderButton(values: PlaygroundValues) {
  const motion = values.motion === 'auto' ? undefined : (values.motion as 'lift' | 'press' | 'none');
  return (
    <Button
      variant={values.variant as 'primary'}
      size={values.size as 'lg'}
      motion={motion}
      loading={Boolean(values.loading)}
      disabled={Boolean(values.disabled)}
      tag={values.tag ? String(values.tag) : undefined}
    >
      {values.icon === 'leading' ? <Camera /> : null}
      {String(values.children) || 'Generate'}
      {values.icon === 'trailing' ? <ArrowRight data-icon="trailing" /> : null}
    </Button>
  );
}
function buttonCode(values: PlaygroundValues) {
  const props = [
    jsxProp('variant', values.variant, 'primary'),
    jsxProp('size', values.size, 'md'),
    values.motion === 'auto' ? '' : jsxProp('motion', values.motion),
    values.tag ? jsxProp('tag', values.tag) : '',
    jsxProp('loading', values.loading),
    jsxProp('disabled', values.disabled),
  ].join('');
  const icon = values.icon === 'none' ? null : values.icon === 'leading' ? 'Camera' : 'ArrowRight';
  const imports = [
    icon ? `import { ${icon} } from '@/components/mosh/icons';\n` : '',
    "import { Button } from '@/components/mosh/button';",
  ].join('');
  const label = String(values.children) || 'Generate';
  const body = [
    values.icon === 'leading' ? '  <Camera />' : null,
    `  ${label}`,
    values.icon === 'trailing' ? '  <ArrowRight data-icon="trailing" />' : null,
  ]
    .filter(Boolean)
    .join('\n');
  return `${imports}\n\n<Button${props}>\n${body}\n</Button>`;
}
export function ButtonPlayground() {
  return <Playground controls={BUTTON_CONTROLS} render={renderButton} code={buttonCode} />;
}
