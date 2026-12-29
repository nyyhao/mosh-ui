'use client';
import { useState } from 'react';
import { Coins, RotateCcw } from '@/components/mosh/icons';
import {
  Alert,
  AlertActions,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/mosh/alert';
import { Button } from '@/components/mosh/button';
export function AlertVariants() {
  return (
    <div className="flex w-full max-w-[560px] flex-col gap-3">
      <Alert variant="info">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Two new image models</AlertTitle>
          <AlertDescription>GPT Image 2.5 Flare and Sunburst are in the model picker.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="success">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>6 photos saved to Assets</AlertTitle>
          <AlertDescription>Beach day carousel is ready to download.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="warn">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>40 credits left</AlertTitle>
          <AlertDescription>This photoshoot costs 90. Top up or make fewer photos.</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert variant="danger">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>Render failed</AlertTitle>
          <AlertDescription>The model refused this reference photo. Your 90 credits are back.</AlertDescription>
        </AlertContent>
      </Alert>
    </div>
  );
}
export function AlertLowCredits() {
  return (
    <Alert variant="warn" className="max-w-[560px]">
      <AlertIcon>
        <Coins />
      </AlertIcon>
      <AlertContent>
        <AlertTitle>Not enough credits for 6 photos</AlertTitle>
        <AlertDescription>You have 40 credits. Six photos on this model cost 90.</AlertDescription>
        <AlertActions>
          <Button size="sm">Get credits</Button>
          <Button size="sm" variant="ghost">
            Make 2 photos instead
          </Button>
        </AlertActions>
      </AlertContent>
    </Alert>
  );
}
export function AlertPromo() {
  return (
    <Alert variant="promo" className="max-w-[560px]">
      <AlertIcon />
      <AlertDescription className="min-w-0 flex-1">UltraReal selfies come with Atelier.</AlertDescription>
      <AlertActions>
        <Button size="sm">Upgrade</Button>
      </AlertActions>
    </Alert>
  );
}
export function AlertDismissible() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex w-full max-w-[560px] flex-col items-start gap-3">
      {visible ? (
        <Alert variant="info" dismissible onDismiss={() => setVisible(false)}>
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Daily bonus credits</AlertTitle>
            <AlertDescription>
              Atelier and Maison collect 25 to 150 bonus credits a day in the studio.
            </AlertDescription>
          </AlertContent>
        </Alert>
      ) : (
        <Button size="sm" variant="soft" onClick={() => setVisible(true)}>
          <RotateCcw />
          Show it again
        </Button>
      )}
    </div>
  );
}
