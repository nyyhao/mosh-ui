'use client';
import { useState } from 'react';
import { Badge } from '@/components/mosh/badge';
import { Label } from '@/components/mosh/field';
import { Switch, SwitchRow } from '@/components/mosh/switch';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function SwitchBasic() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex items-center gap-3">
        <Switch id="switch-hide-failed" checked={on} onCheckedChange={setOn} />
        <Label htmlFor="switch-hide-failed">Hide failed generations</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="switch-small" size="sm" defaultChecked />
        <Label htmlFor="switch-small">Small switch</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="switch-disabled" disabled />
        <Label htmlFor="switch-disabled">Disabled</Label>
      </div>
    </div>
  );
}
export function SwitchRows() {
  return (
    <div className="mx-auto w-full max-w-[480px] rounded-[22px] bg-mosh-raised p-1.5 ring-1 ring-inset ring-mosh-raised-line">
      <SwitchRow
        label="Hide failed generations"
        description="Failed tiles stay out of your feed. Their credits still come back."
        defaultChecked
      />
      <SwitchRow
        label="AI data processing"
        description="Lets Phottly process the faces in photos you upload."
        defaultChecked
      />
      <SwitchRow
        label={
          <span className="inline-flex items-center gap-2">
            Priority render queue <Badge size="sm">Maison</Badge>
          </span>
        }
        description="Maison renders go to the front of the queue."
        disabled
      />
    </div>
  );
}
export function SwitchStateText() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3">
        <Switch id="switch-text-on" showStateText defaultChecked />
        <Label htmlFor="switch-text-on">Include captions</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="switch-text-off" showStateText />
        <Label htmlFor="switch-text-off">Include hashtags</Label>
      </div>
    </div>
  );
}
const SWITCH_CONTROLS: PlaygroundControl[] = [
  { type: 'select', name: 'size', label: 'Size', options: ['sm', 'md'], default: 'md' },
  { type: 'boolean', name: 'showStateText', label: 'State text', default: false },
  { type: 'boolean', name: 'defaultChecked', label: 'Starts on', default: true },
  { type: 'boolean', name: 'disabled', label: 'Disabled', default: false },
];
function renderSwitch(values: PlaygroundValues) {
  return (
    <div className="flex items-center gap-3">
      <Switch
        key={`${values.defaultChecked}`}
        id="switch-playground"
        size={values.size as 'md'}
        showStateText={Boolean(values.showStateText)}
        defaultChecked={Boolean(values.defaultChecked)}
        disabled={Boolean(values.disabled)}
      />
      <Label htmlFor="switch-playground">Hide failed generations</Label>
    </div>
  );
}
function switchCode(values: PlaygroundValues) {
  const props = [
    jsxProp('size', values.size, 'md'),
    jsxProp('showStateText', values.showStateText),
    jsxProp('defaultChecked', values.defaultChecked),
    jsxProp('disabled', values.disabled),
  ].join('');
  return `import { Label } from '@/components/mosh/field';\nimport { Switch } from '@/components/mosh/switch';\n\n<Switch id="hide-failed"${props} />\n<Label htmlFor="hide-failed">Hide failed generations</Label>`;
}
export function SwitchPlayground() {
  return <Playground controls={SWITCH_CONTROLS} render={renderSwitch} code={switchCode} minHeight={180} />;
}
