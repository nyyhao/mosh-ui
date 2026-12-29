'use client';
import { useState } from 'react';
import { Check, ChevronDown, HelpCircle } from '@/components/mosh/icons';
import { Button } from '@/components/mosh/button';
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/mosh/popover';
import { cn } from '@/lib/utils';
const MODELS = ['GPT 2.5 Flare', 'GPT 2.5 Sunburst', 'NB2 Lite', 'NB2', 'NB Pro', 'Seedream 5'];
export function PopoverModelPicker() {
  const [open, setOpen] = useState(false);
  const [model, setModel] = useState('NB Pro');
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="mosh-focus mosh-press flex h-[52px] w-56 items-center gap-3 rounded-[16px] bg-mosh-field pl-4 pr-3 text-left ring-1 ring-inset ring-mosh-field-line hover:bg-mosh-field-hover data-[state=open]:bg-mosh-invert data-[state=open]:text-mosh-invert-fg"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.12em] opacity-50">Model</span>
            <span className="mt-1 block truncate text-[14px] font-bold">{model}</span>
          </span>
          <ChevronDown className="size-4 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 p-1.5">
        <p className="mosh-kicker px-3 pb-1.5 pt-2.5 text-[10px] text-mosh-faint">Render model</p>
        <div className="flex flex-col">
          {MODELS.map((option) => {
            const selected = option === model;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setModel(option);
                  setOpen(false);
                }}
                className={cn(
                  'mosh-focus-inset flex min-h-11 items-center justify-between gap-3 rounded-[12px] px-3 text-left text-[14px] font-semibold',
                  selected ? 'bg-mosh-invert text-mosh-invert-fg' : 'hover:bg-mosh-accent-soft',
                )}
              >
                {option}
                {selected ? <Check className="size-4 text-mosh-pink" /> : null}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
export function PopoverExplainer() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="link">
          <HelpCircle />
          How credits work
        </Button>
      </PopoverTrigger>
      <PopoverContent ground="ink" arrow className="w-80">
        <p className="text-[15px] font-extrabold text-mosh-fg">Credits pay for renders</p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-mosh-muted">
          Each model costs a different amount per image. The price sits on the Generate button before you tap it,
          and if a render fails the credits come back.
        </p>
      </PopoverContent>
    </Popover>
  );
}
export function PopoverRename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Beach day carousel');
  const [draft, setDraft] = useState(name);
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-[18px] font-extrabold text-mosh-fg">{name}</p>
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (next) setDraft(name);
          setOpen(next);
        }}
      >
        <PopoverTrigger asChild>
          <Button size="sm" variant="soft">
            Rename
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!draft.trim()) return;
              setName(draft.trim());
              setOpen(false);
            }}
          >
            <label htmlFor="shoot-name" className="text-[13px] font-bold text-mosh-fg">
              Shoot name
            </label>
            <input
              id="shoot-name"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={60}
              className="mt-2 h-11 w-full rounded-[14px] bg-mosh-field px-3.5 text-[14px] font-semibold text-mosh-fg ring-1 ring-inset ring-mosh-field-line focus:outline-none focus-visible:ring-2 focus-visible:ring-mosh-focus"
            />
            <div className="mt-3 flex justify-end gap-2">
              <PopoverClose asChild>
                <Button size="sm" variant="ghost">
                  Cancel
                </Button>
              </PopoverClose>
              <Button size="sm" type="submit" disabled={!draft.trim()}>
                Save
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
}
