'use client';
import { useState } from 'react';
import { Camera, Crop } from '@/components/mosh/icons';
import { Field } from '@/components/mosh/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/mosh/select';
export function SelectModel() {
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <Field label="Model" hint="Price per photo at 1K.">
        <Select defaultValue="gpt-image-2-5-flare">
          <SelectTrigger leading={<Camera />}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Everyday</SelectLabel>
              <SelectItem value="gpt-image-2-5-flare" meta="15 cr">
                GPT 2.5 Flare
              </SelectItem>
              <SelectItem value="gpt-image-2-5-sunburst" meta="15 cr">
                GPT 2.5 Sunburst
              </SelectItem>
              <SelectItem value="nano-banana-2-lite" meta="50 cr">
                NB2 Lite
              </SelectItem>
              <SelectItem value="nano-banana-2" meta="75 cr">
                NB2
              </SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Premium</SelectLabel>
              <SelectItem value="nano-banana-pro" meta="170 cr">
                NB Pro
              </SelectItem>
              <SelectItem value="seedream-5-pro" meta="170 cr">
                Seedream 5
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
const RATIOS = [
  { value: '9:16', label: '9:16', description: 'Stories, Reels and TikTok' },
  { value: '4:5', label: '4:5', description: 'Feed posts' },
  { value: '1:1', label: '1:1', description: 'Square posts and profile photos' },
  { value: '16:9', label: '16:9', description: 'YouTube thumbnails and banners' },
];
export function SelectWithDescriptions() {
  const [ratio, setRatio] = useState('4:5');
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <Field label="Aspect ratio">
        <Select value={ratio} onValueChange={setRatio}>
          <SelectTrigger leading={<Crop />}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {RATIOS.map((option) => (
              <SelectItem key={option.value} value={option.value} description={option.description}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
const SCENES = [
  'Beach day',
  'Café window seat',
  'Gym mirror',
  'Night out',
  'Rooftop at sunset',
  'Studio portrait',
  'Car selfie',
  'Airport lounge',
  'Farmers market',
  'Ski lodge',
  'Record store',
  'Hotel breakfast',
  'Poolside',
  'Bookshop aisle',
  'Concert crowd',
  'Laundromat',
];
export function SelectLongList() {
  return (
    <div className="mx-auto w-full max-w-[320px]">
      <Field label="Scene">
        <Select defaultValue="Record store">
          <SelectTrigger>
            <SelectValue placeholder="Pick a scene" />
          </SelectTrigger>
          <SelectContent className="max-h-[min(300px,var(--radix-select-content-available-height))]">
            {SCENES.map((scene) => (
              <SelectItem key={scene} value={scene}>
                {scene}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
export function SelectStates() {
  return (
    <div className="mx-auto grid w-full max-w-[560px] gap-4 sm:grid-cols-2">
      <Field label="Plan" error="Pick a plan to continue.">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Choose a plan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="studio" meta="$29/mo">
              Studio
            </SelectItem>
            <SelectItem value="atelier" meta="$49/mo">
              Atelier
            </SelectItem>
            <SelectItem value="maison" meta="$161/mo">
              Maison
            </SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Resolution" hint="The studio renders photos at 1K." disabled>
        <Select defaultValue="1K">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1K">1K</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
export function SelectSizes() {
  return (
    <div className="mx-auto flex w-full max-w-[280px] flex-col gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Select key={size} defaultValue="6">
          <SelectTrigger size={size} aria-label={`Photo count, ${size}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">3 photos</SelectItem>
            <SelectItem value="6">6 photos</SelectItem>
            <SelectItem value="9">9 photos</SelectItem>
            <SelectItem value="12">12 photos</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
