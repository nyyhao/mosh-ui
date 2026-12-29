'use client';
import { useState } from 'react';
import { Button } from '@/components/mosh/button';
import { Checkbox, CheckboxRow } from '@/components/mosh/checkbox';
import { Field, Label } from '@/components/mosh/field';
export function CheckboxBasic() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-captions" defaultChecked />
        <Label htmlFor="checkbox-captions">Include captions</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-originals" />
        <Label htmlFor="checkbox-originals">Keep the uploaded original</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-disabled" disabled defaultChecked />
        <Label htmlFor="checkbox-disabled">Commercial use, included on every plan</Label>
      </div>
    </div>
  );
}
export function CheckboxRows() {
  return (
    <div className="mx-auto w-full max-w-[460px] rounded-[22px] bg-mosh-raised p-1.5 ring-1 ring-inset ring-mosh-raised-line">
      <CheckboxRow label="Photos" description="6 JPGs at full resolution" meta="6 files" defaultChecked />
      <CheckboxRow label="Video" description="The 8 second clip made from photo 2" meta="1 file" defaultChecked />
      <CheckboxRow label="Captions" description="One .txt file with a caption per photo" meta="1 file" />
    </div>
  );
}
const PHOTOS = ['Beach day', 'Café window seat', 'Gym mirror', 'Night out'];
export function CheckboxIndeterminate() {
  const [picked, setPicked] = useState<string[]>(['Beach day', 'Night out']);
  const all = picked.length === PHOTOS.length;
  const some = picked.length > 0 && !all;
  return (
    <div className="mx-auto flex w-full max-w-[380px] flex-col gap-2">
      <div className="flex items-center justify-between gap-3 border-b border-mosh-line px-3 pb-3">
        <div className="flex items-center gap-3">
          <Checkbox
            id="checkbox-all"
            checked={all ? true : some ? 'indeterminate' : false}
            onCheckedChange={() => setPicked(all ? [] : PHOTOS)}
          />
          <Label htmlFor="checkbox-all">Select all</Label>
        </div>
        <span className="text-[12.5px] font-bold tabular-nums text-mosh-faint">
          {picked.length} of {PHOTOS.length}
        </span>
      </div>
      {PHOTOS.map((photo) => (
        <CheckboxRow
          key={photo}
          label={photo}
          checked={picked.includes(photo)}
          onCheckedChange={(checked) =>
            setPicked((prev) => (checked ? [...prev, photo] : prev.filter((item) => item !== photo)))
          }
        />
      ))}
      <Button size="sm" disabled={!picked.length} className="mt-2 self-start">
        Download {picked.length} {picked.length === 1 ? 'photo' : 'photos'}
      </Button>
    </div>
  );
}
export function CheckboxRequired() {
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
      className="mx-auto flex w-full max-w-[440px] flex-col gap-4"
    >
      <Field
        orientation="horizontal"
        label="I have the rights to this face"
        hint="It's you, or you have the person's written consent."
        error={tried && !agreed ? 'Confirm this before uploading a face.' : undefined}
        required
      >
        <Checkbox checked={agreed} onCheckedChange={(checked) => setAgreed(checked === true)} />
      </Field>
      <Button type="submit" className="self-start">
        Upload face
      </Button>
    </form>
  );
}
export function CheckboxSizes() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-2.5">
        <Checkbox id="checkbox-sm" size="sm" defaultChecked />
        <Label htmlFor="checkbox-sm">Small</Label>
      </div>
      <div className="flex items-center gap-3">
        <Checkbox id="checkbox-md" defaultChecked />
        <Label htmlFor="checkbox-md">Medium</Label>
      </div>
    </div>
  );
}
