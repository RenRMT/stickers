import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/bakery';
import {
  band, bars, boards, C, checks, CREAM, dots, flame, floor, fp, G, INK, jar, L, ledge, lights, LW, meadow, opening, P, pendant, Poly, R, rail, rug, RW,
  seams, skirt, slab, stripes, TALL, walls, wbox,
} from '../scenery';
import { rng } from '../svg';
import type { SceneDef } from '../types';

/** Back corner of the bakehouse, behind the café. */
const B = -180;

/** Little town seen through a café window. */
const town = (u: number, sill: number) => {
  const house = (x: number, w: number, h: number, c: string, roof: string) =>
    band(x, x + w, -sill - h, -sill, c) + Poly([[x - 1, -sill - h], [x + w + 1, -sill - h], [x + w / 2, -sill - h - 10]], roof, { s: false }) +
    R(x + w / 2 - 1.6, -sill - h + 4, 3.2, 5, 1, '#fff0b8', { s: false });
  return band(u, u + 40, -sill - 50, -sill, '#bfe5f7') + house(u + 2, 9, 27, '#f4d3d0', '#eda3a3') + house(u + 11, 9, 17, '#d8e6f0', '#a9c6dc') +
    house(u + 19, 9, 16, '#f0e0b8', '#dcbf85') + house(u + 27, 12, 21, '#e3d8ee', '#c3b1dc');
};

const loaf = (c: string) =>
  P('M-23 -8 C-24 -38 24 -38 23 -8 Q23 0 14 0 H-14 Q-23 0 -23 -8 Z', c) + L('M-9 -26 l5 9 M3 -27 l5 9', '#fff3e0', 4, { op: 0.7 });

function cafe(open: boolean) {
  const mint = '#acddc8';
  const window = (u: number) =>
    opening({ u, w: 40, sill: 21, h: 42, depth: 9, side: '#bfe0d2', bottom: '#fff4e7', back: '#bfe5f7', view: town(u, 21) + bars(u, 40, 21, 42) }) + ledge(u, 40, -19);
  const left = stripes(0, 150, -TALL, 0, '#d0ebe0', '#c2e4d7') + band(0, 150, -20, 0, '#fff6ec') + rail(0, 150, -20) + rail(0, 150, -67) + window(24) + window(84);
  // bread niche
  const shelfV = [-20, -33.5, -47];
  const bread = shelfV.map((v, i) => (i ? wbox(21, v, 58, 1.6, 9, '#f1d3a4', '#d9b27c') : '') +
    [0, 1, 2, 3].map((j) => RW.up(21 + j * 13 + (i % 2) * 4, v + (i ? 1.5 : 4), G(loaf(['#dca873', '#f0d080', '#f7b3c4', '#e6b684'][(i + j) % 4]), 'scale(0.98)'))).join('')).join('');
  const door = opening({
    u: 98, w: 38, h: 53, depth: open ? 7 : 3, side: open ? '#e0ded3' : '#7fb8a5', bottom: open ? '#e0ded3' : '#efcea2', back: mint,
    view: open
      ? Poly([[98, 0], [136, -38], [136, 0]], '#fff1dd', { s: false }) + Poly([[118, -6], [126, -14], [134, -6], [126, 2]], '#f6d1c7', { s: false }) + L('M98 0 L136 -38', INK, 2)
      : L('M108 0 V-60 M117 0 V-60 M126 0 V-60', '#93c9b5', 2.5) + R(107, -47, 19, 20, 3.5, '#ffeab4') + C(130, -23, 1.7, '#fbd677'),
  });
  const right = band(0, 150, -TALL, 0, '#ffe1d5') + dots(0, 150, -TALL, -20, '#fbd0c5') + band(0, 150, -20, 0, '#fff6ec') + rail(0, 150, -20) + rail(0, 150, -67) +
    opening({ u: 21, w: 58, sill: 20, h: 43, rise: 22, depth: 9, side: '#e3bd8c', bottom: '#f1d3a4', back: '#efcea2', over: bread }) + door;
  return walls(left, right, open) +
    floor(boards('#efcea2') + Poly([[30, 26], [52, 32], [50, 58], [28, 52]], '#fff0b8', { s: false, op: 0.5 }) + rug(88, 88, 33, mint)) + skirt() +
    slab(2, 14, 19, 119, 46, '#fbd3d7', { r: 7, left: '#f7b1bd', right: '#d59da5', trim: ['icing', CREAM] }) +
    slab(24, 3, 52, 17, 72, '#fff3e0', { r: 6, left: '#fbb8c1', right: '#d59da5', trim: ['icing', CREAM] }) +
    (open ? '' : lights([660, 90], [66, 398], 45) + lights([660, 90], [1254, 398], 45) + pendant(660, -75, 260, '#fbdc8a') + pendant(803, -38, 348, '#f7a8b8'));
}

function bakehouse() {
  const r = rng(5), brick = (u: number, v: number) => R(u, v, 17, 9, 3, '#f0d6b1', { s: false });
  const bricks = Array.from({ length: 14 }, () => { const u = 40 + r() * 270, v = -40 - r() * 100; return brick(u, v) + brick(u + 8, v + 14); }).join('');
  const tile = (n: number) => Array.from({ length: n }, (_, i) => R(4 + i * 20, -12, 16, 7, 3.5, '#bfe6d8', { s: false })).join('');
  const base = '#abd9c7';
  const left = band(0, 330, -TALL, 0, '#fbe3c2') + bricks + band(0, 330, -18, 0, base) + tile(17) + rail(0, 330, -21);
  const jarAt = (u: number, v: number, c: string) => RW.up(u, v, jar(c));
  const right = band(0, 330, -TALL, 0, '#fee9d2') + band(0, 330, -18, 0, base) + tile(3) + rail(0, 330, -21) +
    opening({ u: 24, w: 46, sill: 27, h: 45, depth: 9, side: '#f3d8c6', bottom: '#fff4e7', back: '#bfe5f7', view: meadow(24, 46, 27, 45) + bars(24, 46, 27, 45) }) + ledge(24, 46, -25) +
    wbox(85, -28, 80, 3, 11, '#efcea2', '#d6b083') + jarAt(94, -23, '#e2a9b4') + jarAt(111.5, -23, '#e3c992') + jarAt(129, -23, '#9cb8d0') +
    wbox(85, -49.5, 80, 3, 11, '#efcea2', '#d6b083') + jarAt(94, -44.5, '#e3c992') + jarAt(111.5, -44.5, '#9cb8d0') + jarAt(146, -44.5, '#e2a9b4');
  const row = (c: string, h: number) => (u0: number, u1: number) => seams(u0, u1, -h, 0, 5.5, c, 2.5);
  const H = 193, lines = row('#cf8a78', H / 4.6), up = row('#d99482', 130);
  const oven = slab(B + 3, B + 40, 44, 75, H, '#f4bca8', {
    r: 7, left: '#e9aa94', right: '#c88f7e', trim: ['icing', CREAM],
    sides: RW.on(lines(3, 41), B + 115, 0, B) + LW.on(lines(42, 109) + opening({
      u: 55, w: 45, sill: 5, h: 34, rise: 22, depth: 20, side: '#8f6958', bottom: '#8f6958', back: '#ad6f62', frame: '#fbe3c2',
      over: C(63, 0, 13, '#f7c98a', { s: false, op: 0.4 }) + LW.up(66, 10, flame(1)),
    }), B + 47, 0, B),
  });
  const chimney = slab(B + 1, B + 58, 26, 38, 640, '#e9aa94', { r: 5, base: H, left: '#eab09c', right: '#cc9b89', sides: RW.on(up(1, 23), B + 96, H, B) + LW.on(up(61, 96), B + 27, H, B) });
  return LW.on(left, B) + RW.on(right, B) + L(`M660 ${fp(B, B)[1]} V-790`, '#e8cfae', 3) +
    floor(checks('#fff1dd', '#f6d1c7', [B, B, 150, 150])) + skirt(B) +
    slab(B, B + 2, 171, 26, 82, '#efcea2', { r: 6, left: base, right: '#9ec7b7', trim: ['icing', CREAM] }) + oven + chimney +
    pendant(700, -760, -278, '#a8dcc9');
}

const bakeryBg = (open: boolean) => (open ? bakehouse() : '') + cafe(open);

export const bakery: SceneDef = {
  id: 'bakery',
  name: 'My bakery',
  mat: '#ee9f8e',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, bakeryBg(open)),
  stickers: [
    char('bake-bunny-cupcake', 'Bunny with cupcake', { sp: 'bunny', body: ['apron', '#fba4b2'], hat: 'bow', held: 'cupcake' }),
    char('bake-cat-coffee', 'Cat barista', { sp: 'cat', body: ['apron', '#6bc5a5'], hat: 'cap', held: 'coffee' }),
    char('bake-fox-baguette', 'Fox with baguette', { sp: 'fox', body: 'chef', hat: 'beret', held: 'baguette' }),
    char('bake-panda-pie', 'Panda with pie', { sp: 'panda', body: ['apron', '#f8a590'], held: 'pie' }),
    char('bake-duck-tray', 'Duck with cookies', { sp: 'duck', body: ['apron', '#cab4fd'], hat: 'chef', held: 'tray' }),
    char('bake-dog-donut', 'Dog eating a donut', { sp: 'dog', body: ['tee', '#86b7d7'], held: 'donut', mouth: 'open' }),
    char('bake-hamster-candy', 'Hamster with cotton candy', { sp: 'hamster', body: ['sweater', '#9ccf8a'], held: 'cottoncandy', eyes: 'happy' }),
    obj('bake-table', 'Café table', prop.cafeTable(), [-76, -102, 159, 122], 0.9),
    obj('bake-cake', 'Party cake', prop.partyCake(), [-57, -112, 113, 131], 0.85),
    obj('bake-register', 'Cash register', prop.cashRegister(), [-58, -61, 115, 97], 0.9),
    obj('bake-coffee', 'Coffee machine', prop.coffeeMachine(), [-70, -114, 127, 157], 0.8),
  ],
  extended: {
    place: 'the bakehouse',
    picture: BIG_UP,
    stickers: [
      char('bake-bear-pin', 'Bear baker', { sp: 'bear', body: 'chef', hat: 'chef', held: 'rollingpin' }),
      char('bake-sheep-cake', 'Sheep with cake', { sp: 'sheep', body: 'chef', hat: 'chef', held: 'cake', eyes: 'happy' }),
      char('bake-mouse-croissant', 'Mouse with croissant', { sp: 'mouse', body: ['apron', '#fbd677'], held: 'croissant' }),
      char('bake-hedgehog-cocoa', 'Hedgehog with cocoa', { sp: 'hedgehog', body: ['sweater', '#fbd677'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
      obj('bake-counter', 'Pastry counter', prop.pastryCounter(), [-106, -120, 211, 183], 0.9),
      obj('bake-oven', 'Oven', prop.oven(), [-74, -146, 147, 191], 0.9),
      obj('bake-basket', 'Bread basket', prop.breadBasket(), [-70, -65, 139, 108], 0.9),
    ],
  },
};
