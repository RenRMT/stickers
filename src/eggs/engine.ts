// Easter eggs: little surprises that appear when stickers are arranged in a certain way.
// Each egg is a pure test over the placed stickers plus an overlay drawing. Nothing here
// ever blocks or changes what the player does with their stickers.

import type { StickerDef } from '../art/types';
import type { Placed } from '../state';

/** A placed sticker's world-space footprint (axis-aligned bounds of the rotated artwork). */
export interface Geo {
  p: Placed;
  def: StickerDef;
  /** layer index: higher is drawn on top */
  z: number;
  x: number;
  y: number;
  /** half width / height of the bounds */
  hw: number;
  hh: number;
  top: number;
  bottom: number;
  /** horizontal direction the sticker looks in: characters face left unless flipped */
  dir: 1 | -1;
  /** size relative to the sticker's default scale, for sizing effects */
  k: number;
}

export function geo(p: Placed, def: StickerDef, z: number): Geo {
  const a = (p.r * Math.PI) / 180;
  const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
  const w = (def.box[2] * p.s) / 2, h = (def.box[3] * p.s) / 2;
  const hw = c * w + s * h, hh = s * w + c * h;
  const dir = ((p.f ? 1 : -1) * (Math.cos(a) >= 0 ? 1 : -1)) as 1 | -1;
  const k = Math.max(0.6, Math.min(1.8, p.s / def.scale));
  return { p, def, z, x: p.x, y: p.y, hw, hh, top: p.y - hh, bottom: p.y + hh, dir, k };
}

/** Empty space between two stickers' bounds (0 when they overlap). */
export const gap = (a: Geo, b: Geo) =>
  Math.hypot(Math.max(0, Math.abs(a.x - b.x) - a.hw - b.hw), Math.max(0, Math.abs(a.y - b.y) - a.hh - b.hh));

export type Kind = 'near' | 'facing' | 'inside' | 'group';

export interface EggDef {
  id: string;
  kind: Kind;
  /** shown once found */
  title: string;
  /** shown while still hidden */
  hint: string;
  /** two stickers that show the wish in pictures */
  cast: [string, string];
  /** which of the two is shown while the wish is still hidden, if any */
  clue: 0 | 1 | null;
  /** every smallest set of stickers that can make it come true, wherever they stand */
  ways: string[][];
  /** stickers involved when the egg is active, or null */
  test(w: World): Geo[] | null;
  /** overlay SVG in world coordinates */
  fx(hit: Geo[]): string;
  /** an arrangement around (cx, by: bottom line) that triggers the egg, in layer order (for ?egg=<id>) */
  demo(size: Size, cx: number, by: number): Demo[];
}

/** half width and half height of a sticker at its default scale */
export type Size = (sid: string) => [number, number];
export interface Demo { sid: string; x: number; y: number; f?: boolean }

const list = (sel: Sel) => (typeof sel === 'string' ? [sel] : sel);
const pairs = (a: Sel, b: Sel) => list(a).flatMap((x) => list(b).map((y) => [x, y]));
/** Every choice of `n` from `from`. */
const choose = (from: string[], n: number): string[][] =>
  n <= 0 ? [[]] : from.flatMap((s, i) => choose(from.slice(i + 1), n - 1).map((rest) => [s, ...rest]));
const first = (sel: Sel) => (typeof sel === 'string' ? sel : sel[0]);
/** Stand stickers side by side on one floor line, `space` apart. */
function row(size: Size, sids: string[], cx: number, by: number, space: number): Demo[] {
  const ws = sids.map((s) => size(s));
  const total = ws.reduce((t, [w]) => t + w * 2, 0) + space * (sids.length - 1);
  let x = cx - total / 2;
  return sids.map((sid, i) => {
    const [w, h] = ws[i];
    x += w;
    const d = { sid, x, y: by - h };
    x += w + space;
    return d;
  });
}

export class World {
  private by = new Map<string, Geo>();
  constructor(readonly all: Geo[]) {
    for (const g of all) this.by.set(g.p.sid, g);
  }
  pick(sel: Sel): Geo[] {
    return list(sel).map((s) => this.by.get(s)).filter((g): g is Geo => !!g);
  }
}

/** One sticker id, or a list meaning "any of these". */
type Sel = string | string[];

interface Base {
  id: string;
  title: string;
  hint: string;
  clue?: 0 | 1;
}

/** Best pair (a from `as`, b from `bs`) that passes `ok`, ranked by `score` (lower is better). */
function bestPair(as: Geo[], bs: Geo[], ok: (a: Geo, b: Geo) => boolean, score: (a: Geo, b: Geo) => number) {
  let best: Geo[] | null = null, bestS = Infinity;
  for (const a of as) for (const b of bs) {
    if (a === b || !ok(a, b)) continue;
    const s = score(a, b);
    if (s < bestS) { bestS = s; best = [a, b]; }
  }
  return best;
}

/** Two stickers close together (their bounds within `gap` units). */
export function near(o: Base & { a: Sel; b: Sel; gap?: number; fx: (a: Geo, b: Geo) => string }): EggDef {
  const max = o.gap ?? 40;
  return {
    id: o.id, kind: 'near', title: o.title, hint: o.hint, cast: [first(o.a), first(o.b)], clue: o.clue ?? 0,
    ways: pairs(o.a, o.b),
    test: (w) => bestPair(w.pick(o.a), w.pick(o.b), (a, b) => gap(a, b) <= max, gap),
    fx: ([a, b]) => o.fx(a, b),
    demo: (size, cx, by) => row(size, [first(o.a), first(o.b)], cx, by, 10),
  };
}

/** Is b in front of a (in the direction a looks), within `range` units? */
export function looksAt(a: Geo, b: Geo, range: number) {
  const dx = b.x - a.x, dy = b.y - a.y;
  if (dx * a.dir <= 0) return false;
  const hGap = Math.max(0, Math.abs(dx) - a.hw - b.hw);
  return hGap <= range && Math.abs(dy) <= Math.max(a.hh + b.hh, Math.abs(dx) * 0.8);
}

/** A character looking at something (use Flip to turn them). `mutual`: both look at each other. */
export function facing(o: Base & { who: Sel; at: Sel; range?: number; mutual?: boolean; fx: (who: Geo, at: Geo) => string }): EggDef {
  const range = o.range ?? 320;
  return {
    id: o.id, kind: 'facing', title: o.title, hint: o.hint, cast: [first(o.who), first(o.at)], clue: o.clue ?? 0,
    ways: pairs(o.who, o.at),
    test: (w) => bestPair(w.pick(o.who), w.pick(o.at),
      (a, b) => looksAt(a, b, range) && (!o.mutual || looksAt(b, a, range)), (a, b) => Math.abs(a.x - b.x)),
    fx: ([a, b]) => o.fx(a, b),
    demo: (size, cx, by) => {
      const [t, w] = row(size, [first(o.at), first(o.who)], cx, by, 120);
      return [{ ...t, f: o.mutual }, w];
    },
  };
}

/**
 * A sticker placed in or on another one. `at` picks the point that must land inside `zone`
 * (fractions of the container's bounds: x0, y0, x1, y1): the sticker's centre, or its feet.
 * `layer` optionally requires the sticker to be in front of / behind the container.
 */
export function inside(o: Base & {
  inner: Sel; box: Sel; at?: 'center' | 'feet'; layer?: 'above' | 'below';
  zone?: [number, number, number, number]; fx: (inner: Geo, box: Geo) => string;
}): EggDef {
  const [x0, y0, x1, y1] = o.zone ?? [0.12, 0.1, 0.88, 0.92];
  const pt = (g: Geo) => (o.at === 'feet' ? { x: g.x, y: g.bottom - g.hh * 0.2 } : { x: g.x, y: g.y });
  const ok = (a: Geo, b: Geo) => {
    if (o.layer === 'above' && a.z < b.z) return false;
    if (o.layer === 'below' && a.z > b.z) return false;
    const { x, y } = pt(a);
    const l = b.x - b.hw, t = b.top, W = b.hw * 2, H = b.hh * 2;
    return x >= l + W * x0 && x <= l + W * x1 && y >= t + H * y0 && y <= t + H * y1;
  };
  return {
    id: o.id, kind: 'inside', title: o.title, hint: o.hint, cast: [first(o.inner), first(o.box)],
    ways: pairs(o.inner, o.box),
    // "someone" wants to go in: show where to, not who
    clue: o.clue ?? (typeof o.inner === 'string' || o.inner.length === 1 ? 0 : 1),
    test: (w) => bestPair(w.pick(o.inner), w.pick(o.box), ok, (a, b) => Math.hypot(a.x - b.x, a.y - b.y)),
    fx: ([a, b]) => o.fx(a, b),
    demo: (size, cx, by) => {
      const sb = first(o.box), si = first(o.inner);
      const [bw, bh] = size(sb), [, ih] = size(si);
      const zx = cx - bw + bw * (x0 + x1), zy = by - bh * 2 + bh * (y0 + y1);
      const box = { sid: sb, x: cx, y: by - bh };
      const inner = { sid: si, x: zx, y: o.at === 'feet' ? zy - ih * 0.8 : zy };
      return o.layer === 'below' ? [inner, box] : [box, inner];
    },
  };
}

/**
 * Several stickers standing together: a chain where each one is within `gap` of another.
 * `min` of `members` must take part (default: all), always including every `require`d one.
 */
export function group(o: Base & { members: string[]; min?: number; require?: string[]; gap?: number; fx: (gs: Geo[]) => string }): EggDef {
  const max = o.gap ?? 70;
  const min = o.min ?? o.members.length;
  const need = o.require ?? [];
  const order = [...need, ...o.members.filter((m) => !need.includes(m))];
  return {
    id: o.id, kind: 'group', title: o.title, hint: o.hint, cast: [order[0], order[1]], clue: o.clue ?? (need.length ? 0 : null),
    ways: choose(order.slice(need.length), min - need.length).map((rest) => [...need, ...rest]),
    test: (w) => {
      const gs = w.pick(o.members);
      const seen = new Set<Geo>();
      for (const start of gs) {
        if (seen.has(start)) continue;
        const comp = [start];
        seen.add(start);
        for (let i = 0; i < comp.length; i++) {
          for (const g of gs) if (!seen.has(g) && gap(comp[i], g) <= max) { seen.add(g); comp.push(g); }
        }
        if (comp.length >= min && need.every((sid) => comp.some((g) => g.p.sid === sid))) return comp.sort((a, b) => a.z - b.z);
      }
      return null;
    },
    fx: (gs) => o.fx(gs),
    demo: (size, cx, by) => row(size, order.slice(0, min), cx, by, 20),
  };
}
