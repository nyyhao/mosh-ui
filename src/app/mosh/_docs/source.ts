import ts from 'typescript';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const EXAMPLES_DIR = path.join(process.cwd(), 'src/app/mosh/_docs/examples');
type Block = {
  name: string;
  text: string;
};

function splitTopLevel(source: string) {
  const tree = ts.createSourceFile('example.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports: string[] = [];
  const blocks: Block[] = [];
  for (const statement of tree.statements) {
    const text = statement.getText(tree);
    if (ts.isImportDeclaration(statement)) {
      imports.push(text);
      continue;
    }
    const name = ts.isVariableStatement(statement)
      ? statement.declarationList.declarations[0]?.name
      : ts.isFunctionDeclaration(statement) ||
          ts.isTypeAliasDeclaration(statement) ||
          ts.isInterfaceDeclaration(statement) ||
          ts.isClassDeclaration(statement) ||
          ts.isEnumDeclaration(statement)
        ? statement.name
        : null;
    if (name && ts.isIdentifier(name)) blocks.push({ name: name.text, text });
  }
  return { imports, blocks };
}
function uses(text: string, name: string) {
  return new RegExp(`(?<![\\w$])(?:(?<=\\.\\.\\.)|(?<!\\.))${name.replace(/\$/g, '\\$')}(?![\\w$])`).test(text);
}
function pruneImport(statement: string, snippet: string) {
  if (/^import\s+['"]/.test(statement)) return null;
  const typeOnly = /^import\s+type\s/.test(statement);
  const fromMatch = /from\s+(['"][^'"]+['"]);?\s*$/.exec(statement);
  if (!fromMatch) return statement;
  const clause = statement.slice(typeOnly ? 'import type '.length : 'import '.length, fromMatch.index).trim();
  let defaultName: string | null = null;
  let named: string[] = [];
  let namespace: string | null = null;
  const braces = /\{([\s\S]*)\}/.exec(clause);
  if (braces) {
    named = braces[1]
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
  }
  const head = clause
    .replace(/\{[\s\S]*\}/, '')
    .replace(/,\s*$/, '')
    .trim()
    .replace(/,$/, '');
  if (head.startsWith('* as ')) namespace = head.slice(5).trim();
  else if (head) defaultName = head;
  const localName = (spec: string) =>
    spec
      .replace(/^type\s+/, '')
      .split(/\s+as\s+/)
      .pop()!
      .trim();
  const keptNamed = named.filter((spec) => uses(snippet, localName(spec)));
  const keepDefault = defaultName && uses(snippet, defaultName) ? defaultName : null;
  const keepNamespace = namespace && uses(snippet, namespace) ? namespace : null;
  if (!keptNamed.length && !keepDefault && !keepNamespace) return null;
  const parts = [
    keepDefault,
    keepNamespace ? `* as ${keepNamespace}` : null,
    keptNamed.length ? `{ ${keptNamed.join(', ')} }` : null,
  ].filter(Boolean);
  return `import ${typeOnly ? 'type ' : ''}${parts.join(', ')} from ${fromMatch[1]};`;
}
export async function readExampleSource(slug: string, exportName: string): Promise<string> {
  let source: string;
  try {
    source = await readFile(path.join(EXAMPLES_DIR, `${slug}.tsx`), 'utf8');
  } catch {
    return `// examples/${slug}.tsx not found`;
  }
  const { imports, blocks } = splitTopLevel(source);
  const target = blocks.find((block) => block.name === exportName);
  if (!target) return `// ${exportName} not found in examples/${slug}.tsx`;
  const included = new Set<Block>([target]);
  let grew = true;
  while (grew) {
    grew = false;
    const text = [...included].map((block) => block.text).join('\n');
    for (const block of blocks) {
      if (!included.has(block) && uses(text, block.name)) {
        included.add(block);
        grew = true;
      }
    }
  }
  const ordered = blocks.filter((block) => included.has(block));
  const body = ordered
    .map((block) => (block === target ? block.text : block.text.replace(/^export\s+/, '')))
    .join('\n\n');
  const usedImports = imports.map((statement) => pruneImport(statement, body)).filter(Boolean);
  return `'use client';\n\n${usedImports.length ? `${usedImports.join('\n')}\n\n` : ''}${body}\n`
    .replaceAll('@/components/mosh/', '@nyyhao/mosh-ui/')
    .replaceAll('@/lib/utils', '@nyyhao/mosh-ui/lib/cn')
    .replaceAll('@/examples/art', '@nyyhao/mosh-ui/examples/art');
}
const PATTERNS_DIR = path.join(process.cwd(), 'src/app/mosh/_docs/patterns');
export async function readPatternSource(slug: string): Promise<string> {
  try {
    const source = await readFile(path.join(PATTERNS_DIR, `${slug}.tsx`), 'utf8');
    return source;
  } catch {
    return `// patterns/${slug}.tsx not found`;
  }
}
