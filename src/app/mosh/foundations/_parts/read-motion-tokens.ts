import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Curve } from './curves';
const STYLES = path.join(process.cwd(), 'src/components/mosh/styles');
function declaration(css: string, name: string) {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(css);
  return match ? match[1].trim().replace(/\s+/g, ' ') : null;
}
function ms(value: string | null) {
  if (!value) return 0;
  const number = parseFloat(value);
  return value.endsWith('ms') ? number : number * 1000;
}
export type Timing = {
  token: string;
  value: string;
  use: string;
};
export async function readMotionTokens() {
  const [tokens, motion] = await Promise.all([
    readFile(path.join(STYLES, 'tokens.css'), 'utf8'),
    readFile(path.join(STYLES, 'motion.css'), 'utf8'),
  ]);
  const curve = (
    token: string,
    label: string,
    kind: Curve['kind'],
    duration: number,
    use: string,
  ): Curve | null => {
    const easing = declaration(tokens, token);
    return easing ? { token, label, kind, easing, duration, use } : null;
  };
  const press = ms(declaration(tokens, 'mosh-dur-press'));
  const enter = ms(declaration(tokens, 'mosh-dur-enter'));
  const exit = ms(declaration(tokens, 'mosh-dur-exit'));
  const curves = [
    curve(
      'mosh-ease-pop',
      'ease-pop',
      'cubic',
      press,
      'Presses, hovers and small state flips. Overshoots a little.',
    ),
    curve('mosh-ease-out', 'ease-out', 'cubic', enter, 'Entrances and reveals. Settles with no overshoot.'),
    curve('mosh-ease-in', 'ease-in', 'cubic', exit, 'Exits. Accelerates away.'),
    curve(
      'mosh-spring-soft',
      'spring-soft',
      'spring',
      ms(declaration(tokens, 'mosh-spring-soft-duration')),
      'Panels and sheets settling.',
    ),
    curve(
      'mosh-spring-pop',
      'spring-pop',
      'spring',
      ms(declaration(tokens, 'mosh-spring-pop-duration')),
      'Stickers, toasts, sliding pills.',
    ),
    curve(
      'mosh-spring-bounce',
      'spring-bounce',
      'spring',
      ms(declaration(tokens, 'mosh-spring-bounce-duration')),
      'Celebrations only.',
    ),
  ].filter((entry): entry is Curve => entry !== null);
  const timing = (token: string, use: string): Timing | null => {
    const value = declaration(tokens, token);
    return value ? { token: `--${token}`, value, use } : null;
  };
  const animation = (name: string, use: string): Timing | null => {
    const value = declaration(motion, `animate-${name}`);
    if (!value) return null;
    const parts = (value.match(/[^\s(]+(?:\([^)]*\))?/g) ?? []).slice(1);
    const readable = parts
      .filter((part) => !['backwards', 'forwards', 'both', 'infinite', 'linear'].includes(part))
      .map((part) => part.replace(/var\(--mosh-(.+)\)/, '$1'))
      .join(' · ');
    return { token: `animate-${name}`, value: `${readable}${value.includes('infinite') ? ' · loops' : ''}`, use };
  };
  const timings = [
    timing('mosh-dur-press', 'Press and hover on anything pressable'),
    timing('mosh-dur-state', 'Color changes, tile hover, switching states'),
    timing('mosh-dur-enter', 'Menus, sheets and rows coming in'),
    timing('mosh-dur-exit', 'The same things leaving'),
    timing('mosh-spring-soft-duration', 'Paired with spring-soft'),
    timing('mosh-spring-pop-duration', 'Paired with spring-pop'),
    timing('mosh-spring-bounce-duration', 'Paired with spring-bounce'),
    animation('mosh-pop-in', 'A sticker, a menu or a toast slapped on'),
    animation('mosh-rise-in', 'Content rising into place'),
    animation('mosh-shake', 'A wrong value'),
    animation('mosh-wobble', 'Idle jitter for one element'),
    animation('mosh-pulse', 'A live status dot'),
    animation('mosh-spin', 'Spinners, three times slower under reduced motion'),
  ].filter((entry): entry is Timing => entry !== null);
  return { curves, timings };
}
