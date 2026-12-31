// Draws the ground of the map: the sea, and the islands with their coast, paths and trees. islands.ts says where
// they are. Each is a picture of its own, so the page stays light and nothing inside mixes with it.

import { MAP_W, SEA_GAP, type Ground, type Pad } from './islands';
import { G, pen, shade } from './svg';

const LINE = '#8a6555', SAND = '#f5e2b8', WOOD = '#dcae78';
const { C, E, P, L, R, Poly } = pen(LINE);
const flat = { s: false } as const;

type XY = [number, number];
/** A drawing that stands at (0, 0), and the room it takes: to both sides, and up. */
interface Decoration { svg: (random: () => number) => string; side: number; up: number }

const pick = <T,>(from: T[], random: () => number) => from[Math.floor(random() * from.length)];
const shadow = (rx: number) => E(3, 1, rx, rx * 0.36, '#5e4238', { s: false, op: 0.13 });

const pine = (green: string, top = green): Decoration => ({
  side: 10, up: 37,
  svg: () => shadow(11) + R(-2, -6, 4, 7, 1, '#a97450', { sw: 1.3 }) +
    [[-5, 10, 13], [-14, 8.5, 12], [-23, 6.5, 13]].map(([y, w, h], i) =>
      P(`M0 ${y - h}L${w} ${y}Q${w * 0.75} ${y + 2.5} ${w / 2} ${y}Q${w / 4} ${y + 2.5} 0 ${y}Q${-w / 4} ${y + 2.5} ${-w / 2} ${y}Q${-w * 0.75} ${y + 2.5} ${-w} ${y}Z`, i === 2 ? top : green, { sw: 1.3 })).join(''),
});
const tree = (green: string, fruit?: string): Decoration => ({
  side: 13, up: 34,
  svg: () => shadow(13) + R(-2.2, -12, 4.4, 13, 1.5, '#b98257', { sw: 1.3 }) +
    P('M-8 -10C-15 -10 -15 -20 -10 -22C-10 -31 1 -34 5 -29C12 -30 15 -21 11 -18C14 -11 7 -8 3 -11C0 -8 -5 -8 -8 -10Z', green, { sw: 1.3 }) +
    E(-3, -24, 4, 3, shade(green, 0.35), flat) +
    (fruit ? [[-7, -16], [1, -19], [7, -23], [6, -14], [-1, -13]].map(([x, y]) => C(x, y, 1.6, fruit, { sw: 0.8 })).join('') : ''),
});
const bush = (green: string, fruit?: string): Decoration => ({
  side: 9, up: 10,
  svg: () => shadow(9) + P('M-7 0C-12 -1 -10 -7 -6 -6C-5 -11 4 -11 5 -7C10 -8 11 -1 7 0Z', green, { sw: 1.2 }) +
    (fruit ? [[-4, -3], [1, -6], [5, -3]].map(([x, y]) => C(x, y, 1.3, fruit, { sw: 0.7 })).join('') : ''),
});
const flower = (colors: string[]): Decoration => ({
  side: 4, up: 5,
  svg: (random) => {
    const color = pick(colors, random);
    return [0, 72, 144, 216, 288].map((a) => E(0, -2, 1.5, 1.7, color, { s: false, t: `rotate(${a})` })).join('') + C(0, 0, 1.2, '#ffe9a3', flat);
  },
});
const tuft = (color: string): Decoration => ({ side: 5, up: 5, svg: () => L('M-4 0L-3 -3M0 0L1 -4M4 0L5 -3', color, 1.2) });
const lamp: Decoration = {
  side: 5, up: 28,
  svg: () => C(0, -22, 7, '#ffeeb0', { s: false, op: 0.55 }) + E(0, 0, 3, 1.4, '#8d8794', { sw: 1 }) + L('M0 0V-18', '#6f6a78', 2) +
    Poly([[-3, -25], [3, -25], [2, -18], [-2, -18]], '#fff0b5', { sw: 1.1 }) + Poly([[-4, -25], [0, -29], [4, -25]], '#7fa5b0', { sw: 1.1 }),
};
const cottage = (roofs: string[], snow = false): Decoration => ({
  side: 19, up: 36,
  svg: (random) => {
    const roof = snow ? '#ffffff' : pick(roofs, random);
    return P('M-17 -7L4 4L20 -4L6 -9Z', '#5e4238', { s: false, op: 0.13 }) + R(-7, -33, 5, 11, 1, '#e9b3a0', { sw: 1.3 }) +
      Poly([[-14, -16], [3, -7], [3, 3], [-14, -6]], '#fff3e2', { sw: 1.3 }) +
      Poly([[3, 3], [17, -5], [17, -14], [10, -26], [3, -7]], '#f4dfcb', { sw: 1.3 }) +
      Poly([[-17, -15], [-7, -31], [10, -28], [2, -5]], roof, { sw: 1.5 }) +
      L('M10 -28L18.5 -12', '#fff8ec', 2.4) + P('M-10 -4V-10Q-8 -13 -5.5 -8V-1.7Z', '#f0a08c', { sw: 1 }) + E(10.5, -10, 2, 3.2, '#ffe58f', { sw: 1 });
  },
});
const snowman: Decoration = {
  side: 9, up: 25,
  svg: () => shadow(9) + C(0, -6, 7, '#ffffff', { sw: 1.3 }) + C(0, -17, 5, '#ffffff', { sw: 1.3 }) + L('M-4 -13Q0 -11 4 -13', '#f08e9b', 2.4) +
    C(-1.8, -18, 0.8, '#5e4238', flat) + C(1.8, -18, 0.8, '#5e4238', flat) + Poly([[0, -17], [-4, -15.8], [0, -15.6]], '#f2a45c', flat),
};

export interface Theme {
  grass: string;
  soil: string;
  /** from large to small, with how many of each to try for a row of places */
  decorations: [Decoration, number][];
}

/** How an island can look. A new theme is only an entry here. */
export const THEMES: Record<string, Theme> = {
  meadow: {
    grass: '#bfe6a3', soil: '#cb9872',
    decorations: [
      [cottage(['#f2a0ab', '#8fcdb5', '#c3b0ec', '#f4bd6e', '#89aee4']), 1], [pine('#86bba0'), 5], [tree('#97d08c'), 1], [tree('#97d08c', '#f0807f'), 1],
      [lamp, 1], [bush('#97d08c', '#f7a8b4'), 2], [bush('#97d08c'), 1], [flower(['#ffffff', '#f7a3bd', '#c9b3f0']), 4], [tuft('#93c986'), 4],
    ],
  },
  snow: {
    grass: '#f3f8fd', soil: '#a9b8d3',
    decorations: [
      [cottage([], true), 1], [snowman, 1], [pine('#8fbfb4', '#ffffff'), 7], [lamp, 1], [bush('#ffffff', '#f0807f'), 3], [tuft('#c5d8ea'), 5],
    ],
  },
};

/** The same numbers every time, so that nothing on the map moves between two visits. */
function dice(seed: number) {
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

/** Leaves of grass that hang over the front of the soil. */
function fringe(points: XY[], grass: string) {
  let svg = '', rest = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length], dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    // clockwise, so the front runs to the left
    for (; rest < length; rest += 8) {
      if (dx > -0.25 * length) continue;
      const x = a[0] + (dx * rest) / length, y = a[1] + (dy * rest) / length;
      svg += `M${at([x - 4, y - 1.5])}Q${at([x - 3, y + 3])} ${at([x, y + 6])}Q${at([x + 3, y + 3])} ${at([x + 4, y - 1.5])}`;
    }
    rest -= length;
  });
  return P(svg, shade(grass, -0.08), { sw: 0.8, s: shade(grass, -0.35) });
}

/** The pads on land, one after the other, as a winding path with stones. A place in the water gets a pier. */
function paths(g: Ground) {
  const door = (p: Pad): XY => [p.x, p.y + 24], shore = (p: Pad): XY => {
    const [a, b] = edges(g, p.y + 14);
    return p.x < (a + b) / 2 ? [a + 6, p.y + 14] : [b - 6, p.y + 14];
  };
  const stops = g.pads.map((p) => (p.water ? shore(p) : door(p)));
  const lines = stops.slice(1).map((b, i) => {
    const a = stops[i], y = (a[1] + b[1]) / 2;
    return Math.abs(a[1] - b[1]) > 60 ? `M${at(a)}C${at([a[0] + (MAP_W / 2 - a[0]) * 0.75, a[1] - 8])} ${at([b[0] + (MAP_W / 2 - b[0]) * 0.75, y])} ${at(b)}` : `M${at(a)}C${at([(a[0] + b[0]) / 2, a[1] + 8])} ${at([(a[0] + b[0]) / 2, b[1] - 4])} ${at(b)}`;
  }).join('');
  const land = lines && L(lines, '#dfc08f', 15) + L(lines, '#f3dfb4', 12) + L(lines, '#dcc296', 4.5, { dash: '3 13' });
  const piers = g.pads.filter((p) => p.water).map((p) => {
    const [x, y] = shore(p), way = Math.sign(p.x - x), end = p.x - way * 40, n = Math.max(3, Math.round(Math.abs(end - x) / 6));
    const on = (k: number): XY => [x + ((end - x) * k) / n, y - k * 0.8];
    return [1, n - 1].map((k) => L(`M${at(on(k))}v17`, LINE, 4.6) + L(`M${at(on(k))}v16`, '#b98257', 2.4)).join('') +
      Array.from({ length: n }, (_, k) => { const [a, b] = [on(k), on(k + 1)]; return Poly([[a[0], a[1] - 6], [b[0], b[1] - 6], [b[0], b[1] + 6], [a[0], a[1] + 6]], k % 2 ? WOOD : shade(WOOD, 0.18), { sw: 1.2 }); }).join('');
  });
  return { stops, land, piers: piers.join('') };
}

/** Trees, flowers and houses where nothing else is. */
function decorations(g: Ground, theme: Theme, stops: XY[], random: () => number) {
  const placed: { x: number; y: number; svg: string }[] = [];
  // what is taken: left, top, right, bottom
  const taken: [number, number, number, number][] = g.pads.map((p) => [p.x - 60, p.y - 82, p.x + 60, p.y + 36]);
  // in front of the doors and halfway the path
  stops.forEach((b, i) => {
    const a = stops[i - 1];
    if (a) for (const k of [0.2, 0.35, 0.5, 0.65, 0.8]) { const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; taken.push([x - 9, y - 7, x + 9, y + 9]); }
  });
  // around the piers
  g.pads.forEach((p, i) => { if (p.water) taken.push([stops[i][0] - 26, stops[i][1] - 10, stops[i][0] + 26, stops[i][1] + 44]); });
  for (const [what, count] of theme.decorations) {
    for (let left = count * g.rows.length, tries = 0; left > 0 && tries < 90 * g.rows.length; tries++) {
      const y = g.top + 8 + random() * (g.bottom - g.top - 14), [a, b] = edges(g, y), room = b - a - 2 * what.side - 6;
      if (room <= 0) continue;
      const x = a + what.side + 3 + random() * room, box = [x - what.side, y - what.up, x + what.side, y + 3] as const;
      if (taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1])) continue;
      taken.push([...box]);
      placed.push({ x, y, svg: what.svg(random) });
      left--;
    }
  }
  return placed.sort((a, b) => a.y - b.y).map((d) => G(d.svg, `translate(${at([d.x, d.y])})`)).join('');
}

/** An island, in the units of the map. */
export function islandSvg(g: Ground, no: number) {
  const theme = THEMES[g.theme ?? 'meadow'], random = dice(no + 1), { grass, soil } = theme;
  const points = coast(g), d = closed(points), { stops, land, piers } = paths(g);
  /** the shape of the island, grown by `by` and lowered by `down` */
  const grown = (color: string, by: number, down: number) => `<use href="#land" y="${down}" fill="${color}" stroke="${color}" stroke-width="${by * 2}"/>`;
  const wet = g.pads.filter((p) => p.water), pools = (by: number, color: string) => wet.map((p) => E(p.x, p.y + 6, 62 + by, 32 + by, color, flat)).join('');
  const toys = ([[0.36, '#f2a0ab'], [0.62, '#89aee4']] as [number, string][]).map(([k, color]) => {
    const [a, b] = edges(g, g.bottom - 12), x = a + (b - a) * k, y = g.bottom + 26;
    return G(L('M0 0V-13', LINE, 1.8) + P('M-9 -11Q-7 -20 0 -20Q7 -20 9 -11Q6 -13 3 -11Q0 -13 -3 -11Q-6 -13 -9 -11Z', '#fff8ec', { sw: 1.2 }) + P('M-3 -11Q-3 -18 0 -20Q3 -18 3 -11Q0 -13 -3 -11Z', color, { sw: 1 }), `translate(${at([x, y])})`);
  }).join('');
  return `<defs><path id="land" d="${d}" stroke-linejoin="round"/><clipPath id="grass"><use href="#land"/></clipPath></defs>
    ${grown('#9ad2e2', 32, 14)}${pools(9, '#9ad2e2')}${grown('#abdfe9', 25, 13)}${pools(0, '#abdfe9')}
    ${grown(LINE, 17.5, 17)}${grown('#dfc08f', 16, 17)}${grown(LINE, 16.8, 12)}${grown(SAND, 15.5, 12)}
    ${[15, 12, 9, 6, 3].map((y) => grown(LINE, 1.2, y)).join('')}${[14, 11, 8, 5, 2].map((y) => grown(soil, 0, y)).join('')}
    ${fringe(points, grass)}
    <use href="#land" fill="${grass}" stroke="${LINE}" stroke-width="2"/>
    <g clip-path="url(#grass)"><use href="#land" fill="none" stroke="${shade(grass, 0.4)}" stroke-width="6"/>
      ${g.pads.filter((p) => !p.water).map((p) => E(p.x, p.y + 6, 74, 40, shade(grass, 0.28), flat)).join('')}${land}</g>
    ${g.event ? square(g.pads[0]) : ''}${decorations(g, theme, stops, random)}${piers}${toys}${no ? route(g, no) : ''}`;
}

/** The dotted way over the water to the island below. */
const route = ({ bottom }: Ground, no: number) => {
  const side = no % 2 ? 1 : -1, x = MAP_W / 2, from = bottom + 36, to = bottom + SEA_GAP - 8;
  return L(`M${x} ${from}C${x + side * 34} ${from + 12} ${x - side * 34} ${to - 12} ${x} ${to}`, '#ffffff', 3, { dash: '0.1 7' });
};

/** Where the event is built. */
const square = ({ x, y }: Pad) => {
  const shape = (k: number): XY[] => [[x, y - 32 * k], [x + 56 * k, y], [x, y + 32 * k], [x - 56 * k, y]];
  return G(Poly(shape(1), '#cda87c', { sw: 2 }), 'translate(0 6)') + Poly(shape(1), '#f3dfbd', { sw: 2 }) + Poly(shape(0.84), 'none', { s: '#dcb98c', sw: 1.6, dash: '6 4' });
};

const boat = (x: number, y: number, sail: string) => G(
  E(1, 3, 17, 6, '#abdfe9', flat) + P('M-13 -4L12 -2Q9 5 4 5L-6 4Q-11 2 -13 -4Z', WOOD, { sw: 1.4 }) + L('M0 -3V-29', LINE, 1.8) +
  P('M-2 -27Q-12 -18 -12 -7L-2 -6Z', sail, { sw: 1.3 }) + P('M2 -25Q10 -15 10 -5L2 -5Z', '#fff8ec', { sw: 1.3 }), `translate(${x} ${y})`);

/** Waves, and a boat between every two islands. The islands lie on top. */
export function seaSvg(grounds: Ground[], height: number) {
  const random = dice(99), sails = ['#f2a0ab', '#8fcdb5', '#c3b0ec'];
  let svg = '';
  for (let y = 14; y < height; y += 24) {
    for (const from of [0, MAP_W / 2]) svg += G(L('M0 0q3 -4 6.5 0t6.5 0', '#c3e8f1', 1.6), `translate(${at([from + 8 + random() * (MAP_W / 2 - 30), y + random() * 14])})`);
  }
  grounds.slice(1).forEach((g, i) => {
    const under = grounds[i], side = i % 2 ? 1 : -1;
    svg += boat(MAP_W / 2 + side * 158, (g.bottom + under.top) / 2 + 20, sails[i % 3]);
  });
  return svg;
}
