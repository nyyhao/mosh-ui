'use client';
import { useState } from 'react';
import { Field, Label } from '@/components/mosh/field';
import { RadioGroup, RadioGroupItem, RadioRow } from '@/components/mosh/radio-group';
export function RadioGroupRows() {
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <Field label="Resolution" hint="GPT 2.5 Flare, price per photo.">
        <RadioGroup defaultValue="1K" className="gap-0.5">
          <RadioRow value="1K" label="1K" description="Feed posts and Stories" meta="15 cr" />
          <RadioRow value="2K" label="2K" description="Crops and zooms hold up" meta="25 cr" />
          <RadioRow value="4K" label="4K" description="Print and big screens" meta="25 cr" />
        </RadioGroup>
      </Field>
    </div>
  );
}
export function RadioGroupInline() {
  const [billing, setBilling] = useState('yearly');
  return (
    <div className="flex flex-col items-start gap-4">
      <RadioGroup
        value={billing}
        onValueChange={setBilling}
        aria-label="Billing period"
        className="flex flex-wrap gap-x-6 gap-y-3"
      >
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="monthly" id="billing-monthly" />
          <Label htmlFor="billing-monthly">Monthly</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="yearly" id="billing-yearly" />
          <Label htmlFor="billing-yearly">
            Yearly <span className="text-mosh-accent-text">save 20%</span>
          </Label>
        </div>
      </RadioGroup>
      <p className="text-[14px] font-semibold text-mosh-muted">
        Atelier is {billing === 'yearly' ? '$41 a month, billed yearly' : '$49 a month, billed monthly'}.
      </p>
    </div>
  );
}
export function RadioGroupStates() {
  return (
    <div className="mx-auto grid w-full max-w-[560px] gap-6 sm:grid-cols-2">
      <Field label="Video length" error="Pick a length to render this clip.">
        <RadioGroup className="gap-0.5">
          <RadioRow value="6" label="6 seconds" />
          <RadioRow value="7" label="7 seconds" />
          <RadioRow value="8" label="8 seconds" />
        </RadioGroup>
      </Field>
      <Field label="Queue" hint="Priority comes with Maison.">
        <RadioGroup defaultValue="standard" className="gap-0.5">
          <RadioRow value="standard" label="Standard" />
          <RadioRow value="priority" label="Priority" disabled />
        </RadioGroup>
      </Field>
    </div>
  );
}
export function RadioGroupSizes() {
  return (
    <RadioGroup defaultValue="md" aria-label="Radio sizes" className="flex items-center gap-6">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="sm" id="radio-size-sm" size="sm" />
        <Label htmlFor="radio-size-sm">Small</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="md" id="radio-size-md" />
        <Label htmlFor="radio-size-md">Medium</Label>
      </div>
    </RadioGroup>
  );
}
