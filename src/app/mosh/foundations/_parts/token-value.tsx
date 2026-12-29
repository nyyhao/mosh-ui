'use client';
function shortColor(raw: string) {
  const value = raw.trim();
  if (!value) return '—';
  if (value === 'transparent') return 'none';
  const hex = /^#([0-9a-f]{3,8})$/i.exec(value);
  if (hex) {
    let digits = hex[1].toLowerCase();
    if (digits.length === 3 || digits.length === 4)
      digits = digits
        .split('')
        .map((c) => c + c)
        .join('');
    if (digits.length === 8) {
      const alpha = Math.round((parseInt(digits.slice(6), 16) / 255) * 100);
      return alpha === 100 ? digits.slice(0, 6) : `${digits.slice(0, 6)} ${alpha}%`;
    }
    return digits;
  }
  const rgb = /^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*(?:[/,]\s*([\d.]+%?))?\s*\)$/i.exec(value);
  if (rgb) {
    const toHex = (n: string) => Number(n).toString(16).padStart(2, '0');
    const alpha = rgb[4]
      ? rgb[4].endsWith('%')
        ? parseFloat(rgb[4])
        : Math.round(parseFloat(rgb[4]) * 100)
      : 100;
    const base = `${toHex(rgb[1])}${toHex(rgb[2])}${toHex(rgb[3])}`;
    return alpha === 100 ? base : `${base} ${alpha}%`;
  }
  return value.length > 18 ? `${value.slice(0, 16)}…` : value;
}
export function TokenValue({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={className}
      ref={(el) => {
        if (!el) return;
        const raw = getComputedStyle(el).getPropertyValue(name);
        el.textContent = shortColor(raw);
        el.title = `${name}: ${raw.trim()}`;
      }}
    />
  );
}
