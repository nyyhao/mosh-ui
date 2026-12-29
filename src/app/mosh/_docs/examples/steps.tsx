'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Step, Steps } from '@/components/mosh/steps';
const ONBOARDING = [
  { title: 'Pick a cover', description: 'One clear, well-lit selfie.' },
  { title: 'Pick a scene', description: 'Beach, gym, café or your own idea.' },
  { title: 'Generate', description: 'Six photos in about two minutes.' },
];
export function StepsOnboarding() {
  const [current, setCurrent] = useState(1);
  const done = current >= ONBOARDING.length;
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-8">
      <Steps current={current}>
        {ONBOARDING.map((step) => (
          <Step key={step.title} title={step.title} description={step.description} />
        ))}
      </Steps>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="soft"
          size="sm"
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
          disabled={current === 0}
        >
          <ArrowLeft />
          Back
        </Button>
        {done ? (
          <Button size="sm" onClick={() => setCurrent(0)}>
            <RotateCcw />
            Start over
          </Button>
        ) : (
          <Button size="sm" onClick={() => setCurrent((value) => value + 1)}>
            {current === ONBOARDING.length - 1 ? 'Finish' : 'Next'}
            <ArrowRight data-icon="trailing" />
          </Button>
        )}
      </div>
    </div>
  );
}
export function StepsVertical() {
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <Steps current={2} orientation="vertical">
        <Step title="Pick a cover" description="Use a large, clear photo you have permission to share." />
        <Step title="Name your influencer" description="So you can tell your faces apart in the studio." />
        <Step title="Pick a scene" description="Choose from the catalog or describe your own." />
        <Step title="Generate 6 photos" description="Credits come back if a render fails." />
      </Steps>
    </div>
  );
}
export function StepsContainer() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="w-full max-w-[280px] rounded-mosh-lg p-5 ring-1 ring-inset ring-mosh-line">
        <p className="mosh-kicker mb-5 text-[10px] text-mosh-faint">Sidebar, 280px</p>
        <Steps current={1}>
          {ONBOARDING.map((step) => (
            <Step key={step.title} title={step.title} />
          ))}
        </Steps>
      </div>
      <div className="w-full rounded-mosh-lg p-5 ring-1 ring-inset ring-mosh-line">
        <p className="mosh-kicker mb-5 text-[10px] text-mosh-faint">Main column</p>
        <Steps current={1}>
          {ONBOARDING.map((step) => (
            <Step key={step.title} title={step.title} />
          ))}
        </Steps>
      </div>
    </div>
  );
}
