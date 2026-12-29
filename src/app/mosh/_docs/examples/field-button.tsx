'use client';
import { useState } from 'react';
import { Camera, Clapperboard, Flame, PenNib, Plus, ScanFace } from '@/components/mosh/icons';
import { ChoiceCard, ChoiceCards } from '@/components/mosh/choice-cards';
import { FieldButton } from '@/components/mosh/field-button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/mosh/popover';
import { HOW_SCENES } from '@/examples/art';
const MODES = [
  { value: 'posts', label: 'Posts', description: 'Lifestyle photos for the grid', icon: Camera },
  { value: 'viral', label: 'Viral', description: 'Trending looks, one tap each', icon: Flame },
  { value: 'edit', label: 'Edit', description: 'Change one thing with a sentence', icon: PenNib },
  { value: 'video', label: 'Video', description: 'Any photo becomes a 6 to 8 second clip', icon: Clapperboard },
];
const MODELS = [
  { value: 'gpt-image-2-5-flare', label: 'GPT 2.5 Flare', price: 15 },
  { value: 'nano-banana-2', label: 'NB2', price: 75 },
  { value: 'nano-banana-pro', label: 'NB Pro', price: 170 },
];
export function FieldButtonComposer() {
  const [mode, setMode] = useState('posts');
  const [model, setModel] = useState('gpt-image-2-5-flare');
  const [scene, setScene] = useState(HOW_SCENES[0].label);
  const [open, setOpen] = useState<string | null>(null);
  const currentMode = MODES.find((option) => option.value === mode) ?? MODES[0];
  const currentModel = MODELS.find((option) => option.value === model) ?? MODELS[0];
  const currentScene = HOW_SCENES.find((option) => option.label === scene) ?? HOW_SCENES[0];
  const ModeIcon = currentMode.icon;
  return (
    <div className="@container mx-auto w-full max-w-[760px] rounded-[26px] bg-mosh-raised p-2.5 ring-1 ring-inset ring-mosh-raised-line">
      <div className="grid grid-cols-2 gap-2 @2xl:grid-cols-3">
        <Popover open={open === 'mode'} onOpenChange={(next) => setOpen(next ? 'mode' : null)}>
          <PopoverTrigger asChild>
            <FieldButton caption="Mode" value={currentMode.label} thumb={<ModeIcon />} />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-80 p-2">
            <ChoiceCards
              aria-label="Mode"
              value={mode}
              onValueChange={(next) => {
                setMode(next);
                setOpen(null);
              }}
            >
              {MODES.map((option) => (
                <ChoiceCard
                  key={option.value}
                  value={option.value}
                  title={option.label}
                  description={option.description}
                />
              ))}
            </ChoiceCards>
          </PopoverContent>
        </Popover>

        <Popover open={open === 'model'} onOpenChange={(next) => setOpen(next ? 'model' : null)}>
          <PopoverTrigger asChild>
            <FieldButton
              caption="Model"
              value={currentModel.label}
              meta={`${currentModel.price} cr`}
              thumb={<Camera />}
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-72 p-2">
            <ChoiceCards
              aria-label="Model"
              value={model}
              onValueChange={(next) => {
                setModel(next);
                setOpen(null);
              }}
            >
              {MODELS.map((option) => (
                <ChoiceCard
                  key={option.value}
                  value={option.value}
                  title={option.label}
                  meta={`${option.price} cr`}
                />
              ))}
            </ChoiceCards>
          </PopoverContent>
        </Popover>

        <Popover open={open === 'scene'} onOpenChange={(next) => setOpen(next ? 'scene' : null)}>
          <PopoverTrigger asChild>
            <FieldButton
              caption="Scene"
              value={currentScene.label}
              thumb={<img src={currentScene.image} alt="" />}
              className="col-span-2 @2xl:col-span-1"
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-80 p-2">
            <ChoiceCards
              aria-label="Scene"
              value={scene}
              onValueChange={(next) => {
                setScene(next);
                setOpen(null);
              }}
            >
              {HOW_SCENES.map((option) => (
                <ChoiceCard
                  key={option.label}
                  value={option.label}
                  title={option.label}
                  media={<img src={option.image} alt="" className="size-full object-cover" />}
                />
              ))}
            </ChoiceCards>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
export function FieldButtonEmpty() {
  return (
    <div className="mx-auto grid w-full max-w-[420px] grid-cols-2 gap-2">
      <FieldButton empty caption="Face" value="Pick a face" thumb={<Plus />} />
      <FieldButton caption="Face" value="Mia Laurent" thumb={<ScanFace />} />
    </div>
  );
}
export function FieldButtonSizes() {
  return (
    <div className="mx-auto grid w-full max-w-[420px] grid-cols-2 items-center gap-2">
      <FieldButton size="md" caption="Aspect" value="4:5" chevron={false} />
      <FieldButton caption="Model" value="NB Pro" meta="170 cr" thumb={<Camera />} />
    </div>
  );
}
