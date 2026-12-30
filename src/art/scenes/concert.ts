import { char, obj } from '../animals/base';
import { BIG_DOWN, SMALL, framed } from '../iso';
import * as prop from '../objects/props/concert';
import {
  band, barrier, boards, C, checks, CREAM, deck, dots, floor, FLOOR, fp, G, heart, L, lights, LW, mix, P, path, Poly, R, rail, RW, skirt, slab, star,
  steps, stripes, TALL, walls,
} from '../scenery';
import { rng, shade } from '../svg';
import type { SceneDef } from '../types';

const GOLD = '#f5d194', AQUA = '#a4dade', ROSE = '#f4a9c0', BLUE = '#8fb3d9';

const bulb = ([x, y]: [number, number]) => C(x, y, 15, '#fff0b8', { s: false, op: 0.35 }) + C(x, y, 8, '#fff0c2');

/** Quarter-round stage in the back corner, with bulbs along its edge. */
function stage(r: number, base: number, h: number, bulbs: number, top: string, left: string, right: string) {
  const arc = (k: number, z: number, n = 20) => Array.from({ length: n + 1 }, (_, i): [number, number] => { const t = (Math.PI / 2) * (1 - i / n); return fp(k * Math.cos(t), k * Math.sin(t), z); });
  const hi = arc(r, base + h), lo = arc(r, base);
  return Poly([...hi, ...[...lo].reverse()], mix(left, right, 0.5), { s: false }) +
    hi.slice(1).map((p, i) => { const c = mix(left, right, i / 19); return Poly([hi[i], p, lo[i + 1], lo[i]], c, { s: c, sw: 1 }); }).join('') + Poly([...hi, ...lo.reverse()], 'none', { sw: 3 }) +
    Poly([fp(0, 0, base + h), ...hi], top, { sw: 3 }) + L(path(arc(r * 0.93, base + h)), shade(top, 0.4), 5) + arc(r, base + h / 2, bulbs * 2).filter((_, i) => i % 2).map(bulb).join('');
}

/** Two stacked speakers; `side` tells which way their cones look. */
function speakers(x: number, y: number, side: 1 | -1) {
  const cone = (u: number, v: number, r: number, c: string) => C(u, v, r, '#ffeedd') + C(u, v, r * 0.66, shade(c, -0.12)) + C(u, v, r * 0.28, GOLD);
  const face = (u: number, v: number, k: number, c: string) => cone(u, v, 8 * k, c) + C(u, v - 14 * k, 3.4 * k, '#ffeedd') + C(u, v - 14 * k, 1.9 * k, shade(c, -0.12));
  const box = (d: number, w: number, base: number, h: number, c: string, v: number, k: number) => {
    const left = shade(c, 0.02), right = shade(c, -0.14);
    const cones = side === 1 ? RW.on(face(12, v, k, left), y + d + w, 0, x) : LW.on(face(12, v, k, right), x + d + w, 0, y);
    return slab(x + d, y + d, w, w, h, shade(c, 0.35), { base, left, right }) + cones;
  };
  return box(0, 24, 0, 151, BLUE, -13.5, 1) + box(2, 20, 151, 118, ROSE, -44, 0.82);
}

function show(open: boolean) {
  const wallOf = (c: string, a: string, b: string) => {
    const swags = Array.from({ length: 8 }, (_, i) => `M${i * 21} -92 Q${i * 21 + 10.5} -62 ${i * 21 + 21} -92`).join(' ');
    return band(0, 150, -TALL, 0, c) + dots(0, 150, -TALL, -100, shade(c, 0.1)) + stripes(0, 150, -92, 0, a, b, 7) + P(swags, shade(a, 0.08), { s: false }) + L(swags, GOLD, 5) + rail(0, 150, -97, 4.6, GOLD);
  };
  const star5 = (u: number, v: number, r: number, c: string) => star(u, v, r, c, { s: c, sw: r * 1.4 });
  const left = wallOf('#9683c0', '#cb84a5', '#bb789a') + star5(68, -118, 9.5, GOLD) + star5(18, -104, 6, AQUA) + star5(110, -102, 5, ROSE);
  const right = wallOf('#8b78b4', '#bf7ca0', '#b37295') + heart(49, -114, 11, ROSE) + star5(102, -108, 6, AQUA);
  return walls(left, right, false) + floor(boards('#ddc3d7', FLOOR, 17)) + skirt() + stage(94, 0, 42, 11, '#f7d1db', '#ea9fb9', '#d28ea8') + stage(60, 42, 58, 8, '#cdb8e6', '#a98fcb', '#8f7db0') +
    lights([660, 40], [66, 228], 48) + lights([660, 40], [1254, 228], 48) + speakers(9, 121, 1) + speakers(121, 9, -1) + barrier(84, 124, GOLD, '#dd8aa3', open);
}

function danceFloor() {
  const tints = ['#f9c4d6', '#cdb8e6', '#c8e8e8', '#fbe8b5', '#c9e4b4'], r = rng(8);
  let grid = R(165, 165, 88, 88, 2, CREAM, { s: false });
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) grid += R(166.2 + i * 14.5, 166.2 + j * 14.5, 12.6, 12.6, 2.6, tints[Math.floor(r() * 5)], { s: false });
  const tiers: Array<[number, number, string, string]> = [[62, 139, '#f8cbdb', ROSE], [83.5, 93, '#fde8b5', GOLD], [105, 50, '#c8e8e8', AQUA]];
  const seats = tiers.map(([a, h, top, c]) => slab(a, 210, 22, 130, h, top, { left: c, right: shade(c, -0.15) })).join('') + tiers.map(([a, h, top, c]) => slab(210, a, 130, 22, h, top, { left: c, right: shade(c, -0.15) })).join('');
  return floor(checks('#9e8cc2', '#9483b6', [0, 0, 340, 340], 20) + R(160, 160, 98, 98, 4, '#ffffff', { s: false, op: 0.22 })) + seats + slab(164, 164, 90, 90, 18, CREAM, { left: GOLD, right: '#d2b47c', decor: grid });
}

const concertBg = (open: boolean) => (open ? G(danceFloor(), 'translate(0 130)') : '') + show(open) +
  (open ? deck(130, '#ab8fcb', '#937db0', ['icing', GOLD, 1.15]) + G(steps(150.5, 78, 33, 46, 98, 3, '-x', '#fde8b5', { left: GOLD, right: '#d2b47c' }), 'translate(0 130)') : '');

export const concert: SceneDef = {
  id: 'concert',
  name: 'My rock concert',
  mat: '#8f79ba',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_DOWN : SMALL, concertBg(open)),
  stickers: [
    char('rock-tiger-guitar', 'Tiger guitarist', { sp: 'tiger', body: 'leather', face: 'sunglasses', held: 'guitar', mouth: 'open' }),
    char('rock-bunny-mic', 'Bunny singer', { sp: 'bunny', body: ['dress', '#cab4fd'], held: 'mic', mouth: 'open', eyes: 'happy' }),
    char('rock-bear-drums', 'Bear drummer', { sp: 'bear', body: ['tee', '#ef788d'], hat: 'headband', held: 'drumsticks', mouth: 'open' }),
    char('rock-fox-bass', 'Fox bassist', { sp: 'fox', body: 'leather', hat: 'spiky', held: 'guitar' }),
    char('rock-mouse-dj', 'Mouse DJ', { sp: 'mouse', body: ['hoodie', '#848fe8'], hat: 'headphones', held: 'laptop' }),
    char('rock-duck-photo', 'Duck photographer', { sp: 'duck', body: ['tee', '#fbd677'], hat: 'cap', held: 'photo' }),
    char('rock-lion-popcorn', 'Lion with popcorn', { sp: 'lion', body: ['tee', '#86b7d7'], held: 'popcorn', mouth: 'open' }),
    obj('rock-drums', 'Drum kit', prop.drumKit(), [-98, -163, 234, 220], 0.95),
    obj('rock-amp', 'Amplifier', prop.amplifier(), [-66, -114, 131, 155], 0.85),
    obj('rock-mic', 'Mic stand', prop.micStand(), [18, 0, 80, 182], 0.6),
  ],
  extended: {
    place: 'the dance floor',
    picture: BIG_DOWN,
    stickers: [
      char('rock-raccoon-roadie', 'Raccoon roadie', { sp: 'raccoon', body: ['tee', '#3a3540'], hat: 'headset', held: 'clipboard' }),
      char('rock-panda-glow', 'Panda fan', { sp: 'panda', body: ['tee', '#8eebb9'], held: 'glowsticks', mouth: 'open' }),
      char('rock-sheep-sign', 'Sheep with sign', { sp: 'sheep', body: ['hoodie', '#f797b6'], held: 'sign', eyes: 'happy' }),
      char('rock-penguin-trophy', 'Penguin with award', { sp: 'penguin', neck: 'bowtie', held: 'trophy', eyes: 'happy' }),
      obj('rock-keys', 'Keyboard', prop.keyboard(), [-110, -118, 219, 168], 0.9),
      obj('rock-disco', 'Disco ball', prop.discoBall(), [1, -6, 118, 114], 0.55),
    ],
  },
};
