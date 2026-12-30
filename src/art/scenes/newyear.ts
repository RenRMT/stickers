import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/newyear';
import {
  band, C, checks, cloud, CREAM, E, fence, fir, floor, FLOOR, fp, G, heart, INK, L, lights, LW, P, path, Poly, R, RW, slab, star, steps, stripes,
  type Trim,
} from '../scenery';
import { rng, shade } from '../svg';
import type { SceneDef } from '../types';

const SNOW = '#f4f2fb', GOLD = '#f5d194', LIT = '#ffe6a3', STONE = '#a99dc9', WOOD = '#c99f86', ROSE = '#e79aa5';
const snow: Trim = ['icing', SNOW];
/** Lowest point of the sky, where the far shore of the bay is. */
const SHORE = 500;

/** The whole sky. The small picture shows its lower part, the extended one goes on up to the moon. */
function sky() {
  const r = rng(27);
  const tones: Array<[number, string]> = [[-420, '#4d5792'], [-190, '#5a629f'], [20, '#6b6cab'], [170, '#8278b6'], [290, '#a088bf'], [385, '#c39cc3'], [455, '#e6b8bf']];
  const layers = tones.map(([y, c], i) => { const k = i % 2 ? 34 : -34; return P(`M0 ${y} Q330 ${y - k} 660 ${y} T1320 ${y} V${SHORE + 60} H0 Z`, c, { s: false }); }).join('');
  const milky = P('M0 -170 C260 -250 420 -420 640 -470 C840 -520 1000 -640 1120 -800 L1320 -800 V-690 C1120 -520 960 -410 760 -360 C520 -300 330 -120 0 -20 Z', '#7d80bb', { s: false, op: 0.45 }) +
    P('M60 -140 C290 -220 450 -370 660 -420 C860 -470 1040 -590 1180 -770 L1240 -740 C1080 -540 920 -450 740 -400 C520 -340 330 -170 60 -80 Z', '#9a98cd', { s: false, op: 0.4 });
  const stars = Array.from({ length: 150 }, () => {
    const x = 60 + r() * 1200, y = -780 + r() * 1080;
    return C(x, y, 1.6 + r() * 2.6, r() < 0.25 ? '#fde9b4' : CREAM, { s: false, op: y > 150 ? 0.7 : 1 });
  }).join('');
  return band(0, 1320, -800, SHORE + 60, '#434c84') + layers + milky + stars;
}

/** Bank of sleepy clouds over the small picture. The extended one shows the sky behind it. */
function cloudBank() {
  type Puff = [x: number, y: number, r: number];
  const both = (list: Puff[]) => [...list, ...list.map(([x, y, r]): Puff => [1320 - x, y, r])];
  const back = both([[262, 112, 38], [352, 72, 48], [455, 34, 58], [560, 0, 68]]), front = both([[330, 40, 44], [430, -2, 56], [545, -34, 68], [660, -22, 88]]);
  const grown = (by: number) => [...back, ...front].map(([x, y, r]) => C(x, y, r + by, '#fff0b8', { s: false })).join('');
  /** Puffs that melt together, filled up to the top of the picture. */
  const row = (puffs: Puff[], top: Array<[number, number]>, c: string) => puffs.map(([x, y, r]) => C(x, y, r, c, { sw: 6 })).join('') +
    puffs.map(([x, y, r]) => C(x, y, r - 0.1, c, { s: false })).join('') + Poly([[660, -170], ...top, ...top.map(([x, y]): [number, number] => [1320 - x, y]).reverse()], c, { s: false });
  const peeking = star(505, 86, 14, '#fff3cf', { s: '#fff3cf', sw: 4, t: 'rotate(9 505 86)' }) + star(612, 78, 17.5, '#fff3cf', { s: '#fff3cf', sw: 4, t: 'rotate(-12 612 78)' }) + star(820, 64, 14, '#fff3cf', { s: '#fff3cf', sw: 4 });
  const face = L('M603 -1 q15 13 30 0 M687 -1 q15 13 30 0 M649 19.5 q11 9 22 0', '#7b6fa6', 6) + [590, 730].map((x) => E(x, 19, 16, 9, '#f3a5b5', { s: false, op: 0.65 })).join('');
  return G(grown(34), undefined, 'opacity="0.2"') + G(grown(16), undefined, 'opacity="0.38"') + peeking +
    row(back, [[330, 30], [352, 72], [455, 34], [560, 0]], '#b3a8d6') + row(front, [[330, 40], [430, -2], [545, -34], [660, -22]], '#d9d0ed') + face;
}

/** Stars joined by lines. The last points of `lines` are indexes into `at`. */
const constellation = (at: Array<[number, number]>, lines: Array<[number, number]>) =>
  L(lines.map(([a, b]) => path([at[a], at[b]])).join(' '), '#c9c8ec', 3, { op: 0.65 }) + at.map(([x, y], i) => star(x, y, i % 3 ? 9 : 12, '#fff3cf', { s: '#fff3cf', sw: 4 })).join('');

function heavens() {
  const cat = constellation([[318, -330], [336, -420], [384, -376], [452, -384], [492, -436], [520, -348], [496, -272], [420, -238], [346, -266]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0]]) +
    C(392, -318, 5, '#fff3cf', { s: false }) + C(452, -320, 5, '#fff3cf', { s: false }) + L('M412 -290 q5 6 10 0 q5 6 10 0', '#fff3cf', 3.5);
  const dipper = constellation([[1010, -60], [950, -92], [896, -84], [846, -112], [790, -92], [772, -150], [838, -166]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]);
  const moon = C(905, -400, 128, '#8f8fc9', { s: false, op: 0.35 }) + C(905, -400, 98, '#b3aeda', { s: false, op: 0.4 }) + C(905, -400, 68, '#fdf0c0', { s: false }) +
    [[882, -424, 11], [930, -378, 14], [888, -368, 7], [932, -432, 6]].map(([x, y, r]) => C(x, y, r, '#f3dfa5', { s: false })).join('') + L('M880 -402 q7 7 14 0 M912 -402 q7 7 14 0', '#b9975f', 3.5) + L('M898 -386 q5 6 10 0', '#b9975f', 3.5);
  const comet = P('M620 -580 L770 -668 L634 -560 Z', '#fff3cf', { s: false, op: 0.45 }) + star(622, -566, 14, '#fff3cf', { s: '#fff3cf', sw: 6 });
  return cat + dipper + moon + comet;
}

/** Lit-up city on the far shore, with a clock tower and a big wheel. */
function city() {
  const r = rng(5);
  const row = (x0: number, x1: number, h0: number, h1: number, c: string, lit: number) => {
    let s = '';
    for (let x = x0; x < x1; ) {
      const w = 34 + r() * 34, h = h0 + r() * (h1 - h0), y = SHORE - h, roof = r();
      s += R(x, y, w, h + 8, 4, c, { s: false }) + (roof < 0.3 ? P(`M${x} ${y + 3} L${x + w / 2} ${y - 20} L${x + w} ${y + 3} Z`, c, { s: false }) : roof < 0.55 ? R(x + w * 0.3, y - 14, w * 0.4, 18, 3, c, { s: false }) : '');
      for (let wy = y + 12; lit && wy < SHORE - 12; wy += 17) for (let wx = x + 7; wx < x + w - 9; wx += 13) if (r() < lit) s += R(wx, wy, 7, 9, 2, r() < 0.2 ? '#f9c4b0' : LIT, { s: false });
      x += w + (r() < 0.25 ? 12 : 1);
    }
    return s;
  };
  const tower = (x: number) => R(x - 31, 268, 62, SHORE - 260, 4, '#6f659f', { sw: 2.5 }) + P(`M${x - 39} 270 L${x} 180 L${x + 39} 270 Z`, '#8d6f9f', { sw: 2.5 }) + L(`M${x} 180 V160`, INK, 4) + C(x, 158, 6, GOLD, { sw: 2.5 }) +
    R(x - 37, 264, 74, 12, 5, '#9a86b4', { sw: 2.5 }) + C(x, 314, 25, GOLD, { sw: 2.5 }) + C(x, 314, 18.5, '#fff6d6', { s: false }) + L(`M${x} 314 L${x - 2} 300 M${x} 314 L${x - 1} 304`, INK, 3.5) + C(x, 314, 40, LIT, { s: false, op: 0.18 }) +
    [0, 1, 2].map((i) => [-12, 5].map((d) => R(x + d, 362 + i * 36, 9, 18, 4, LIT, { s: false })).join('')).join('');
  const wheel = (x: number, y: number, k: number) => {
    const at = (i: number, q: number): [number, number] => [x + Math.cos((i * Math.PI) / 5 + 0.3) * q, y + Math.sin((i * Math.PI) / 5 + 0.3) * q];
    return L(`M${x - 38} ${SHORE} L${x} ${y} L${x + 38} ${SHORE}`, '#8a7fb8', 8) + L(Array.from({ length: 5 }, (_, i) => path([at(i, k), at(i + 5, k)])).join(' '), '#b3a6d2', 3) + C(x, y, k, 'none', { s: '#c9b6dc', sw: 6 }) + C(x, y, k * 0.55, 'none', { s: '#b3a6d2', sw: 3 }) +
      Array.from({ length: 10 }, (_, i) => { const [a, b] = at(i, k); return C(a, b, 15, LIT, { s: false, op: 0.25 }) + C(a, b, 8.5, ['#f4a9b8', LIT, '#a9dcc6'][i % 3], { sw: 2 }); }).join('') + C(x, y, 9, GOLD, { sw: 2 });
  };
  const hill = P(`M0 430 Q160 360 330 420 T700 430 T1010 396 T1320 420 V${SHORE + 10} H0 Z`, '#9c86b9', { s: false });
  return hill + row(40, 1290, 50, 110, '#8878b0', 0.12) + wheel(985, 372, 84) + row(50, 330, 40, 130, '#6f659f', 0.55) + tower(400) + row(446, 900, 36, 120, '#6f659f', 0.55) + row(1048, 1280, 40, 120, '#6f659f', 0.55);
}

/** The bay below the viewpoint, with the lights of the city in it. */
function bay() {
  const r = rng(14);
  const glints = Array.from({ length: 90 }, () => {
    const y = SHORE + 14 + r() ** 1.5 * 330, x = 50 + r() * 1220, w = 14 + r() * 34;
    return R(x, y, w, 4.5, 2.2, ['#f7cf9e', '#e9a9b8', '#9d98d2'][Math.floor(r() * 3)], { s: false, op: 0.35 + r() * 0.4 });
  }).join('');
  const boat = (x: number, y: number) => G(P('M-34 0 H34 L24 16 H-24 Z', '#e79aa5', { sw: 2.5 }) + R(-14, -16, 28, 16, 4, CREAM, { sw: 2.5 }) + R(-8, -11, 7, 7, 2, LIT, { s: false }) + R(3, -11, 7, 7, 2, LIT, { s: false }) + L('M0 -16 V-34', INK, 3) + C(0, -36, 4.5, LIT, { sw: 2 }), `translate(${x} ${y})`);
  return band(0, 1320, SHORE, 1240, '#6a6bab') + band(0, 1320, SHORE, SHORE + 70, '#8279b5') + band(0, 1320, SHORE, SHORE + 22, '#a98cbc') + glints + boat(160, 566) + boat(1090, 590);
}

/** Snowy treetops below the terrace. */
const treetops = () => [[84, 850, 1.5], [170, 838, 1.1], [1235, 850, 1.5], [1150, 836, 1.15]].map(([x, y, k]) => G(fir(k, '#7f9fb4') + P('M0 -83 L15 -58 Q8 -64 3 -57 Q-3 -64 -8 -57 Q-11 -62 -15 -58 Z', SNOW, { s: false, t: `scale(${k})` }), `translate(${x} ${y})`)).join('');

function terrace() {
  const wallTop = { r: 2, left: '#9084b4', right: '#8277a8', trim: ['icing', SNOW, 0.8] as Trim };
  const lamp = (x: number, y: number, h: number) => {
    const [a, b] = fp(x, y);
    return E(a, b, 17, 9, '#6d6394') + R(a - 5.5, b - h, 11, h, 4, '#7a6fa3') + C(a, b - h - 12, 40, '#fff0b8', { s: false, op: 0.22 }) + C(a, b - h - 12, 16, '#fff0c2') + P(`M${a - 15} ${b - h - 20} Q${a} ${b - h - 42} ${a + 15} ${b - h - 20} Q${a} ${b - h - 14} ${a - 15} ${b - h - 20} Z`, SNOW, { sw: 2.5 });
  };
  const top = (x: number, y: number, h: number) => { const [a, b] = fp(x, y); return [a, b - h] as [number, number]; };
  // a compass in the paving shows what can be seen from here
  const points = (n: number, r: number, k: number, turn: number) => path(Array.from({ length: n * 2 }, (_, i): [number, number] => { const t = turn + (i * Math.PI) / n, q = i % 2 ? r * k : r; return [84 + q * Math.cos(t), 92 + q * Math.sin(t)]; })) + ' Z';
  const compass = C(84, 92, 37, '#c9bfe0', { sw: 3 }) + C(84, 92, 31, 'none', { s: CREAM, sw: 4, op: 0.8 }) + P(points(4, 25, 0.35, Math.PI / 4), '#a7b8e2', { sw: 2 }) + P(points(4, 33, 0.26, 0), GOLD, { sw: 2.5 }) + C(84, 92, 5, ROSE, { sw: 2.5 });
  const drift = (pts: Array<[number, number, number]>) => pts.map(([x, y, r]) => E(x, y, r, r * 0.8, SNOW, { s: false })).join('');
  const paving = checks(STONE, shade(STONE, 0.07), FLOOR, 15) + drift([[8, 144, 9], [14, 149, 8], [146, 100, 8], [150, 108, 9], [146, 146, 10], [136, 151, 7], [12, 36, 6], [60, 12, 7], [68, 10, 5]]) + compass;

  // hot chocolate stall
  const sx = 13, sy = 60, sw = 27, sd = 60, roof = 222;
  const post = (x: number, y: number) => slab(x, y, 3, 3, roof, WOOD, { r: 1, left: '#b88d75', right: '#a27a66' });
  const front = stripes(0, 27, -20, 0, '#f3d3cd', ROSE, 3), side = stripes(0, 60, -20, 0, '#dcb4b6', '#cd8392', 3.4);
  const sign = LW.on(R(12, -14.5, 36, 11, 3, CREAM, { sw: 2.5 }) + heart(30, -9, 3.6, ROSE) + heart(20, -9, 2.6, GOLD) + heart(40, -9, 2.6, GOLD), sx + sw + 4, 0, sy);
  const stall = post(sx, sy) + post(sx, sy + sd - 3) + slab(sx, sy, sw, sd, 88, '#ecd0ba', { r: 4, left: ROSE, right: '#cd8392', trim: ['icing', CREAM, 0.8], sides: RW.on(front, sy + sd, 0, sx) + LW.on(side, sx + sw, 0, sy) }) +
    post(sx + sw - 3, sy) + post(sx + sw - 3, sy + sd - 3) + G(sign, `translate(0 ${-roof + 66})`) + slab(sx - 4, sy - 4, sw + 8, sd + 8, 24, SNOW, { base: roof, r: 6, left: '#e3a1a9', right: '#cd8392', trim: snow });

  // raised lookout with a viewer
  const H = 92, deckSides = { left: WOOD, right: '#ab8270' };
  const [vx, vy] = fp(124, 24, H);
  const viewer = E(vx, vy, 20, 10, '#6d6394') + R(vx - 6, vy - 62, 12, 62, 4, '#8b97c7') + G(R(-31, -17, 52, 30, 13, '#a9b4dc') + C(-24, -2, 11, '#6f7bad') + C(-24, -2, 6, '#cfe3f3', { s: false }) + R(17, -10, 13, 16, 5, '#6f7bad') + P('M-22 -17 Q-4 -30 14 -17 Z', SNOW, { sw: 2.5 }), `translate(${vx} ${vy - 72}) rotate(9)`);
  const look = slab(96, 9, 54, 46, H, '#dcb99f', { r: 6, ...deckSides, trim: snow, decor: L('M106 11 V53 M116 11 V53 M126 11 V53 M136 11 V53', '#c39d84', 2.5) }) + fence([98, 12], [147, 12], 3, ROSE, '#d6b09b', 56, H) + viewer +
    steps(104, 55, 30, 30, 69, 3, '-y', '#dcb99f', { ...deckSides, trim: ['icing', SNOW, 0.6] });

  return Poly([fp(0, 0), fp(150, 0), fp(150, 150), fp(0, 150)], STONE, { s: false }) + floor(paving) +
    slab(-3, 0, 7, 150, 46, SNOW, wallTop) + slab(0, -3, 150, 7, 46, SNOW, wallTop) + lamp(6, 6, 292) + lights(top(6, 6, 290), top(6, 146, 252), 62, 10) + lights(top(6, 6, 290), top(146, 6, 252), 62, 10) + lamp(6, 146, 250) + lamp(146, 6, 250) + look + stall;
}

const newyearBg = (open: boolean) => sky() + (open ? heavens() : '') + cloud(250, 210, 0.9, '#9a90c6') + cloud(1090, 120, 1.1, '#8d87c0') + cloud(720, 40, 0.7, '#8781bc') +
  (open ? cloud(180, -90, 1.2, '#7d7eb8') + cloud(1120, -200, 1, '#7577b2') + cloud(560, -170, 0.8, '#7577b2') : cloudBank()) + city() + bay() + treetops() + terrace();

export const newyear: SceneDef = {
  id: 'newyear',
  name: 'My New Year',
  mat: '#6d78b8',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, newyearBg(open)),
  stickers: [
    char('ny-cat-sparkler', 'Cat with sparkler', { sp: 'greycat', body: ['puffer', '#fbd677'], hat: 'beanieRed', held: 'sparkler', eyes: 'happy', mouth: 'open' }),
    char('ny-bear-cocoa', 'Bear with cocoa', { sp: 'polar', body: ['sweater', '#cb5d56'], hat: 'beanie', held: 'cocoa' }),
    char('ny-fox-horn', 'Fox with party horn', { sp: 'fox', body: ['puffer', '#86b7d7'], hat: 'party', held: 'partyhorn', eyes: 'happy' }),
    char('ny-penguin-toast', 'Penguin raising a glass', { sp: 'penguin', hat: 'tophat', neck: 'bowtie', held: 'toast' }),
    char('ny-bunny-dance', 'Dancing bunny', { sp: 'bunny', body: ['dress', '#cab4fd'], hat: 'crown', pose: 'dance' }),
    char('ny-panda-star', 'Panda with star glasses', { sp: 'panda', body: ['puffer', '#f896ab'], face: 'stars', pose: 'cheer' }),
    obj('ny-clock', 'Countdown clock', prop.partyClock(), [-55, -101, 110, 242], 0.95),
    obj('ny-table', 'Snack table', prop.snackTable(), [-126, -118, 252, 192], 0.95),
    obj('ny-blanket', 'Cosy blanket', prop.blanket(), [-182, -110, 364, 220], 0.85),
    obj('ny-fire', 'Fire basket', prop.fireBasket(), [-52, -100, 104, 175], 0.85),
    obj('ny-balloons', 'Party balloons', prop.balloonBunch(), [-67, -131, 138, 225], 0.95),
  ],
  extended: {
    place: 'the night sky',
    picture: BIG_UP,
    stickers: [
      char('ny-mouse-rocket', 'Mouse with rocket', { sp: 'mouse', body: ['puffer', '#6bc5a5'], neck: 'scarf', held: 'rocket' }),
      char('ny-dog-countdown', 'Dog counting down', { sp: 'dog', body: ['hoodie', '#848fe8'], hat: 'beanieRed', held: 'megaphone' }),
      obj('ny-burst', 'Golden firework', prop.burst(), [-91, -91, 182, 182], 1.6),
      obj('ny-blossom', 'Blue firework', prop.blossom(), [-87, -87, 174, 174], 1.3),
      obj('ny-heart', 'Heart firework', prop.heartBurst(), [-98, -82, 196, 180], 1.4),
      obj('ny-willow', 'Golden rain', prop.willow(), [-105, -102, 210, 230], 1.35),
      obj('ny-rocket', 'Rocket', prop.rocket(), [-40, -64, 80, 198], 0.75),
      obj('ny-fountain', 'Firework fountain', prop.fountain(), [-71, -115, 142, 204], 0.85),
    ],
  },
};
