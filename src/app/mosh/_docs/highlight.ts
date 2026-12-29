type TokenKind =
  'comment' | 'string' | 'keyword' | 'component' | 'tag' | 'attr' | 'number' | 'punct' | 'fn' | 'plain';
const KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'default',
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'of',
  'in',
  'while',
  'new',
  'await',
  'async',
  'type',
  'interface',
  'extends',
  'as',
  'typeof',
  'keyof',
  'satisfies',
  'true',
  'false',
  'null',
  'undefined',
  'this',
  'switch',
  'case',
  'break',
  'try',
  'catch',
  'finally',
  'throw',
  'void',
]);
export const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function highlightTsx(code: string): string {
  const out: string[] = [];
  const push = (kind: TokenKind, text: string) => {
    out.push(kind === 'plain' ? escapeHtml(text) : `<span class="tok-${kind}">${escapeHtml(text)}</span>`);
  };
  let i = 0;
  let inTag = false;
  let braceDepthInTag = 0;
  while (i < code.length) {
    const rest = code.slice(i);
    const ch = code[i];
    if (rest.startsWith('//')) {
      const end = code.indexOf('\n', i);
      const text = end === -1 ? rest : code.slice(i, end);
      push('comment', text);
      i += text.length;
      continue;
    }
    if (rest.startsWith('/*') || rest.startsWith('{/*')) {
      const open = rest.startsWith('{/*') ? 1 : 0;
      const close = code.indexOf('*/', i + 2 + open);
      let end = close === -1 ? code.length : close + 2;
      if (open && code[end] === '}') end += 1;
      push('comment', code.slice(i, end));
      i = end;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      let j = i + 1;
      while (j < code.length && code[j] !== ch) {
        if (code[j] === '\\') j += 1;
        j += 1;
      }
      push('string', code.slice(i, j + 1));
      i = j + 1;
      continue;
    }
    const tagMatch = /^<\/?([A-Za-z][\w.]*)/.exec(rest);
    if (tagMatch && (i === 0 || /[\s({[,;?:=>&|]/.test(code[i - 1]))) {
      const lead = tagMatch[0].startsWith('</') ? '</' : '<';
      push('punct', lead);
      const name = tagMatch[1];
      push(/^[A-Z]/.test(name) ? 'component' : 'tag', name);
      i += tagMatch[0].length;
      inTag = lead === '<';
      braceDepthInTag = 0;
      continue;
    }
    if (inTag) {
      if (ch === '{') braceDepthInTag += 1;
      if (ch === '}') braceDepthInTag = Math.max(0, braceDepthInTag - 1);
      if (braceDepthInTag === 0 && (rest.startsWith('/>') || ch === '>')) {
        const text = rest.startsWith('/>') ? '/>' : '>';
        push('punct', text);
        i += text.length;
        inTag = false;
        continue;
      }
      if (braceDepthInTag === 0) {
        const attr = /^[A-Za-z_][\w-]*(?==)/.exec(rest);
        if (attr) {
          push('attr', attr[0]);
          i += attr[0].length;
          continue;
        }
        const bareAttr = /^[A-Za-z_][\w-]*/.exec(rest);
        if (bareAttr && /\s/.test(code[i - 1] ?? '')) {
          push('attr', bareAttr[0]);
          i += bareAttr[0].length;
          continue;
        }
      }
    }
    const num = /^\d[\d_.]*(?:px|ms|%)?/.exec(rest);
    if (num && !/[\w$]/.test(code[i - 1] ?? '')) {
      push('number', num[0]);
      i += num[0].length;
      continue;
    }
    const ident = /^[A-Za-z_$][\w$]*/.exec(rest);
    if (ident) {
      const word = ident[0];
      if (KEYWORDS.has(word)) push('keyword', word);
      else if (code[i + word.length] === '(') push('fn', word);
      else if (/^[A-Z]/.test(word)) push('component', word);
      else push('plain', word);
      i += word.length;
      continue;
    }
    if (/[{}()[\];,.=<>/:?!&|+*-]/.test(ch)) {
      push('punct', ch);
      i += 1;
      continue;
    }
    push('plain', ch);
    i += 1;
  }
  return out.join('');
}
