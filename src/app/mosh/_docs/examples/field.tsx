'use client';
import { useState, type FormEvent } from 'react';
import { AtSign } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Field } from '@/components/mosh/field';
import { Input } from '@/components/mosh/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/mosh/select';
import { Switch } from '@/components/mosh/switch';
import { Textarea } from '@/components/mosh/textarea';
export function FieldBasic() {
  return (
    <div className="mx-auto w-full max-w-[380px]">
      <Field label="Influencer name" hint="Shown on her profile and in the studio rail.">
        <Input defaultValue="Mia Laurent" />
      </Field>
    </div>
  );
}
const HANDLE_PATTERN = /^[a-z0-9_.]{3,30}$/;
export function FieldValidation() {
  const [handle, setHandle] = useState('mia laurent');
  const [submitted, setSubmitted] = useState(false);
  const error =
    submitted && !HANDLE_PATTERN.test(handle)
      ? 'Use 3 to 30 lowercase letters, numbers, dots or underscores.'
      : undefined;
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };
  return (
    <form onSubmit={save} noValidate className="mx-auto flex w-full max-w-[380px] flex-col gap-4">
      <Field label="Instagram handle" hint="Added to the captions you copy." error={error} required>
        <Input
          leading={<AtSign />}
          value={handle}
          onChange={(event) => setHandle(event.target.value)}
          autoCapitalize="none"
        />
      </Field>
      <Button type="submit" className="self-start">
        Save handle
      </Button>
    </form>
  );
}
export function FieldOptional() {
  const [avoid, setAvoid] = useState('');
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <Field
        label="Keep out of the photos"
        optional
        aside={`${avoid.length}/300`}
        hint="Applies to every photo in this run."
      >
        <Textarea
          value={avoid}
          onChange={(event) => setAvoid(event.target.value)}
          maxLength={300}
          showCount={false}
          minRows={2}
          placeholder="Sunglasses, logos, other people"
        />
      </Field>
    </div>
  );
}
export function FieldHorizontal() {
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-col gap-6">
      <Field
        orientation="horizontal"
        label="Hide failed generations"
        hint="Failed tiles stay out of your feed. Their credits still come back."
      >
        <Switch defaultChecked />
      </Field>
      <Field orientation="horizontal" label="Photos per run" hint="Each photo is a new scene and outfit.">
        <Select defaultValue="6">
          <SelectTrigger size="sm" className="w-[128px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3">3 photos</SelectItem>
            <SelectItem value="6">6 photos</SelectItem>
            <SelectItem value="9">9 photos</SelectItem>
            <SelectItem value="12">12 photos</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  );
}
const NICHES = ['Fashion', 'Fitness', 'Travel', 'Beauty', 'Food', 'Gaming'];
export function FieldForm() {
  const [bio, setBio] = useState('Paris-based stylist. Vintage denim, cheap flights, cold brew.');
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="mx-auto grid w-full max-w-[560px] gap-5 sm:grid-cols-2"
    >
      <Field label="Name" required>
        <Input defaultValue="Mia Laurent" />
      </Field>
      <Field label="Niche" hint="Picks the first scenes we suggest.">
        <Select defaultValue="Fashion">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {NICHES.map((niche) => (
              <SelectItem key={niche} value={niche}>
                {niche}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Bio" optional className="sm:col-span-2">
        <Textarea value={bio} onChange={(event) => setBio(event.target.value)} maxLength={150} minRows={2} />
      </Field>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <Button type="submit">Create influencer</Button>
        <Button variant="ghost">Cancel</Button>
      </div>
    </form>
  );
}
