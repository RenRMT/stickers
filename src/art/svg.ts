// Tiny SVG-string helpers shared by all artwork.
// Every shape gets the warm dark outline used across the sticker style unless `s: false`.

export const OUT = '#3b2f2f';

export interface O {
  /** stroke colour, or false for no outline */
  s?: string | false;
  /** stroke width */
  sw?: number;
  /** whole-element opacity */
  op?: number;
  /** fill opacity */
  fo?: number;
  /** transform */
  t?: string;
  /** keep stroke width constant under skewed (isometric) transforms */
  ns?: boolean;
}

const n = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, ''));

/**
 * Drawing helpers that outline every shape in `OUT`, unless a shape sets its own stroke.
 * `tint` adjusts every colour before it is drawn.
 */
export function pen(OUT: string, tint: (color: string) => string = (c) => c) {
  function a(fill: string, o: O = {}): string {
    let r = `fill="${tint(fill)}"`;
    if (o.s === false) r += ' stroke="none"';
    else r += ` stroke="${tint(o.s ?? OUT)}" stroke-width="${o.sw ?? 2.5}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.op != null) r += ` opacity="${o.op}"`;
    if (o.fo != null) r += ` fill-opacity="${o.fo}"`;
    if (o.t) r += ` transform="${o.t}"`;
    if (o.ns) r += ' vector-effect="non-scaling-stroke"';
    return r;
  }

  const C = (cx: number, cy: number, r: number, fill: string, o?: O) =>
    `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" ${a(fill, o)}/>`;

  const E = (cx: number, cy: number, rx: number, ry: number, fill: string, o?: O) =>
    `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" ${a(fill, o)}/>`;

  const R = (x: number, y: number, w: number, h: number, rx: number, fill: string, o?: O) =>
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" ${a(fill, o)}/>`;

  const P = (d: string, fill: string, o?: O) => `<path d="${d}" ${a(fill, o)}/>`;

  /** Unfilled stroke path. */
  const L = (d: string, stroke: string = OUT, sw = 2.5, extra: O = {}) => P(d, 'none', { ...extra, s: stroke, sw });

  const Poly = (pts: Array<[number, number]>, fill: string, o?: O) =>
    `<polygon points="${pts.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}" ${a(fill, o)}/>`;

  /** Outlined "sausage" limb or tube: an outline stroke with a coloured stroke on top. */
  function tube(d: string, color: string, w = 9, outline = 2.5) {
    return (
      `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="${w + outline * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${d}" fill="none" stroke="${tint(color)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
    );
  }

  /** Scalloped (cloud / wool / ruff) outline around an ellipse. */
  function scallop(cx: number, cy: number, rx: number, ry: number, count: number, bump: number, fill: string, o?: O) {
    let d = '';
    for (let i = 0; i <= count; i++) {
      const t = (i / count) * Math.PI * 2;
      const x = cx + Math.cos(t) * rx;
      const y = cy + Math.sin(t) * ry;
      if (i === 0) d += `M${n(x)} ${n(y)}`;
      else {
        const tm = ((i - 0.5) / count) * Math.PI * 2;
        const qx = cx + Math.cos(tm) * (rx + bump * 2);
        const qy = cy + Math.sin(tm) * (ry + bump * 2);
        d += ` Q${n(qx)} ${n(qy)} ${n(x)} ${n(y)}`;
      }
    }
    return P(d + 'Z', fill, o);
  }

  /** Simple 5-point star centred on (cx, cy). */
  function star(cx: number, cy: number, r: number, fill: string, o?: O) {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * 0.45 : r;
      const t = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push([cx + Math.cos(t) * rr, cy + Math.sin(t) * rr]);
    }
    return Poly(pts, fill, o);
  }

  return { C, E, R, P, L, Poly, tube, scallop, star };
}

/** Helpers for scenery and objects. Characters have their own pen, see animals/pen.ts. */
export const { C, E, R, P, L, Poly, tube, scallop, star } = pen(OUT);

export const G = (inner: string, t?: string, extra = '') =>
  `<g${t ? ` transform="${t}"` : ''}${extra ? ' ' + extra : ''}>${inner}</g>`;

/** Mirror content horizontally around x = cx. */
export const mir = (inner: string, cx = 60) => G(inner, `matrix(-1 0 0 1 ${cx * 2} 0)`);
/** Content plus its mirror image (for symmetric ears etc). */
export const sym = (inner: string, cx = 60) => inner + mir(inner, cx);

/** Little 4-point sparkle. */
export const sparkle = (cx: number, cy: number, r: number, fill = '#fff') =>
  P(`M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r}Z`, fill, { s: false });

/** Seeded PRNG so decorative scatter (stars, grass) is identical on every render. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
export function shade(hex: string, amt: number) {
  const v = parseInt(hex.slice(1), 16);
  const ch = (x: number) => Math.max(0, Math.min(255, Math.round(amt > 0 ? x + (255 - x) * amt : x * (1 + amt))));
  const r = ch((v >> 16) & 255), g = ch((v >> 8) & 255), b = ch(v & 255);
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
