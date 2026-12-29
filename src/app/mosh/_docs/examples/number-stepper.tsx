'use client';
import { useState } from 'react';
import { Button } from '@/components/mosh/button';
import { Field } from '@/components/mosh/field';
import { NumberStepper } from '@/components/mosh/number-stepper';
export function NumberStepperPhotos() {
  return (
    <Field label="Photos per run" hint="Hold a button to count faster.">
      <NumberStepper defaultValue={6} min={3} max={12} step={3} format={(count) => `${count} photos`} />
    </Field>
  );
}
const CREDITS_PER_PHOTO = 15;
export function NumberStepperWithGenerate() {
  const [count, setCount] = useState(6);
  return (
    <div className="mx-auto flex w-full max-w-[520px] flex-wrap items-center justify-between gap-2.5 rounded-[24px] bg-mosh-raised p-2.5 ring-1 ring-inset ring-mosh-raised-line">
      <NumberStepper
        aria-label="Photos per run"
        value={count}
        onValueChange={setCount}
        min={3}
        max={12}
        step={3}
        format={(value) => `${value} photos`}
      />
      <Button tag={`${count * CREDITS_PER_PHOTO} cr`} className="min-w-[180px] flex-1 justify-between pl-5">
        Generate
      </Button>
    </div>
  );
}
export function NumberStepperSizes() {
  return (
    <div className="flex flex-col items-start gap-3">
      <NumberStepper
        aria-label="Seconds, small"
        size="sm"
        defaultValue={8}
        min={6}
        max={8}
        format={(value) => `${value}s`}
      />
      <NumberStepper
        aria-label="Seconds, medium"
        defaultValue={8}
        min={6}
        max={8}
        format={(value) => `${value}s`}
      />
      <NumberStepper
        aria-label="Seconds, large"
        size="lg"
        defaultValue={8}
        min={6}
        max={8}
        format={(value) => `${value}s`}
      />
    </div>
  );
}
export function NumberStepperDisabled() {
  return (
    <Field label="Photos per run" hint="Locked while this run renders." disabled>
      <NumberStepper defaultValue={6} min={3} max={12} step={3} format={(value) => `${value} photos`} />
    </Field>
  );
}
