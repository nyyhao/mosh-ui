'use client';
import { useEffect, useRef, useState } from 'react';
import { Dropzone, type DropzoneStatus } from '@/components/mosh/dropzone';
const MAX_BYTES = 20 * 1024 * 1024;
export function DropzoneFaceUpload() {
  const [status, setStatus] = useState<DropzoneStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [file, setFile] = useState<{
    name: string;
    url: string;
  } | null>(null);
  const timer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    [],
  );
  const upload = (files: File[]) => {
    const picked = files[0];
    if (!picked) return;
    const url = URL.createObjectURL(picked);
    setFile({ name: picked.name, url });
    setProgress(0);
    setStatus('uploading');
    let done = 0;
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      done = Math.min(100, done + 7 + Math.random() * 12);
      setProgress(done);
      if (done >= 100 && timer.current) {
        window.clearInterval(timer.current);
        setStatus('done');
      }
    }, 140);
  };
  const reset = () => {
    if (timer.current) window.clearInterval(timer.current);
    if (file) URL.revokeObjectURL(file.url);
    setFile(null);
    setProgress(0);
    setStatus('idle');
  };
  return (
    <div className="mx-auto w-full max-w-[560px]">
      <Dropzone
        accept="image/png,image/jpeg,image/webp"
        maxSize={MAX_BYTES}
        title="Drop her face here"
        hint="One photo, face to the camera. PNG, JPG or WebP, up to 20 MB."
        buttonLabel="Choose a photo"
        status={status}
        progress={progress}
        fileName={file?.name}
        previewUrl={file?.url}
        onFiles={upload}
        onCancel={reset}
        onRemove={reset}
      />
    </div>
  );
}
export function DropzoneStates() {
  return (
    <div className="grid w-full gap-4">
      <Dropzone title="Drop a reference photo" hint="We recreate the photo with her face." />
      <Dropzone status="uploading" progress={64} fileName="mirror-selfie.jpg" onCancel={() => {}} />
      <Dropzone status="error" error="“mirror-selfie.heic” isn’t a file type this takes." />
      <Dropzone status="done" fileName="mirror-selfie.jpg" onRemove={() => {}} />
    </div>
  );
}
export function DropzoneNarrow() {
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <Dropzone
        title="Add a product"
        hint="PNG with a clear background works best."
        buttonLabel="Choose"
        accept="image/png"
      />
    </div>
  );
}
