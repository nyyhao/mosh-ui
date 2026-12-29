import { access, copyFile, cp, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = new URL('../dist/', import.meta.url);
for (const file of await readdir(dist, { recursive: true })) {
  if (!file.endsWith('.js') && !file.endsWith('.d.ts')) continue;
  const destination = new URL(file, dist);
  const contents = await readFile(destination, 'utf8');
  const imports = new Set();
  const output = contents.replace(
    /((?:from\s+|import\s*\(\s*)['"])(\.\.?\/[^'"]+)(['"])/g,
    (_, start, target, end) => {
      const resolved = path.extname(target) ? target : target + '.js';
      imports.add(resolved);
      return start + resolved + end;
    },
  );
  for (const target of imports) await access(new URL(target, destination));
  await writeFile(destination, output);
}
await cp(new URL('../src/components/mosh/styles/', import.meta.url), new URL('styles/', dist), {
  recursive: true,
});
await copyFile(new URL('../src/styles/fonts.css', import.meta.url), new URL('fonts.css', dist));
await writeFile(
  new URL('styles.css', dist),
  "@import './fonts.css';\n@import './styles/mosh.css';\n@source './**/*.js';\n",
);
