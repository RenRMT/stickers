// Prop stickers of the New Year scene: things for the party, and fireworks for the sky above it.

import { shade } from '../../svg';
import { ip, line, poly, stand, type Pt } from '../isoprop';
import { C, CREAM, E, G, INK, L, OUT, P, R, clip, dots, eye, tube } from './parts';

const GOLD = '#fddb8b', PINK = '#f4a9b8', BLUE = '#a9cbe8', MINT = '#a9dcc6', LILAC = '#cab4ea';

const f = (v: number) => +v.toFixed(1);
const polar = (r: number, deg: number): Pt => [Math.cos((deg * Math.PI) / 180) * r, Math.sin((deg * Math.PI) / 180) * r];
/** Path of a star with `n` points around (x, y). */
const starPath = (x: number, y: number, r: number, n = 5, k = 0.55) =>
  'M' + Array.from({ length: n * 2 }, (_, i) => polar(i % 2 ? r * k : r, -90 + (i * 180) / n)).map(([a, b]) => `${f(x + a)} ${f(y + b)}`).join(' L') + ' Z';
/** Path of a heart, about 2 r wide, around (x, y). */
const heartPath = (x: number, y: number, r: number) =>
  `M${x} ${f(y + r * 0.85)} C${f(x - r * 1.75)} ${f(y - r * 0.2)} ${f(x - r * 0.85)} ${f(y - r * 1.3)} ${x} ${f(y - r * 0.42)} C${f(x + r * 0.85)} ${f(y - r * 1.3)} ${f(x + r * 1.75)} ${f(y - r * 0.2)} ${x} ${f(y + r * 0.85)} Z`;
/** Star with rounded points. `w` is how much is rounded off, `out` the width of its outline. */
const softStar = (x: number, y: number, r: number, c: string, w: number, out: number, o: { n?: number; k?: number; t?: string } = {}) => {
  const d = starPath(x, y, r, o.n, o.k);
  return (out ? P(d, OUT, { sw: w + out * 2, t: o.t }) : '') + P(d, c, { s: c, sw: w, t: o.t });
};
const cheeks = (x: number, y: number, dx: number, k = 1) => E(x - dx, y, 4.4 * k, 2.9 * k, '#f09a94', { s: false, op: 0.75 }) + E(x + dx, y, 4.4 * k, 2.9 * k, '#f09a94', { s: false, op: 0.75 });
const smile = (x: number, y: number, w = 4) => L(`M${x - w} ${y} Q${x} ${y + w * 1.2} ${x + w} ${y}`, INK, 2.2);

// --- party ----------------------------------------------------------------------------------

/** Street clock in a party hat, one minute to twelve. */
export const partyClock = () => {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const [a, b] = polar(37, i * 30), [c, d] = polar(i % 3 ? 33 : 29, i * 30);
    return `M${f(a)} ${f(b)} L${f(c)} ${f(d)}`;
  }).join(' ');
  return E(0, 128, 34, 11, '#6f7bad') + R(-22, 108, 44, 18, 7, '#8b97c7') + R(-8, 44, 16, 68, 5, '#8b97c7') + L('M-3 52 V102', '#b4bddf', 3) + R(-13, 74, 26, 8, 4, GOLD) +
    P('M-6 58 C-30 44 -34 66 -22 70 C-14 70 -8 64 0 60 C8 64 14 70 22 70 C34 66 30 44 6 58 Z', '#ee7f8e') + C(0, 59, 6, '#f5a3ac') +
    C(0, 0, 53, GOLD) + C(0, 0, 44, CREAM) + L('M-47 -14 A49 49 0 0 1 -20 -44', '#fff3cd', 4) + L(ticks, '#a5816b', 3) +
    L('M0 0 L-3.4 -33', INK, 4.5) + L('M0 0 L-1 -21', '#ee7f8e', 5.5) + C(0, 0, 4.5, INK, { s: false }) +
    G(clip('ny-clock-hat', '<path d="M-22 0 L0 -42 L22 0 Q0 9 -22 0 Z"/>', P('M-22 0 L0 -42 L22 0 Q0 9 -22 0 Z', '#8f9be0', { s: false }) + L('M-26 -10 L22 -22 M-22 4 L28 -8', GOLD, 6)) +
      P('M-22 0 L0 -42 L22 0 Q0 9 -22 0 Z', 'none') + dots([[-5, -43, 6], [5, -43, 6], [0, -49, 6]], PINK, { sw: 2 }), 'translate(17 -48) rotate(18)');
};

/** Balloons on strings, tied to a little gift. */
export const balloonBunch = () => {
  const shine = (x: number, y: number) => L(`M${x} ${y} q2 -8 9 -10`, '#ffffff', 4, { op: 0.8 });
  const round = (x: number, y: number, c: string) => P(`M${x - 5} ${y + 31} h10 l-5 -8 Z`, c, { sw: 2.2 }) + E(x, y, 23, 27, c) + shine(x - 13, y - 6);
  return L('M0 66 Q-26 10 -40 -26 M0 66 Q-4 6 -14 -60 M0 66 Q8 10 22 -34 M0 66 Q30 20 46 -2 M0 66 Q-12 20 -20 -2', '#8a6b5f', 2.2) +
    round(-42, -50, BLUE) + round(46, -30, MINT) + P(starPath(-8, -92, 37), GOLD, { sw: 3 }) + shine(-22, -92) +
    P(heartPath(28, -62, 26), '#ee7f8e') + shine(10, -66) + round(-14, -24, LILAC) +
    R(-17, 64, 34, 28, 5, PINK) + R(-20, 58, 40, 12, 4, '#f7bcc8') + R(-4, 58, 8, 34, 1, GOLD, { sw: 2 }) + P('M0 58 C-18 40 -22 58 0 58 C22 58 18 40 0 58 Z', GOLD, { sw: 2.2 });
};

/** Padded table with a snowy cloth, donuts, a cake and punch. */
export const snackTable = () => {
  const w = 40, d = 22, h = 62;
  const L0 = ip(-w / 2, d / 2, h), M0 = ip(w / 2, d / 2, h), R0 = ip(w / 2, -d / 2, h), B0 = ip(-w / 2, -d / 2, h);
  const down = ([x, y]: Pt, by = h): Pt => [x, y + by];
  const at = (p: Pt) => p.map(f).join(' ');
  /** Point 13 px from corner `a`, on the way to `b`. */
  const near = (a: Pt, b: Pt): Pt => { const k = 13 / Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  const corners = [B0, R0, down(R0), down(M0), down(L0), L0];
  const outline = 'M' + corners.map((p, i) => `${at(near(p, corners[(i + 5) % 6]))} Q${at(p)} ${at(near(p, corners[(i + 1) % 6]))}`).join(' L') + ' Z';
  const scallops = (from: Pt, to: Pt, n: number, c: string) => {
    const a = down(from, -2), b = down(to, -2), on = (k: number, by: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + by];
    return P(`M${at(a)} L${at(down(a, 13))} ` + Array.from({ length: n }, (_, i) => `Q${at(on((i + 0.5) / n, 28))} ${at(on((i + 1) / n, 13))}`).join(' ') + ` L${at(b)} Z`, c, { s: '#cdbba8', sw: 2 });
  };
  const donut = (x: number, y: number, c: string) => E(x, y, 10, 7.5, '#e6b77c') + E(x, y - 2, 9, 5.6, c, { s: false }) + E(x, y - 2, 2.6, 1.6, '#c58f58', { s: false });
  const cake = E(0, 0, 24, 9, '#dfe4f2') + P('M-18 -22 V-4 Q0 6 18 -4 V-22 Z', PINK) + P('M-18 -24 Q-18 -10 -12 -12 Q-7 -4 -2 -12 Q3 -3 8 -11 Q13 -6 18 -14 V-24 Z', CREAM, { sw: 2 }) + E(0, -24, 18, 7, CREAM) +
    [-9, 0, 9].map((x) => R(x - 2, -42, 4, 17, 1.5, x ? BLUE : MINT, { sw: 1.8 }) + P(`M${x} -52 q5 6 0 9 q-5 -3 0 -9 Z`, '#f9b45f', { sw: 1.6 })).join('');
  const punch = P('M-19 -20 C-19 4 19 4 19 -20 Z', '#dff0f3') + P('M-17 -14 C-14 1 14 1 17 -14 Z', '#f39aa4', { s: false }) + E(0, -20, 19, 6.5, '#f7b5bc') + dots([[-6, -20, 2.6], [4, -22, 2.6], [8, -18, 2.2]], '#fde6a0', { s: false }) + R(-8, 0, 16, 5, 2.5, '#dff0f3', { sw: 2 });
  const box = poly([L0, M0, down(M0), down(L0)], '#8f9be0', { s: false }) + poly([R0, M0, down(M0), down(R0)], '#7581c9', { s: false }) + line([M0, down(M0)], '#b4bdf0', 2.4) +
    [0.2, 0.5, 0.8].map((k) => {
      const [x, y] = ip(-w / 2 + w * k, d / 2, 22);
      return P(starPath(x, y, 9), GOLD, { s: false });
    }).join('') + scallops(L0, M0, 6, '#fff1dd') + scallops(M0, R0, 4, '#efdfcd') + poly([B0, R0, M0, L0], CREAM, { s: false }) + line([L0, M0, R0], '#e2d3c0', 2.4);
  return clip('ny-table-box', `<path d="${outline}"/>`, box) + P(outline, 'none', { sw: 3 }) +
    stand(-11, -1, h, cake) + stand(3, -3, h, punch) + stand(13, 2, h, E(0, 4, 23, 9, '#dfe4f2') + donut(-9, 0, PINK) + donut(9, 1, '#fffaf4') + donut(0, -8, '#c79af0'));
};

/** Checked blanket with a cushion and a flask, seen from above like the floor. */
export const blanket = () => {
  const a = 26, b = 18, corner: Pt[] = [ip(-a, -b), ip(a, -b), ip(a, b), ip(-a, b)];
  const fringe = Array.from({ length: 10 }, (_, i) => -b + 2 + (i * (2 * b - 4)) / 9).map((y) => line([ip(a, y), ip(a + 3, y)], CREAM, 3.4) + line([ip(-a, y), ip(-a - 3, y)], CREAM, 3.4)).join('');
  const rows = [-12, 0, 12].map((y) => line([ip(-a + 1, y), ip(a - 1, y)], CREAM, 9, { op: 0.55 })).join('') + [-20, -7, 7, 20].map((x) => line([ip(x, -b + 1), ip(x, b - 1)], '#c95f6d', 8, { op: 0.45 })).join('');
  return fringe + G(poly(corner, '#a3545f'), 'translate(0 5)') + poly(corner, '#ee8f97') + rows + poly(corner, 'none') +
    stand(-17, -9, 0, P('M-27 2 Q-31 -20 -22 -23 Q0 -29 22 -23 Q31 -20 27 2 Q0 11 -27 2 Z', LILAC) + P(heartPath(0, -9, 8), CREAM, { s: false })) +
    stand(18, -11, 0, R(-9, -42, 18, 44, 6, MINT) + R(-9, -29, 18, 6, 0, CREAM, { sw: 2 }) + R(-7, -52, 14, 13, 4, '#8f9be0'));
};

/** Fire basket to warm your paws. */
export const fireBasket = () =>
  L('M-22 24 L-34 62 M22 24 L34 62 M0 32 V66', '#6d6478', 7) +
  P('M-34 2 C-54 -34 -18 -48 -14 -98 C8 -84 10 -62 20 -58 C22 -68 22 -72 26 -78 C48 -48 48 -18 34 2 Q0 14 -34 2 Z', '#f5a05e', { sw: 3 }) +
  P('M-22 2 C-34 -20 -8 -30 -4 -58 C22 -40 32 -18 22 2 Q0 10 -22 2 Z', '#fde08d', { s: false }) + eye(-9, -25, 0.95) + eye(10, -25, 0.95) + cheeks(0.5, -17, 17) + smile(0.5, -19) +
  R(-30, -6, 56, 12, 6, '#b98a66', { t: 'rotate(-8)' }) + R(-26, -6, 54, 12, 6, '#cfa077', { t: 'rotate(9)' }) +
  P('M-46 2 H46 Q42 36 18 38 H-18 Q-42 36 -46 2 Z', '#7d7489') + L('M-30 6 L-20 36 M-10 6 L-6 37 M10 6 L6 37 M30 6 L20 36', '#5f576a', 3) + R(-50, -4, 100, 11, 5.5, '#92899e');

// --- fireworks --------------------------------------------------------------------------------

/** Shapes [path, colour, transform] that melt together: all the outlines are drawn first. */
type Shape = [d: string, c: string, t?: string];
const merged = (list: Shape[]) => list.map(([d, , t]) => P(d, OUT, { sw: 6.4, t })).join('') + list.map(([d, c, t]) => P(d, c, { s: false, t })).join('');
const dot = (x: number, y: number, r: number, c: string): Shape => [`M${f(x - r)} ${f(y)} a${r} ${r} 0 1 1 ${2 * r} 0 a${r} ${r} 0 1 1 ${-2 * r} 0 Z`, c];

/** Eight long rays, with short ones and dots between them. */
export const burst = () => {
  /** Eight rays that widen towards radius r: `w0` and `w` are half their width at both ends. */
  const rays = (w0: number, r: number, w: number, c: string, turn: number) =>
    Array.from({ length: 8 }, (_, i): Shape => [`M16 ${-w0} L${r - w} ${-w} A${w} ${w} 0 0 1 ${r - w} ${w} L16 ${w0} Z`, c, `rotate(${i * 45 + turn})`]);
  return merged([
    ...Array.from({ length: 8 }, (_, i) => { const [x, y] = polar(80, i * 45 + 22.5); return dot(x, y, 6.5, GOLD); }),
    ...rays(3.5, 59, 7, '#f7a183', 22.5), ...rays(4, 89, 9, '#fbc468', 0), dot(0, 0, 25, '#fff3c4'),
  ]) + softStar(0, 0.5, 12, '#f9b45f', 5, 0);
};

/** Ten loose petals around a soft star. */
export const blossom = () =>
  merged(Array.from({ length: 10 }, (_, i) => ['M41 0 C52 -3 58 -12.5 70 -12.5 A12.5 12.5 0 0 1 70 12.5 C58 12.5 52 3 41 0 Z', i % 2 ? LILAC : BLUE, `rotate(${i * 36 - 90})`])) +
  softStar(0, 0, 27, MINT, 6, 3.2, { n: 10, k: 0.76, t: 'rotate(18)' }) + C(0, 0, 10, CREAM, { s: false });

/** Heart of big dots around a little heart. */
export const heartBurst = () => {
  const all = Array.from({ length: 401 }, (_, i): Pt => {
    const t = (i / 400) * Math.PI * 2, k = 5.1;
    return [16 * Math.sin(t) ** 3 * k, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k];
  });
  // evenly spaced along the heart
  const len = [0];
  for (let i = 1; i < all.length; i++) len.push(len[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const at = Array.from({ length: 16 }, (_, i) => all[len.findIndex((l) => l >= (len[400] * i) / 16)]);
  return merged([...at.map(([x, y], i) => dot(x, y, 11, i % 2 ? '#f7bcc8' : '#ee7f8e')), ['M0 33.2 C-35.7 11.8 -17.8 -10.2 0 7.6 C17.8 -10.2 35.7 11.8 0 33.2 Z', '#ee7f8e']]) +
    L('M-16 6 Q-14 0.5 -8.5 0.5', '#fff0f2', 4);
};

/** Golden willow: trails that fall back down. */
export const willow = () => {
  const arms = [...[[94, 34], [64, 76], [32, 100]].flatMap(([x, y], i) => [-1, 1].map((s) => ({ x: x * s, y, c: i % 2 ? GOLD : '#fbc98f' }))), { x: 0, y: 108, c: GOLD }];
  const d = (x: number, y: number) => x ? `M0 -46 C${f(x * 0.42)} -88 ${f(x * 0.98)} -62 ${x} ${y}` : `M0 -46 V${y - 2}`;
  return arms.map(({ x, y }) => L(d(x, y), OUT, 15.9)).join('') + arms.map(({ x, y, c }) => L(d(x, y), c, 9.5)).join('') +
    arms.map(({ x, y }) => softStar(x, y + 4, 9.5, '#fff0c2', 4.5, 2.8)).join('') + softStar(0, -54, 19, '#fff3c4', 6, 3.2);
};

const rocketBody = (c: string, dark: string) =>
  P('M-15 26 L-29 44 L-14 42 Z M15 26 L29 44 L14 42 Z', dark) + R(-16, -26, 32, 70, 6, c) + P('M-16 -6 L16 -20 V-6 L-16 8 Z M-16 20 L16 6 V20 L-16 34 Z', CREAM, { s: false }) + R(-16, -26, 32, 70, 6, 'none') + P('M-22 -24 Q-6 -40 0 -62 Q6 -40 22 -24 Q0 -16 -22 -24 Z', dark);

/** Rocket on its way up. Its trail points down. */
export const rocket = () =>
  P('M-12 40 C-24 62 -16 80 0 104 C16 80 24 62 12 40 Z', '#f5a05e', { sw: 2.8 }) + P('M-6 42 C-12 60 -8 72 0 86 C8 72 12 60 6 42 Z', '#fde08d', { s: false }) +
  softStar(-28, 88, 8, GOLD, 4, 2.6) + softStar(28, 102, 9.5, GOLD, 4, 2.6) + softStar(-6, 124, 7.5, PINK, 4, 2.6) +
  rocketBody('#8f9be0', '#ee7f8e') + eye(-6.5, 0, 0.8) + eye(6.5, 0, 0.8) + smile(0, 6, 3);

/** Fountain that stands on the ground, with a star on its label. */
export const fountain = () => {
  const pot = 'M-21 32 L-28 76 Q-29 84 -21 86 Q0 91 21 86 Q29 84 28 76 L21 32 Z';
  const jets: Array<[d: string, x: number, y: number, c: string]> = [
    ['M-5 30 C-7.4 -30 -37.2 -48 -62 -26', -62, -24, PINK], ['M5 30 C7.4 -30 37.2 -48 62 -26', 62, -24, BLUE],
    ['M-3 30 C-4.4 -78 -22.2 -96 -37 -78', -37, -78, GOLD], ['M3 30 C4.4 -78 22.2 -96 37 -78', 37, -78, GOLD], ['M0 30 V-100', 0, -104, LILAC],
  ];
  return jets.map(([d]) => L(d, OUT, 15)).join('') + jets.map(([d, , , c]) => L(d, c, 9)).join('') + jets.map(([, x, y, c]) => softStar(x, y, 13.5, shade(c, 0.25), 5, 3)).join('') +
    P('M0 -26 C5 -4 19 4 16 22 Q13 34 0 34 Q-13 34 -16 22 C-19 4 -5 -4 0 -26 Z', '#fff0c2', { sw: 3 }) + P(pot, '#ee7f8e', { sw: 3 }) +
    P('M-24.2 53 Q0 62 24.2 53 L26.6 68 Q0 78 -26.6 68 Z', CREAM, { s: false }) + L('M-24.2 53 Q0 62 24.2 53 M-26.6 68 Q0 78 26.6 68', '#c9616f', 1.8) + softStar(0, 66, 5.5, GOLD, 2.5, 0) +
    P(pot, 'none', { sw: 3 }) + E(0, 32, 21, 7, '#f7bcc8', { sw: 3 }) + P('M-9 31 Q-10 14 0 -6 Q10 14 9 31 Q0 35 -9 31 Z', GOLD, { s: false });
};

/** Bonus: a falling star that grants wishes. */
export const wishingStar = () => {
  const star = starPath(0, 0, 44, 5, 0.6);
  return [[-26, 12, PINK], [-6, 26, GOLD], [16, 34, BLUE]].map(([x, y, c]) => tube(`M${x} ${y} Q${(x as number) + 38} ${(y as number) - 6} ${(x as number) + 92} ${(y as number) - 62}`, c as string, 12, 2.5)).join('') +
    `<path d="${star}" fill="#5e4238" stroke="#5e4238" stroke-width="19" stroke-linejoin="round"/><path d="${star}" fill="${GOLD}" stroke="${GOLD}" stroke-width="14" stroke-linejoin="round"/>` +
    L('M-22 -17 Q-14 -23 -8 -34', '#fff3cd', 5) + eye(-12, 1, 1.15) + eye(13, 1, 1.15) + cheeks(0.5, 12, 22, 1.2) + smile(0.5, 9, 4.5) +
    P(starPath(-48, -36, 9, 4, 0.4), '#fffaf0', { sw: 2 }) + P(starPath(-40, 48, 7, 4, 0.4), '#fffaf0', { sw: 2 });
};
