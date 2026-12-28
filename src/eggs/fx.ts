// Overlay drawings for easter eggs, in world coordinates. Each element sits in a positioned
// <g> with an animated child (CSS in styles.css), so the static frame used for the PNG export
// shows everything at rest.

import { OUT } from '../art/svg';
import type { Geo } from './engine';

const f = (v: number) => (Math.round(v * 10) / 10).toString();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FONT = `font-family="ui-rounded, 'Nunito', 'Segoe UI', system-ui, sans-serif" font-weight="800"`;
const ST = `stroke="${OUT}" stroke-linejoin="round" stroke-linecap="round"`;

/** Positioned group whose content pops in; `cls` animates the content after that. */
export const at = (x: number, y: number, k: number, inner: string, cls = '', delay = 0) =>
  `<g transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(2)})"><g class="fx-pop" style="animation-delay:${delay}s">` +
  (cls ? `<g class="${cls}">${inner}</g>` : inner) + '</g></g>';

/** Animated element with a phase offset, so repeating loops don't move in lockstep. */
const anim = (cls: string, inner: string, phase: number) => `<g class="${cls}" style="animation-delay:${-phase}s">${inner}</g>`;

// --- icons (drawn around 0,0, about 30 units across) ------------------------------

export const ICON = {
  heart: (c = '#ff6b8a') => `<path d="M0 9 C-17 -3 -10 -18 0 -9 C10 -18 17 -3 0 9 Z" fill="${c}" ${ST} stroke-width="2.2"/>`,
  note: (c = '#7a5cff') =>
    `<ellipse cx="-5" cy="8" rx="7" ry="5.2" fill="${c}" ${ST} stroke-width="2.2" transform="rotate(-20 -5 8)"/>` +
    `<path d="M1.5 7 V-14 Q8 -11 11 -5" fill="none" ${ST} stroke-width="3"/>`,
  star: (c = '#ffd23f') => {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 ? 6.5 : 15, t = -Math.PI / 2 + (i * Math.PI) / 5;
      return `${f(Math.cos(t) * r)},${f(Math.sin(t) * r)}`;
    }).join(' ');
    return `<polygon points="${pts}" fill="${c}" ${ST} stroke-width="2.2"/>`;
  },
  bulb: () =>
    `<path d="M-6 6 Q-13 -1 -13 -6 A13 13 0 1 1 13 -6 Q13 -1 6 6 Z" fill="#fff38a" ${ST} stroke-width="2.2"/>` +
    `<rect x="-6" y="6" width="12" height="8" rx="2" fill="#c9cfd6" ${ST} stroke-width="2"/>` +
    `<path d="M-3 -2 L0 3 L3 -2" fill="none" stroke="#e8a21a" stroke-width="2" stroke-linecap="round"/>`,
  check: () => `<path d="M-11 0 L-3 8 L12 -9" fill="none" stroke="#3fae6a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  sparkle: (c = '#ffe066', r = 10) =>
    `<path d="M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r} Z" fill="${c}" ${ST} stroke-width="1.6"/>`,
  coin: () => `<ellipse rx="9" ry="9" fill="#ffd23f" ${ST} stroke-width="2"/><path d="M0 -4 V4" stroke="#e8a21a" stroke-width="2.4" stroke-linecap="round"/>`,
  drop: (c = '#6cc6ff') => `<path d="M0 -10 Q8 2 0 8 Q-8 2 0 -10 Z" fill="${c}" ${ST} stroke-width="1.8"/>`,
  bird: (c = '#5aa9e6') =>
    `<path d="M-14 2 Q-10 -12 4 -8 L12 -12 L10 -4 Q12 8 -2 8 Q-10 8 -14 2 Z" fill="${c}" ${ST} stroke-width="2"/>` +
    `<path d="M-2 -2 Q4 -6 6 2" fill="none" ${ST} stroke-width="1.8"/><circle cx="-8" cy="-3" r="1.6" fill="${OUT}"/>` +
    `<path d="M-14 -1 L-20 1 L-14 3 Z" fill="#ffb347" ${ST} stroke-width="1.4"/>`,
};

// --- speech bubbles ---------------------------------------------------------------

interface SayOpts {
  /** icon markup instead of text */
  icon?: string;
  /** which side the bubble leans to (default: the way the sticker looks) */
  side?: number;
  /** extra offset from the default anchor above the sticker */
  dx?: number;
  dy?: number;
  delay?: number;
  fill?: string;
}

/** Speech bubble above a sticker, with its tail pointing at the sticker's top edge. */
export function say(g: Geo, text: string, o: SayOpts = {}) {
  const side = Math.sign(o.side ?? g.dir) || 1;
  const w = o.icon ? 54 : Math.max(54, text.length * 13.2 + 30);
  const h = 44, r = h / 2, top = -h - 16, bot = -16, cx = side * 14;
  const L = cx - w / 2, R = cx + w / 2;
  const body =
    `<path d="M${L + r} ${top} H${R - r} A${r} ${r} 0 0 1 ${R - r} ${bot} H${cx + 9} L0 0 L${cx - 7} ${bot} H${L + r} A${r} ${r} 0 0 1 ${L + r} ${top} Z" ` +
    `fill="${o.fill ?? '#ffffff'}" ${ST} stroke-width="2.6"/>`;
  const mid = (top + bot) / 2;
  const content = o.icon
    ? `<g transform="translate(${cx} ${mid})">${o.icon}</g>`
    : `<text x="${cx}" y="${mid + 8}" text-anchor="middle" font-size="23" fill="${OUT}" ${FONT}>${esc(text)}</text>`;
  const x = g.x + side * g.hw * 0.3 + (o.dx ?? 0), y = g.top + 6 + (o.dy ?? 0);
  return at(x, y, Math.min(g.k, 1.3), body + content, 'fx-bob', o.delay ?? 0);
}

// --- particles --------------------------------------------------------------------

/** Icons rising and fading above a sticker (hearts, notes, Zs, bubbles...). */
export function rise(g: Geo, icons: string[], o: { spread?: number; dy?: number; dx?: number } = {}) {
  const spread = (o.spread ?? 0.45) * g.hw;
  const n = icons.length;
  return icons.map((ic, i) => {
    const t = n === 1 ? 0 : i / (n - 1) - 0.5;
    const x = g.x + (o.dx ?? 0) + t * 2 * spread, y = g.top + 8 + (o.dy ?? 0) - Math.abs(t) * 10;
    return at(x, y, g.k * 0.85, anim('fx-rise', ic, i * 0.75), '', i * 0.08);
  }).join('');
}

export const hearts = (g: Geo, n = 3) => rise(g, Array.from({ length: n }, () => ICON.heart()));
export const notes = (g: Geo, colors = ['#7a5cff', '#ff6b8a', '#3fb6a8']) => rise(g, colors.map((c) => ICON.note(c)), { spread: 0.6 });
export const zzz = (g: Geo, dx = 0) =>
  rise(g, [20, 26, 32].map((s) => `<text font-size="${s}" text-anchor="middle" fill="#ffffff" stroke="${OUT}" stroke-width="2.2" paint-order="stroke" ${FONT}>Z</text>`), { spread: 0.25, dx });
export const steam = (g: Geo, dx = 0, color = '#ffffff') =>
  rise(g, [9, 12, 8].map((r) => `<circle r="${r}" fill="${color}" fill-opacity="0.9" ${ST} stroke-width="1.8"/>`), { spread: 0.2, dx });
export const waterBubbles = (g: Geo, dx = 0) =>
  rise(g, [6, 9, 5, 7].map((r) => `<circle r="${r}" fill="#dff6ff" fill-opacity="0.7" stroke="#3b7fa6" stroke-width="1.8"/>`), { spread: 0.3, dx });

/** Twinkling sparkles around a sticker's edges. */
export function sparkles(g: Geo, color = '#ffe066', n = 5) {
  const spots: Array<[number, number, number]> = [[-0.95, -0.75, 1], [0.9, -0.55, 0.8], [-0.8, 0.35, 0.7], [0.95, 0.45, 0.9], [0.1, -1.08, 0.75], [-0.3, 0.9, 0.6]];
  return spots.slice(0, n).map(([sx, sy, s], i) =>
    at(g.x + sx * g.hw, g.y + sy * g.hh, g.k * s, anim('fx-twinkle', ICON.sparkle(color, 11), i * 0.37), '', i * 0.06),
  ).join('');
}

/** Pulsing starburst, e.g. a camera flash. */
export function burst(x: number, y: number, k: number, color = '#fff7b0') {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 14 : 34, t = (i * Math.PI) / 12;
    return `${f(Math.cos(t) * r)},${f(Math.sin(t) * r)}`;
  }).join(' ');
  return at(x, y, k, `<polygon points="${pts}" fill="${color}" fill-opacity="0.75" stroke="#ffd23f" stroke-width="2.4" stroke-linejoin="round"/>`, 'fx-pulse');
}

/** Soft light cone from a sticker's eyes towards another sticker (torch, gaze). */
export function beam(a: Geo, b: Geo, color = '#fff3a0') {
  const ex = a.x + a.dir * a.hw * 0.55, ey = a.top + a.hh * 0.75;
  const bx = b.x - a.dir * b.hw * 0.3;
  const d = `M${f(ex)} ${f(ey)} L${f(bx)} ${f(b.top + b.hh * 0.25)} L${f(bx)} ${f(b.bottom - b.hh * 0.25)} Z`;
  return `<g class="fx-pop"><path class="fx-glow" d="${d}" fill="${color}" fill-opacity="0.45"/></g>`;
}

/** Dashed looping flight path around a sticker (bees, butterflies). */
export function flightPath(g: Geo, color = OUT) {
  const r = Math.max(g.hw * 1.6, 40);
  const d = `M${f(-r)} 0 C${f(-r)} ${f(-r * 0.9)} ${f(r * 0.2)} ${f(-r * 0.9)} 0 0 S${f(r)} ${f(r * 0.7)} ${f(r)} 0`;
  return at(g.x, g.y, 1, `<path class="fx-dash" d="${d}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round" opacity="0.7"/>`);
}

/** Falling drops above a sticker (watering, rain). */
export function drops(g: Geo, color = '#6cc6ff') {
  return [-0.4, 0, 0.4, -0.2, 0.2].map((t, i) =>
    at(g.x + t * g.hw * 1.4, g.top - 30 - (i % 2) * 18, g.k * 0.8, anim('fx-fall', ICON.drop(color), i * 0.45), '', i * 0.05),
  ).join('');
}

/** Bounds around several stickers, usable wherever a single Geo is expected. */
export function around(gs: Geo[]): Geo {
  const l = Math.min(...gs.map((g) => g.x - g.hw)), r = Math.max(...gs.map((g) => g.x + g.hw));
  const t = Math.min(...gs.map((g) => g.top)), b = Math.max(...gs.map((g) => g.bottom));
  const k = gs.reduce((s, g) => s + g.k, 0) / gs.length;
  return { ...gs[0], x: (l + r) / 2, y: (t + b) / 2, hw: (r - l) / 2, hh: (b - t) / 2, top: t, bottom: b, k };
}

/** Confetti twinkling around a group. */
export function confetti(gs: Geo[]) {
  const g = around(gs);
  const cols = ['#ff6b8a', '#ffd23f', '#5cc9a7', '#7a5cff', '#6cc6ff'];
  return Array.from({ length: 12 }, (_, i) => {
    const t = i / 12, x = g.x + Math.cos(t * 6.283 + 0.4) * g.hw * 1.05, y = g.y + Math.sin(t * 6.283 + 0.4) * g.hh * 0.95 - g.hh * 0.1;
    const shape = i % 3 === 0 ? ICON.star(cols[i % 5]) : `<rect x="-5" y="-8" width="10" height="16" rx="2" fill="${cols[i % 5]}" ${ST} stroke-width="1.6" transform="rotate(${i * 37})"/>`;
    return at(x, y, 0.7, anim('fx-twinkle', shape, i * 0.21), '', i * 0.03);
  }).join('');
}

/** A single icon popped in at a point. */
export const icon = (x: number, y: number, k: number, svg: string, cls = 'fx-bob') => at(x, y, k, svg, cls);
