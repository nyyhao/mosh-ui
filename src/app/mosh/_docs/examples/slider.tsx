'use client';
import { useState } from 'react';
import { Field } from '@/components/mosh/field';
import { Slider } from '@/components/mosh/slider';
export function SliderDuration() {
  const [seconds, setSeconds] = useState([8]);
  return (
    <div className="mx-auto w-full max-w-[420px]">
      <Field label="Clip length" aside={`${seconds[0]} seconds`}>
        <Slider
          value={seconds}
          onValueChange={setSeconds}
          min={6}
          max={8}
          step={1}
          format={(value) => `${value}s`}
          formatValueText={(value) => `${value} seconds`}
          marks={[{ value: 6 }, { value: 7 }, { value: 8 }]}
        />
      </Field>
    </div>
  );
}
export function SliderRange() {
  const [range, setRange] = useState([15, 75]);
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <Field label="Price per photo" aside={`${range[0]} to ${range[1]} cr`} hint="Filters the model list.">
        <Slider
          value={range}
          onValueChange={setRange}
          min={15}
          max={170}
          step={5}
          minStepsBetweenThumbs={1}
          format={(value) => `${value} cr`}
          thumbLabels={['Lowest price', 'Highest price']}
          marks={[{ value: 15 }, { value: 50 }, { value: 75 }, { value: 170 }]}
        />
      </Field>
    </div>
  );
}
export function SliderAlwaysVisible() {
  return (
    <div className="mx-auto w-full max-w-[420px] pt-8">
      <Slider
        aria-label="Crop zoom"
        defaultValue={[140]}
        min={100}
        max={200}
        step={5}
        showValue="always"
        format={(value) => `${value}%`}
      />
    </div>
  );
}
export function SliderStates() {
  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col gap-8">
      <Field label="Thumbnail size" hint="Arrow keys move by one step, Home and End jump to the ends.">
        <Slider defaultValue={[3]} min={1} max={5} step={1} format={(value) => `${value} of 5`} />
      </Field>
      <Field label="Thumbnail size" hint="Available in grid view." disabled>
        <Slider defaultValue={[3]} min={1} max={5} step={1} />
      </Field>
    </div>
  );
}
