'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from '@/components/mosh/dialog';
import { Button } from '@/components/mosh/button';
import { SwitchRow } from '@/components/mosh/switch';
import { CopyButton } from '@/components/mosh/copy-button';
import { Card } from '@/components/mosh/card';
export function Share() {
  const [download, setDownload] = useState(false);
  const url = 'https://example.org/studies/01' + (download ? '?download=1' : '');
  return (
    <div className="grid min-h-[360px] place-items-center px-5">
      <Card className="w-full max-w-sm gap-4">
        <p className="mosh-kicker text-mosh-muted">Collection / 01</p>
        <h2 className="mosh-display text-4xl">Color studies</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Share collection</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Share color studies</DialogTitle>
            <DialogDescription>Anyone with this example link can view the collection.</DialogDescription>
            <SwitchRow label="Allow downloads" checked={download} onCheckedChange={setDownload} />
            <div className="flex items-center gap-2 rounded-mosh-md bg-mosh-fg/5 p-3">
              <code className="flex-1 truncate text-sm">{url}</code>
              <CopyButton value={url} label="Copy link" />
            </div>
            <DialogClose asChild>
              <Button>Done</Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </Card>
    </div>
  );
}
