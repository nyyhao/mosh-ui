'use client';
import { useState } from 'react';
import { LogOut, Trash2, UserX } from '@/components/mosh/icons';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogConfirmPhrase,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/mosh/alert-dialog';
import { Button } from '@/components/mosh/button';
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
export function AlertDialogDeletePhotos() {
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="danger">
            <Trash2 />
            Delete 12 photos
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete 12 photos?</AlertDialogTitle>
          <AlertDialogDescription>
            They leave your library and every carousel they are in. This can’t be undone.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep them</AlertDialogCancel>
            <AlertDialogAction
              onConfirm={async () => {
                await wait(1200);
                setDeleted(true);
              }}
            >
              Delete 12 photos
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="text-[13px] font-semibold text-mosh-faint" aria-live="polite">
        {deleted ? '12 photos deleted.' : 'Confirm spins until the request finishes, then closes.'}
      </p>
    </div>
  );
}
export function AlertDialogTypeToConfirm() {
  return (
    <AlertDialog confirmPhrase="DELETE">
      <AlertDialogTrigger asChild>
        <Button variant="outline">
          <UserX />
          Delete account
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent icon={<UserX />}>
        <AlertDialogTitle>Delete your account?</AlertDialogTitle>
        <AlertDialogDescription>
          Your influencers, photos and videos go with it. There is no way to bring them back.
        </AlertDialogDescription>
        <AlertDialogConfirmPhrase />
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction onConfirm={() => wait(1400)}>Delete account</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
export function AlertDialogNeutral() {
  return (
    <AlertDialog tone="neutral">
      <AlertDialogTrigger asChild>
        <Button variant="soft">
          <LogOut />
          Leave the studio
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent icon={<LogOut />}>
        <AlertDialogTitle>Leave without generating?</AlertDialogTitle>
        <AlertDialogDescription>Your prompt and settings for this shoot are not saved yet.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Stay</AlertDialogCancel>
          <AlertDialogAction>Leave</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
