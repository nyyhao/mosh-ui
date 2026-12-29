'use client';
import { useState } from 'react';
import { Camera } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Field } from '@/components/mosh/field';
import { Textarea } from '@/components/mosh/textarea';
export function TextareaPrompt() {
  const [prompt, setPrompt] = useState(
    'Mirror selfie in a vintage record store, oversized band tee, flash on, late afternoon.',
  );
  return (
    <div className="mx-auto w-full max-w-[620px]">
      <Textarea
        aria-label="Prompt"
        placeholder="Describe the shots you want to create…"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        maxLength={4000}
        minRows={2}
        maxRows={7}
        footer={
          <Button size="xs" variant="soft" disabled={!prompt.trim()}>
            <Camera />
            Tighten prompt
          </Button>
        }
      />
    </div>
  );
}
export function TextareaAutosize() {
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <Field label="Caption" hint="Grows from one line to five, then scrolls.">
        <Textarea minRows={1} maxRows={5} placeholder="Write a caption. Press Enter for a new line." />
      </Field>
    </div>
  );
}
export function TextareaLimit() {
  const [bio, setBio] = useState(
    'Paris-based stylist, vintage denim hunter and cold brew person. New looks every Tuesday. Collabs: link below, replies within a day or two.',
  );
  return (
    <div className="mx-auto w-full max-w-[460px]">
      <Field label="Instagram bio" hint="Instagram cuts bios at 150 characters.">
        <Textarea value={bio} onChange={(event) => setBio(event.target.value)} maxLength={150} minRows={3} />
      </Field>
    </div>
  );
}
export function TextareaSizes() {
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-col gap-3">
      <Textarea size="sm" minRows={1} aria-label="Small textarea" placeholder="Small" />
      <Textarea size="md" minRows={1} aria-label="Medium textarea" placeholder="Medium" />
      <Textarea size="lg" minRows={1} aria-label="Large textarea" placeholder="Large" />
    </div>
  );
}
