'use client';
import { AtSign, Coins, Link2, Mail } from '@/components/mosh/icons';
import { Field } from '@/components/mosh/field';
import { Input } from '@/components/mosh/input';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function InputSizes() {
  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col gap-3">
      <Input size="sm" placeholder="Small, 36px" aria-label="Small input" />
      <Input size="md" placeholder="Medium, 44px" aria-label="Medium input" />
      <Input size="lg" placeholder="Large, 52px" aria-label="Large input" />
    </div>
  );
}
export function InputAffixes() {
  return (
    <div className="mx-auto grid w-full max-w-[560px] gap-4 sm:grid-cols-2">
      <Field label="Handle">
        <Input leading={<AtSign />} defaultValue="mia.laurent" autoCapitalize="none" />
      </Field>
      <Field label="Reference photo URL">
        <Input leading={<Link2 />} type="url" placeholder="https://" />
      </Field>
      <Field label="Credits to add">
        <Input
          leading={<Coins />}
          trailing="cr"
          type="number"
          inputMode="numeric"
          defaultValue={500}
          min={100}
          step={100}
        />
      </Field>
      <Field label="Export width">
        <Input trailing="px" type="number" inputMode="numeric" defaultValue={1080} />
      </Field>
    </div>
  );
}
export function InputStates() {
  return (
    <div className="mx-auto grid w-full max-w-[560px] gap-4 sm:grid-cols-2">
      <Field label="Account email" hint="Change it in account settings.">
        <Input leading={<Mail />} defaultValue="studio@example.com" disabled />
      </Field>
      <Field label="Referral link" hint="Read-only. Select it to copy.">
        <Input
          defaultValue="example.org/collections/sky"
          readOnly
          onFocus={(event) => event.currentTarget.select()}
        />
      </Field>
      <Field label="Handle" error="That handle is taken. Try adding a dot or a number." className="sm:col-span-2">
        <Input leading={<AtSign />} defaultValue="mialaurent" />
      </Field>
    </div>
  );
}
export function InputPassword() {
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <Field label="Password" hint="At least 10 characters.">
        <Input type="password" autoComplete="new-password" defaultValue="pink-velvet-2026" />
      </Field>
    </div>
  );
}
const INPUT_CONTROLS: PlaygroundControl[] = [
  { type: 'text', name: 'placeholder', label: 'Placeholder', default: 'Beach day, golden hour', maxLength: 40 },
  { type: 'select', name: 'size', label: 'Size', options: ['sm', 'md', 'lg'], default: 'md' },
  { type: 'select', name: 'leading', label: 'Leading', options: ['none', 'icon', 'text'], default: 'icon' },
  { type: 'text', name: 'trailing', label: 'Trailing text', default: '', maxLength: 6 },
  { type: 'boolean', name: 'invalid', label: 'Invalid', default: false },
  { type: 'boolean', name: 'disabled', label: 'Disabled', default: false },
];
function renderInput(values: PlaygroundValues) {
  const leading = values.leading === 'icon' ? <AtSign /> : values.leading === 'text' ? '$' : undefined;
  return (
    <div className="mx-auto w-full max-w-[360px]">
      <Input
        aria-label="Playground input"
        size={values.size as 'md'}
        placeholder={String(values.placeholder)}
        leading={leading}
        trailing={values.trailing ? String(values.trailing) : undefined}
        aria-invalid={Boolean(values.invalid) || undefined}
        disabled={Boolean(values.disabled)}
      />
    </div>
  );
}
function inputCode(values: PlaygroundValues) {
  const leading =
    values.leading === 'icon' ? ' leading={<AtSign />}' : values.leading === 'text' ? ' leading="$"' : '';
  const props = [
    jsxProp('size', values.size, 'md'),
    jsxProp('placeholder', values.placeholder),
    leading,
    values.trailing ? jsxProp('trailing', values.trailing) : '',
    values.invalid ? ' aria-invalid' : '',
    jsxProp('disabled', values.disabled),
  ].join('');
  const imports = `${values.leading === 'icon' ? "import { AtSign } from '@/components/mosh/icons';\n" : ''}import { Input } from '@/components/mosh/input';`;
  return `${imports}\n\n<Input${props} />`;
}
export function InputPlayground() {
  return <Playground controls={INPUT_CONTROLS} render={renderInput} code={inputCode} minHeight={200} />;
}
