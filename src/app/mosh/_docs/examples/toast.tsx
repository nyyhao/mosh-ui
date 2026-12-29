'use client';
import { useState } from 'react';
import { Button } from '@/components/mosh/button';
import { toast, Toaster, type ToasterPosition, type ToastType } from '@/components/mosh/toast';
import { jsxProp, Playground, type PlaygroundControl, type PlaygroundValues } from '../Playground';
export function ToastGeneration() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        onClick={() => {
          const id = toast.loading('Rendering 6 photos', {
            description: 'Beach day carousel · about 2 minutes',
            toasterId: 'generation',
          });
          window.setTimeout(() => {
            toast.update(id, {
              type: 'success',
              title: '6 photos ready',
              description: 'Beach day carousel',
              action: { label: 'View', onClick: () => undefined },
            });
          }, 2800);
        }}
      >
        Queue a render
      </Button>
      <Button
        variant="soft"
        onClick={() =>
          toast.error('Render failed', {
            description: 'The credits for this render are back in your balance.',
            action: { label: 'Retry', onClick: () => undefined },
            toasterId: 'generation',
          })
        }
      >
        Fail a render
      </Button>
      <Toaster id="generation" />
    </div>
  );
}
const TYPES = [
  { type: 'default', title: 'Settings saved' },
  { type: 'success', title: 'Face saved' },
  { type: 'info', title: 'Remix works best on a single person' },
  { type: 'warning', title: 'Low on credits' },
  { type: 'error', title: 'Upload failed' },
  { type: 'loading', title: 'Checking your photo' },
] as const;
export function ToastTypes() {
  return (
    <div className="flex max-w-[520px] flex-wrap items-center justify-center gap-2">
      {TYPES.map((entry) => (
        <Button
          key={entry.type}
          size="sm"
          variant="outline"
          className="capitalize"
          onClick={() => {
            const options = { toasterId: 'types', duration: entry.type === 'loading' ? 4000 : undefined };
            if (entry.type === 'default') toast(entry.title, options);
            else toast[entry.type](entry.title, options);
          }}
        >
          {entry.type}
        </Button>
      ))}
      <Toaster id="types" />
    </div>
  );
}
function uploadFace(succeed: boolean) {
  return new Promise<string>((resolve, reject) => {
    window.setTimeout(() => (succeed ? resolve('Mia Laurent') : reject(new Error('too dark'))), 1800);
  });
}
export function ToastPromise() {
  const [succeed, setSucceed] = useState(true);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          onClick={() =>
            toast
              .promise(
                uploadFace(succeed),
                {
                  loading: { title: 'Uploading a face', description: 'Checking that one person is in the photo' },
                  success: (name) => ({
                    title: 'Face saved',
                    description: `${name} is ready for her first shoot.`,
                  }),
                  error: {
                    title: 'We couldn’t use that photo',
                    description: 'The face is too dark. Try a photo in daylight.',
                  },
                },
                { toasterId: 'promise' },
              )
              .catch(() => undefined)
          }
        >
          Pick a cover
        </Button>
        <Button variant="soft" aria-pressed={succeed} onClick={() => setSucceed((value) => !value)}>
          {succeed ? 'Will succeed' : 'Will fail'}
        </Button>
      </div>
      <Toaster id="promise" />
    </div>
  );
}
const PLAYGROUND_CONTROLS: PlaygroundControl[] = [
  {
    type: 'select',
    name: 'type',
    label: 'Type',
    options: ['default', 'success', 'info', 'warning', 'error', 'loading'],
    default: 'success',
  },
  { type: 'text', name: 'title', label: 'Title', default: '6 photos ready', maxLength: 48 },
  { type: 'text', name: 'description', label: 'Description', default: 'Beach day carousel', maxLength: 80 },
  { type: 'boolean', name: 'action', label: 'Action', default: true },
  {
    type: 'select',
    name: 'position',
    label: 'Position',
    options: ['bottom-right', 'bottom-center', 'top-center', 'top-right'],
    default: 'bottom-right',
  },
];
function renderToast(values: PlaygroundValues) {
  const fire = () => {
    const type = values.type as ToastType;
    const options = {
      description: values.description ? String(values.description) : undefined,
      action: values.action ? { label: 'View', onClick: () => undefined } : undefined,
      toasterId: 'playground',
    };
    const title = String(values.title) || 'Notification';
    if (type === 'default') toast(title, options);
    else toast[type](title, options);
  };
  return (
    <>
      <Button size="lg" onClick={fire}>
        Show toast
      </Button>
      <Toaster id="playground" position={values.position as ToasterPosition} />
    </>
  );
}
function toastCode(values: PlaygroundValues) {
  const call = values.type === 'default' ? 'toast' : `toast.${values.type}`;
  const options = [
    values.description ? `  description: ${JSON.stringify(String(values.description))},` : null,
    values.action ? "  action: { label: 'View', onClick: openShoot }," : null,
  ].filter(Boolean);
  const title = JSON.stringify(String(values.title));
  const args = options.length ? `${title}, {\n${options.join('\n')}\n}` : title;
  return `import { toast, Toaster } from '@/components/mosh/toast';\n\n// once, near the root\n<Toaster${jsxProp('position', String(values.position), 'bottom-right')} />\n\n${call}(${args});`;
}
export function ToastPlayground() {
  return <Playground controls={PLAYGROUND_CONTROLS} render={renderToast} code={toastCode} minHeight={200} />;
}
