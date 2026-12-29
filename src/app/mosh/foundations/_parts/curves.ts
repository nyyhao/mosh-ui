export type EasingKind = 'cubic' | 'spring';
export type Curve = {
  token: string;
  label: string;
  kind: EasingKind;
  easing: string;
  duration: number;
  use: string;
};
export function parseCubicBezier(value: string): [number, number, number, number] | null {
  const match = /cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/.exec(value);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])];
}
export function cubicBezierAt([x1, y1, x2, y2]: [number, number, number, number], x: number) {
  const bez = (t: number, a: number, b: number) =>
    3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 40; i += 1) {
    t = (lo + hi) / 2;
    if (bez(t, x1, x2) < x) lo = t;
    else hi = t;
  }
  return bez(t, y1, y2);
}
type Stop = {
  value: number;
  position: number | null;
};
export function parseLinear(value: string):
  | {
      value: number;
      position: number;
    }[]
  | null {
  const inner = /linear\(([\s\S]*)\)/.exec(value)?.[1];
  if (!inner) return null;
  const stops: Stop[] = [];
  for (const part of inner.split(',')) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) continue;
    const stopValue = Number(tokens[0]);
    const positions = tokens.slice(1).map((token) => Number(token.replace('%', '')) / 100);
    if (positions.length === 0) stops.push({ value: stopValue, position: null });
    for (const position of positions) stops.push({ value: stopValue, position });
  }
  if (stops.length < 2) return null;
  if (stops[0].position === null) stops[0].position = 0;
  if (stops[stops.length - 1].position === null) stops[stops.length - 1].position = 1;
  let max = 0;
  for (const stop of stops) {
    if (stop.position !== null) {
      stop.position = Math.max(stop.position, max);
      max = stop.position;
    }
  }
  for (let i = 1; i < stops.length - 1; i += 1) {
    if (stops[i].position !== null) continue;
    let j = i;
    while (stops[j].position === null) j += 1;
    const start = stops[i - 1].position as number;
    const end = stops[j].position as number;
    const count = j - i + 1;
    for (let k = i; k < j; k += 1) stops[k].position = start + ((end - start) * (k - i + 1)) / count;
  }
  return stops.map((stop) => ({ value: stop.value, position: stop.position as number }));
}
export function linearAt(
  stops: {
    value: number;
    position: number;
  }[],
  x: number,
) {
  if (x <= stops[0].position) return stops[0].value;
  for (let i = 1; i < stops.length; i += 1) {
    const a = stops[i - 1];
    const b = stops[i];
    if (x <= b.position) {
      const span = b.position - a.position;
      return span === 0 ? b.value : a.value + ((b.value - a.value) * (x - a.position)) / span;
    }
  }
  return stops[stops.length - 1].value;
}
export function easingFunction(easing: string): (x: number) => number {
  const bezier = parseCubicBezier(easing);
  if (bezier) return (x) => cubicBezierAt(bezier, x);
  const stops = parseLinear(easing);
  if (stops) return (x) => linearAt(stops, x);
  return (x) => x;
}
export function easingPath(easing: string, width: number, height: number, range: [number, number], samples = 160) {
  const fn = easingFunction(easing);
  const [min, max] = range;
  const y = (value: number) => height - ((value - min) / (max - min)) * height;
  let d = '';
  for (let i = 0; i <= samples; i += 1) {
    const x = i / samples;
    d += `${i === 0 ? 'M' : 'L'}${(x * width).toFixed(2)},${y(fn(x)).toFixed(2)}`;
  }
  return d;
}
