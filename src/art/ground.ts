// Draws the ground of the map: the sea, and the islands with their coast, paths and trees. islands.ts says where
// they are, and the trees and houses are in src/assets/map/scenery/. Each island is a picture of its own, so the page
// stays light and nothing inside mixes with it.

import { MAP_W, SEA_GAP, type Ground, type Pad } from './islands';
import { G, pen } from './svg';

const LINE = '#8a6555';
const { C, E, P, L, Poly } = pen(LINE);
const flat = { s: false } as const;

type XY = [number, number];

/** A drawing that stands at (0, 0), and the room it takes: to both sides, and up. */
interface Piece { svg: string; side: number; up: number }
/** Inlined, because an svg that is used as a picture can't load other files. */
const PIECES: Record<string, Piece> = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../assets/map/scenery/*.svg', { eager: true, query: '?raw', import: 'default' })).map(([path, file]) => {
    const [left, top] = file.match(/viewBox="([^"]+)"/)![1].split(' ').map(Number);
    return [path.replace(/^.*\/|\.svg$/g, ''), { svg: file.replace(/^[^]*?<svg[^>]*>|<\/svg>\s*$/g, ''), side: -left, up: -top }];
  }),
);
const piece = (name: string, x: number, y: number) => G(PIECES[name].svg, `translate(${at([x, y])})`);

/**
 * Where a decoration likes to stand: between the two columns of places, next to a path, along the edge at the back,
 * or close to what is there already.
 */
type Where = 'middle' | 'path' | 'back' | 'group';

export interface Theme {
  grass: string;
  /** the lighter bands over the grass */
  stripe: string;
  /** pale line along the front of the grass */
  rim: string;
  /** under every place */
  clearing: string;
  soil: string;
  /** the part of the soil that faces right */
  soilDark: string;
  /** a pale layer in the soil */
  layer?: string;
  /** what hangs over the soil: how wide one is, and how deep they hang, in turns. Round, or pointed like a leaf. */
  trim: { color: string; line: string; wide: number; deep: number[]; pointed?: boolean; uneven?: boolean };
  /** from large to small: files in src/assets/map/scenery/ that take turns, where, and how many to try for a row of places */
  decorations: [string[], Where, number][];
  /** parasols on the beach */
  parasols: string[];
}

/**
 * How an island can look. A new theme is only an entry here, and its files. Every theme has its own set of scenery:
 * don't mix them. Keep a place off a ground in the color of its own roof.
 */
export const THEMES: Record<string, Theme> = {
  meadow: {
    grass: '#bfe6a3', stripe: '#c8ebae', rim: '#ddf4c8', clearing: '#d3f0bc', soil: '#d3a27c', soilDark: '#c08a69',
    trim: { color: '#a4d588', line: LINE, wide: 13.7, deep: [7] },
    decorations: [
      [['cottage-pink', 'cottage-green', 'cottage-lilac', 'cottage-orange', 'cottage-blue'], 'middle', 1], [['pine', 'tree', 'pine', 'fruit-tree'], 'back', 4],
      [['lamp'], 'path', 1], [['berry-bush', 'bush'], 'group', 3], [['flower-white', 'flower-pink', 'flower-lilac'], 'group', 5], [['tuft'], 'group', 4],
    ],
    parasols: ['parasol-pink', 'parasol-blue'],
  },
  snow: {
    grass: '#f3f8fd', stripe: '#eaf1fa', rim: '#ffffff', clearing: '#ffffff', soil: '#b9c6de', soilDark: '#a3b1cf',
    trim: { color: '#ffffff', line: '#8a8fb0', wide: 12, deep: [8, 4], uneven: true },
    decorations: [[['snow-cottage'], 'back', 1], [['snowman'], 'back', 1], [['snow-pine'], 'back', 5], [['lamp'], 'back', 1], [['snow-berry-bush'], 'group', 3], [['snow-tuft'], 'group', 5]],
    parasols: [],
  },
  autumn: {
    grass: '#f5dca4', stripe: '#f9e6b9', rim: '#fff3d6', clearing: '#fcefcf', soil: '#bd8263', soilDark: '#a87056',
    trim: { color: '#eda267', line: LINE, wide: 13.2, deep: [6, 8.5], pointed: true },
    decorations: [[['autumn-cottage'], 'middle', 1], [['maple-tree'], 'back', 4], [['pumpkins'], 'group', 2], [['mushrooms'], 'group', 3], [['leaf-pile'], 'group', 4]],
    parasols: [],
  },
  desert: {
    grass: '#f4cba6', stripe: '#f8d8b9', rim: '#fde8d3', clearing: '#fbe2ca', soil: '#d08a72', soilDark: '#bb7564', layer: '#e3a78b',
    trim: { color: '#f0b78c', line: LINE, wide: 18.4, deep: [4.5] },
    decorations: [[['clay-house'], 'middle', 1], [['cactus', 'red-rocks', 'cactus'], 'back', 4], [['barrel-cactus'], 'group', 3], [['dry-grass'], 'group', 5]],
    parasols: [],
  },
  blossom: {
    grass: '#f9dde2', stripe: '#fce8eb', rim: '#fff6f6', clearing: '#fff0f1', soil: '#b99ab0', soilDark: '#a68aa2',
    trim: { color: '#f3a9bd', line: LINE, wide: 9.5, deep: [6.2] },
    decorations: [[['tea-house'], 'middle', 1], [['blossom-tree', 'bamboo', 'blossom-tree'], 'back', 4], [['stone-lantern'], 'path', 1], [['petals'], 'group', 6]],
    parasols: [],
  },
  candy: {
    grass: '#cfeee0', stripe: '#dcf4e9', rim: '#f3fcf7', clearing: '#ebf9f2', soil: '#a97a62', soilDark: '#956a56', layer: '#fff1da',
    trim: { color: '#f9b7c8', line: LINE, wide: 13.2, deep: [8, 4.3], uneven: true },
    decorations: [[['gingerbread-house'], 'middle', 1], [['lollipop'], 'back', 4], [['candy-cane'], 'path', 1], [['gumdrops'], 'group', 3], [['sprinkles'], 'group', 5]],
    parasols: [],
  },
  dusk: {
    grass: '#cfc3ea', stripe: '#d9cff0', rim: '#ebe4fa', clearing: '#e2daf5', soil: '#8f80b5', soilDark: '#7d6fa3',
    trim: { color: '#86bdb6', line: '#6f5f86', wide: 11.1, deep: [5.8, 8.6], pointed: true },
    decorations: [[['dusk-cottage'], 'middle', 1], [['star-tree'], 'back', 4], [['crystals'], 'group', 2], [['glow-mushrooms'], 'group', 3], [['moon-flowers'], 'group', 5]],
    parasols: [],
  },
};

/** Random numbers from 0 to 1, but the same ones every time for the same seed, so that nothing on the map moves between two visits. */
export function dice(seed: number) {
  let a = seed * 7919 + 17;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The left and right edge of the grass at some height. */
function edges({ rows, top, bottom }: Ground, y: number): XY {
  let [left, right] = [rows[0].left, rows[0].right];
  rows.forEach((row, i) => {
    const under = rows[i - 1];
    if (!under) return;
    // the coast changes halfway between two rows
    const middle = (row.y + under.y) / 2 - 8, t = Math.min(1, Math.max(0, (middle + 34 - y) / 68)), k = t * t * (3 - 2 * t);
    left += (row.left - left) * k;
    right += (row.right - right) * k;
  });
  const round = Math.min(76, (bottom - top) / 2), t = Math.max(0, 1 - Math.min(y - top, bottom - y) / round);
  const half = ((right - left) / 2) * Math.max(0, 1 - t ** 2.3) ** (1 / 2.3), middle = (left + right) / 2;
  return [middle - half, middle + half];
}

/** The edge of the grass, clockwise from the top. */
function coast(g: Ground): XY[] {
  const n = Math.ceil((g.bottom - g.top) / 7), left: XY[] = [], right: XY[] = [];
  for (let i = 0; i <= n; i++) {
    // more points where the coast turns
    const y = g.top + ((g.bottom - g.top) * (1 - Math.cos((Math.PI * i) / n))) / 2, [a, b] = edges(g, y);
    right.push([b, y]);
    if (i && i < n) left.push([a, y]);
  }
  return [...right, ...left.reverse()];
}

const at = ([x, y]: XY) => `${+x.toFixed(1)} ${+y.toFixed(1)}`;
const between = (a: XY, b: XY): XY => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** A smooth closed line. */
const closed = (points: XY[]) => `M${at(between(points.at(-1)!, points[0]))}${points.map((p, i) => `Q${at(p)} ${at(between(p, points[(i + 1) % points.length]))}`).join('')}Z`;

/** An open line. */
const line = (points: XY[]) => `M${points.map(at).join('L')}`;

/** The outline `by` further out, or further in below 0. */
function offset(points: XY[], by: number): XY[] {
  const moved = points.map(([x, y], i): XY => {
    const a = points.at(i - 1)!, b = points[(i + 1) % points.length], dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy) || 1;
    return [x + (dy / length) * by, y - (dx / length) * by];
  });
  // in a bay the lines would cross: leave out what comes too close to the coast
  return moved.filter((p) => points.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > Math.abs(by) - 0.5));
}

/** Clockwise, so the front of a shape is where its outline runs to the left. */
const isFront = (a: XY, b: XY) => b[0] < a[0] - 1e-6;
const lower = (by: number) => ([x, y]: XY): XY => [x, y + by];

/** The stretches of an outline for which `test` holds. */
function stretches(points: XY[], test: (a: XY, b: XY) => boolean): XY[][] {
  const found: XY[][] = [], n = points.length, on = points.map((p, i) => test(p, points[(i + 1) % n]));
  const first = on.findIndex((yes, i) => yes && !on.at(i - 1));
  if (first < 0) return on[0] ? [[...points, points[0]]] : [];
  for (let k = 0, open = false; k < n; k++) {
    const i = (first + k) % n;
    if (on[i] && !open) found.push([points[i]]);
    if (on[i]) found.at(-1)!.push(points[(i + 1) % n]);
    open = on[i];
  }
  return found;
}

/** The shape with its front `height` high. */
function raised(points: XY[], height: number): XY[] {
  return points.flatMap((p, i) => {
    const before = isFront(points.at(i - 1)!, p), after = isFront(p, points[(i + 1) % points.length]), low = lower(height)(p);
    return before && after ? [low] : before ? [low, p] : after ? [p, low] : [p];
  });
}

/** The front between two heights. */
const band = (points: XY[], from: number, to: number, color: string, test = isFront) =>
  stretches(points, test)
    .map((part) => P(`${line([...part.map(lower(from)), ...part.map(lower(to)).reverse()])}Z`, color, flat)).join('');

/** The part of the front that faces right, between two heights. */
const facingRight = (points: XY[], from: number, to: number, color: string) =>
  band(points, from, to, color, (a, b) => isFront(a, b) && b[1] - a[1] > 0.577 * (a[0] - b[0]));

/** What hangs over the front of the soil. */
function trim(points: XY[], { color, line: edge, wide, deep, pointed, uneven }: Theme['trim'], random: () => number) {
  let svg = '';
  for (const part of stretches(points, isFront)) {
    const far = [0];
    part.slice(1).forEach((p, i) => far.push(far[i] + Math.hypot(p[0] - part[i][0], p[1] - part[i][1])));
    const along = (d: number): XY => {
      const i = Math.max(1, far.findIndex((f) => f >= d - 1e-6)), k = (d - far[i - 1]) / (far[i] - far[i - 1] || 1), [a, b] = [part[i - 1], part[i]];
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + 0.5];
    };
    const total = far.at(-1)!, sizes = Array.from({ length: Math.max(1, Math.round(total / wide)) }, () => (uneven ? 0.8 + random() * 0.5 : 1));
    const sum = sizes.reduce((a, b) => a + b);
    let from = 0;
    sizes.forEach((size, i) => {
      const a = along(from), b = along((from += (size * total) / sum)), depth = deep[i % deep.length] + (uneven ? random() * 2.5 : 0);
      if (pointed) {
        const side = (p: XY, q: XY) => at([p[0] + (q[0] - p[0]) / 12, p[1] + (q[1] - p[1]) / 12 + depth * 0.7]);
        svg += `M${at(a)}Q${side(a, b)} ${at(lower(depth)(between(a, b)))}Q${side(b, a)} ${at(b)}`;
      } else svg += `M${at(a)}C${at(lower(depth / 0.75)(a))} ${at(lower(depth / 0.75)(b))} ${at(b)}`;
    });
  }
  return P(svg, color, { sw: 1.1, s: edge });
}

const PATH_SAND = '#f5e3bb', PEBBLE = '#e2c48f', DECK = '#dcae78', DECK_DARK = '#c48f62', DECK_TOP = '#ecc99a';
/** The slope of a line that lies flat on the ground. */
const SLOPE = 0.577;

/** The pads on land, one after the other, as a winding path with pebbles. A place in the water gets a pier. */
function paths(g: Ground) {
  const middle = MAP_W / 2;
  const walks = g.pads.map((p) => {
    if (!p.water) return { stop: [p.x, p.y + 24] as XY };
    const [a, b] = edges(g, p.y + 34), way = p.x < (a + b) / 2 ? -1 : 1, end: XY = [p.x - way * 34, p.y + 10];
    const from = way < 0 ? a + 8 : b - 8, start: XY = [from, end[1] + Math.abs(end[0] - from) * SLOPE];
    return { stop: start, pier: pier(start, end) };
  });
  const stops = walks.map((w) => w.stop);
  const curves = stops.slice(1).map((b, i): XY[] => {
    const a = stops[i];
    return Math.abs(a[1] - b[1]) > 60
      ? [a, [a[0] + (middle - a[0]) * 0.75, a[1] - 8], [b[0] + (middle - b[0]) * 0.75, (a[1] + b[1]) / 2], b]
      : [a, [(a[0] + b[0]) / 2, a[1] + 8], [(a[0] + b[0]) / 2, b[1] - 4], b];
  });
  const d = curves.map(([a, p, q, b]) => `M${at(a)}C${at(p)} ${at(q)} ${at(b)}`).join('');
  /** points on the paths, 1 unit or less apart */
  const walked = curves.map(([a, p, q, b]) => Array.from({ length: 400 }, (_, i): XY => {
    const t = i / 399, s = 1 - t, on = (k: 0 | 1) => s ** 3 * a[k] + 3 * s * s * t * p[k] + 3 * s * t * t * q[k] + t ** 3 * b[k];
    return [on(0), on(1)];
  }));
  let pebbles = '';
  for (const points of walked) {
    let far = 0, left = 1;
    points.slice(1).forEach((p, i) => {
      const before = points[i], dx = p[0] - before[0], dy = p[1] - before[1], step = Math.hypot(dx, dy);
      if ((far += step) < 13) return;
      far = 0;
      left = -left;
      const x = p[0] - (dy / step) * 2.4 * left, y = p[1] + (dx / step) * 2.4 * left;
      pebbles += E(x, y, 2.65, 2.2, PEBBLE, { s: false, t: `rotate(${Math.round(Math.atan2(dy, dx) * 57.3)} ${at([x, y])})` });
    });
  }
  return { stops, walked: walked.flat(), land: d && L(d, '#dfc08f', 14.9) + L(d, PATH_SAND, 12.5) + pebbles, piers: walks.map((w) => w.pier ?? '').join('') };
}

/** From the beach to a place in the water. */
function pier([x, y]: XY, end: XY) {
  const way = Math.sign(end[0] - x), long = Math.abs(end[0] - x), wide = 14, thick = 3;
  /** a spot on the deck: `k` along it, `across` from -1 to 1, towards the viewer */
  const on = (k: number, across: number, down = 0): XY => [x + way * (k * long + (across * wide) / 2), y - k * long * SLOPE + (across * wide * SLOPE) / 2 + down];
  const post = ([px, py]: XY, length: number, sw: number) => L(line([[px, py], [px, py + length]]), LINE, sw + 2) + L(line([[px, py], [px, py + length]]), '#c99a6c', sw);
  const top = [on(0, -1), on(1, -1), on(1, 1), on(0, 1)], planks = Math.max(3, Math.round(long / 5));
  const long1 = [on(0, 1), on(1, 1), on(1, 1, thick), on(0, 1, thick)], short = way > 0 ? [] : [on(0, -1), on(0, 1), on(0, 1, thick), on(0, -1, thick)];
  const around = [on(0, -1), on(1, -1), on(1, 1), on(1, 1, thick), on(0, 1, thick), on(0, -1, thick)];
  return [0.5, 0.93].flatMap((k) => [post(on(k, -0.7, 2), 12, 2.6), post(on(k, 0.8, 2), 12, 2.6)]).join('') +
    Poly(around, DECK, { sw: 1.4 }) + Poly(long1, way > 0 ? DECK_DARK : DECK, flat) + (short.length ? Poly(short, DECK_DARK, flat) : '') + Poly(top, DECK_TOP, flat) +
    Array.from({ length: planks - 1 }, (_, i) => L(line([on((i + 1) / planks, -1), on((i + 1) / planks, 1)]), DECK_DARK, 1)).join('') + Poly(around, 'none', { sw: 1.4 }) +
    [0.25, 0.88].map((k) => { const [px, py] = on(k, 0.8, -6); return post([px, py], 6, 2.4) + C(px, py, 1.4, '#fff8ec', flat); }).join('');
}

/** Trees, flowers and houses where nothing else is. */
function decorations(g: Ground, no: number, { decorations: list }: Theme, { stops, walked }: ReturnType<typeof paths>, random: () => number) {
  const placed: { x: number; y: number; name: string }[] = [], small: XY[] = [];
  // what is taken: left, top, right, bottom
  const taken: [number, number, number, number][] = g.pads.map((p) => [p.x - 60, p.y - 82, p.x + 60, p.y + 36]);
  walked.forEach(([x, y], i) => { if (i % 20 === 0) taken.push([x - 9, y - 7, x + 9, y + 9]); });
  // around the piers
  g.pads.forEach((p, i) => { if (p.water) taken.push([stops[i][0] - 30, stops[i][1] - 34, stops[i][0] + 30, stops[i][1] + 20]); });
  const near = (from: XY[], far: number): XY => {
    const [x, y] = from[Math.floor(random() * from.length)], angle = random() * 2 * Math.PI;
    return [x + Math.cos(angle) * far, y + Math.sin(angle) * far * 0.6];
  };
  for (const [names, where, count] of list) {
    for (let done = 0, tries = 0, want = count * g.rows.length, limit = 120 * g.rows.length; done < want && tries < limit; tries++) {
      const name = names[(no + done) % names.length], { side, up } = PIECES[name], lucky = tries < limit / 2;
      let x: number, y: number;
      if (lucky && where === 'path' && walked.length) [x, y] = near(walked, 15);
      // 3 to 5 together, then a new spot
      else if (where === 'group' && small.length && done % 4) [x, y] = near([small.at(-1)!], 13 + random() * 9);
      else {
        y = g.top + 10 + random() * (lucky && where === 'back' ? 60 : g.bottom - g.top - 18);
        const [a, b] = edges(g, y);
        x = lucky && where === 'middle' ? MAP_W / 2 + (random() - 0.5) * 50 : a + random() * (b - a);
      }
      if (y < g.top + 8 || y > g.bottom - 7) continue;
      const [a, b] = edges(g, y);
      if (x - side < a + 3 || x + side > b - 3) continue;
      const box = [x - side, y - up, x + side, y + 3] as const;
      if (taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1])) continue;
      taken.push([...box]);
      placed.push({ x, y, name });
      if (where === 'group') small.push([x, y]);
      done++;
    }
  }
  return placed.sort((a, b) => a.y - b.y).map((d) => piece(d.name, d.x, d.y)).join('');
}

/** How far the drawing goes outside the grass: soil, beach and shallow water. */
const SOIL = 15, BEACH = 11, SHALLOW = 30;

/** Shallow water around the coast and around the places in the water, with a stitch. */
function shallows(g: Ground, land: XY[]) {
  const pools = g.pads.filter((p) => p.water), around = (by: number) => closed(raised(offset(land, by), SOIL));
  const inPool = ([x, y]: XY, p: Pad) => Math.hypot((x - p.x) / 67.5, (y - p.y - 6) / 42.5) < 1;
  const coastal = raised(offset(land, 24.5), SOIL), low = raised(land, SOIL);
  const clear = (p: XY) => low.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 24.5) && !inside(p, land);
  const rings = pools.map((p) => Array.from({ length: 72 }, (_, i): XY => [p.x + Math.cos((i * Math.PI) / 36) * 67.5, p.y + 6 + Math.sin((i * Math.PI) / 36) * 42.5]));
  const stitches = [
    ...stretches(coastal, (a, b) => !pools.some((p) => inPool(a, p) || inPool(b, p))),
    ...rings.flatMap((ring, i) => stretches(ring, (a, b) => clear(a) && clear(b) && !pools.some((p, k) => k !== i && (inPool(a, p) || inPool(b, p))))),
  ];
  const layer = (by: number, color: string) => P(around(by), color, flat) + pools.map((p) => E(p.x, p.y + 6, 43 + by, 18 + by, color, flat)).join('');
  return layer(SHALLOW, '#9ad2e2') + layer(19, '#b4e3ec') + L(stitches.map(line).join(''), '#f4fbfc', 1.5, { dash: '5.5 5' });
}

/** Is the point in the shape? */
const inside = ([x, y]: XY, shape: XY[]) => shape.reduce((yes, a, i) => {
  const b = shape[(i + 1) % shape.length];
  return a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !yes : yes;
}, false);

/** An island, in the units of the map. */
export function islandSvg(g: Ground, no: number) {
  const theme = THEMES[g.theme ?? 'meadow'], random = dice(no + 1), land = coast(g), d = closed(land), walk = paths(g);
  const beach = offset(land, BEACH), sand = closed(raised(beach, SOIL)), soil = closed(raised(land, SOIL));
  let stripes = '';
  for (let y = g.top; y < g.bottom + MAP_W * SLOPE; y += 44) stripes += `M0 ${y}L${MAP_W} ${y - MAP_W * SLOPE}v22L0 ${y + 22}Z`;
  const rim = stretches(offset(land, -1.9), isFront).map(line).join('');
  const parasols = theme.parasols.map((name, i) => {
    const y = g.bottom + SOIL + 5, [a, b] = edges(g, g.bottom - 12);
    return piece(name, a + (b - a) * (0.36 + i * 0.26), y);
  }).join('');
  return `<defs><clipPath id="grass"><path d="${d}"/></clipPath></defs>
    ${shallows(g, land)}
    ${P(sand, '#dfc08f', { sw: 3.4 })}${facingRight(beach, 8, SOIL, '#cfa97c')}${P(closed(raised(beach, SOIL - 5)), '#f5e2b8', flat)}
    ${P(soil, theme.soil, { sw: 3.4 })}${facingRight(land, 0, SOIL, theme.soilDark)}${theme.layer ? band(land, SOIL - 5.8, SOIL - 2.6, theme.layer) : ''}${trim(land, theme.trim, random)}
    <g clip-path="url(#grass)">${P(d, theme.grass, flat)}${P(stripes, theme.stripe, flat)}${L(d, theme.grass, 6)}${L(rim, theme.rim, 1.8)}
      ${g.pads.filter((p) => !p.water).map((p) => E(p.x, p.y + 2, 56, 33, theme.clearing, { s: false, op: 0.85 })).join('')}${walk.land}</g>
    ${L(d, LINE, 1.5)}
    ${g.event ? piece('event-square', g.pads[0].x, g.pads[0].y) : ''}${decorations(g, no, theme, walk, random)}${walk.piers}${parasols}${no ? route(g, no) : ''}`;
}

/** The dotted way over the water to the island below. */
const route = ({ bottom }: Ground, no: number) => {
  const side = no % 2 ? 1 : -1, x = MAP_W / 2, from = bottom + SOIL + BEACH + 6, to = bottom + SEA_GAP - BEACH - 6;
  return L(`M${x} ${from}C${x + side * 34} ${from + 12} ${x - side * 34} ${to - 12} ${x} ${to}`, '#fffdf8', 2.6, { dash: '5 6.4' });
};

/** Waves, and a boat between every two islands. The islands lie on top. The blue check under it is in styles.css. */
export function seaSvg(grounds: Ground[], height: number) {
  const random = dice(99), boats = ['boat-pink', 'boat-green', 'boat-lilac'];
  let svg = '';
  for (let y = 14; y < height; y += 34) {
    for (const from of [0, MAP_W / 2]) svg += G(L('M0 0q3.6 5 7.2 0q3.6 5 7.2 0', '#c9ebf3', 1.8), `translate(${at([from + 8 + random() * (MAP_W / 2 - 30), y + random() * 18])})`);
  }
  grounds.slice(1).forEach((g, i) => {
    const under = grounds[i], side = i % 2 ? 1 : -1;
    svg += piece(boats[i % 3], MAP_W / 2 + side * 166, (g.bottom + under.top) / 2 + 22);
  });
  return svg;
}
