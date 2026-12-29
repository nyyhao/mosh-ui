import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadExamples } from '@/app/mosh/_docs/examples/loaders';

import { CATEGORIES, COMPONENT_DOCS, FOUNDATION_DOCS, PATTERN_DOCS } from '@/app/mosh/_docs/registry';
import { readExampleSource, readPatternSource } from '@/app/mosh/_docs/source';
import ts from 'typescript';
const ROOT = process.cwd();
const MOSH_DIR = path.join(ROOT, 'src/components/mosh');
const read = (file: string) => readFileSync(file, 'utf8');
const componentModules = import.meta.glob('/src/components/mosh/*.tsx');
const DOCUMENTED_ELSEWHERE = new Set(['ground']);
describe('docs registry', () => {
  it('has unique slugs and names and known categories', () => {
    const slugs = COMPONENT_DOCS.map((doc) => doc.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const doc of COMPONENT_DOCS) expect(CATEGORIES).toContain(doc.category);
    const patternSlugs = PATTERN_DOCS.map((doc) => doc.slug);
    expect(new Set(patternSlugs).size).toBe(patternSlugs.length);
  });
  it('documents every component file', () => {
    const files = readdirSync(MOSH_DIR)
      .filter((file) => file.endsWith('.tsx'))
      .map((file) => file.replace(/\.tsx$/, ''));
    const documented = new Set(COMPONENT_DOCS.map((doc) => doc.file));
    const missing = files.filter((file) => !documented.has(file) && !DOCUMENTED_ELSEWHERE.has(file));
    expect(missing, `component files without a docs entry: ${missing.join(', ')}`).toEqual([]);
  });
  for (const doc of COMPONENT_DOCS) {
    describe(doc.slug, () => {
      it('exports what the docs import', async () => {
        const load = componentModules[`/src/components/mosh/${doc.file}.tsx`];
        expect(load, `src/components/mosh/${doc.file}.tsx`).toBeDefined();
        const loaded = (await load()) as Record<string, unknown>;
        for (const name of doc.exports) expect(loaded, `${doc.file} exports ${name}`).toHaveProperty(name);
      });
      it('has a loader with every example and playground', async () => {
        const examples = await loadExamples(doc.slug);
        expect(Object.keys(examples).length, `loader for ${doc.slug}`).toBeGreaterThan(0);
        for (const example of doc.examples)
          expect(examples, `example ${example.name}`).toHaveProperty(example.name);
        if (doc.playground) expect(examples).toHaveProperty(doc.playground);
      });
      it('extracts a clean snippet for every example', async () => {
        for (const example of doc.examples) {
          const code = await readExampleSource(doc.slug, example.name);
          expect(code).not.toContain("from '@/");
          const { diagnostics } = ts.transpileModule(code, {
            compilerOptions: { jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ESNext },
            reportDiagnostics: true,
            fileName: 'example.tsx',
          });
          expect(
            diagnostics?.map((d) => d.messageText),
            example.name,
          ).toEqual([]);
          expect(code.startsWith('//'), `${doc.slug} → ${example.name}: ${code.split('\n')[0]}`).toBe(false);
          expect(code).toMatch(new RegExp(`(function|const) ${example.name}\\b`));
        }
      });
      it('documents only props that exist', () => {
        if (!doc.api) return;
        const source = read(path.join(MOSH_DIR, `${doc.file}.tsx`));
        for (const entry of doc.api) {
          for (const prop of entry.props) {
            const name = prop.name.replace(/\?$/, '');
            if (!/^[\w-]+$/.test(name)) continue;
            if (entry.extends && !source.includes(name)) continue;
            expect(
              source.includes(name),
              `${doc.file}.tsx should mention documented prop "${name}" (${entry.name})`,
            ).toBe(true);
          }
        }
      });
    });
  }
  it('wires every pattern and lists real components', async () => {
    const slugs = new Set([...DOCUMENTED_ELSEWHERE, ...COMPONENT_DOCS.map((doc) => doc.slug)]);
    for (const pattern of PATTERN_DOCS) {
      const code = await readPatternSource(pattern.slug);
      expect(code.startsWith('// patterns/')).toBe(false);
      for (const component of pattern.components)
        expect(slugs, `${pattern.slug} lists ${component}`).toContain(component);
    }
  });
  it('has a page for every foundation', () => {
    for (const foundation of FOUNDATION_DOCS) {
      expect(
        existsSync(path.join(ROOT, 'src/app/mosh/foundations', foundation.slug, 'page.tsx')),
        foundation.slug,
      ).toBe(true);
    }
  });
});
