import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Button, Ground } from '@nyyhao/mosh-ui';
import { Button as DirectButton } from '@nyyhao/mosh-ui/button';
import { IconProvider } from '@nyyhao/mosh-ui/lib/icon-provider';
import { readFile } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';
import path from 'node:path';

assert.equal(Button, DirectButton);
const content = renderToString(
  createElement(
    IconProvider,
    null,
    createElement(Ground, { tone: 'ink' }, createElement(Button, null, 'Print a copy')),
  ),
);
assert.match(content, /data-ground="ink"/);
assert.match(content, /Print a copy/);
for (const file of await readdir('dist', { recursive: true })) {
  if (file.endsWith('.js')) await import('@nyyhao/mosh-ui/' + file.slice(0, -3));
}
const styles = await readFile(new URL('../dist/styles.css', import.meta.url), 'utf8');
assert.ok(styles.includes('@source'));
const input = "@import 'tailwindcss' source(none);\n@import '@nyyhao/mosh-ui/styles.css';";
const result = await postcss([tailwind()]).process(input, { from: path.resolve('smoke.css') });
for (const marker of ['--mosh-pink:', 'Rethink Sans', '.bg-mosh-pink', '.mosh-display', '.font-mosh-body']) {
  assert.ok(result.css.includes(marker), `Missing ${marker} in compiled CSS`);
}
console.log('Package imports, React rendering and Tailwind styles passed.');
