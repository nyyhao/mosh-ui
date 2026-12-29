'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SearchField } from '@/components/mosh/search-field';
export function SearchFieldBasic() {
  const [submitted, setSubmitted] = useState('');
  return (
    <div className="mx-auto flex w-full max-w-[400px] flex-col gap-3">
      <SearchField
        aria-label="Search your assets"
        placeholder="Search your assets"
        onSearch={setSubmitted}
        onClear={() => setSubmitted('')}
      />
      <p className="px-1 text-[13px] font-semibold text-mosh-faint">
        {submitted ? `Searched for “${submitted}”` : 'Type and press Enter. Escape clears.'}
      </p>
    </div>
  );
}
const COMPONENT_NAMES = [
  'Accordion',
  'Avatar',
  'Badge',
  'Button',
  'Checkbox',
  'Dialog',
  'Input',
  'Radio group',
  'Search field',
  'Select',
  'Slider',
  'Switch',
];
export function SearchFieldFiltering() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const timer = useRef<number | null>(null);
  const results = useMemo(
    () => COMPONENT_NAMES.filter((component) => component.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );
  const onChange = (next: string) => {
    setQuery(next);
    setLoading(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLoading(false), 350);
  };
  return (
    <div className="mx-auto flex w-full max-w-[420px] flex-col gap-3">
      <SearchField
        aria-label="Search components"
        placeholder="Search 12 components"
        value={query}
        onChange={(event) => onChange(event.target.value)}
        loading={loading}
        shortcut="/"
        bindShortcut={false}
      />
      <ul
        className="mosh-scroll max-h-[220px] overflow-y-auto rounded-[18px] p-1 ring-1 ring-inset ring-mosh-line"
        data-lenis-prevent
      >
        {results.length ? (
          results.map((component) => (
            <li key={component} className="rounded-[12px] px-3 py-2.5 text-[14px] font-semibold text-mosh-fg">
              {component}
            </li>
          ))
        ) : (
          <li className="px-3 py-6 text-center text-[13px] font-semibold text-mosh-faint">
            No component matches “{query}”.
          </li>
        )}
      </ul>
    </div>
  );
}
export function SearchFieldSizes() {
  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col gap-3">
      <SearchField size="sm" aria-label="Search, small" placeholder="Small" />
      <SearchField
        size="md"
        aria-label="Search, medium"
        placeholder="Medium"
        shortcut="mod+k"
        bindShortcut={false}
      />
      <SearchField size="lg" aria-label="Search, large" placeholder="Large" />
    </div>
  );
}
