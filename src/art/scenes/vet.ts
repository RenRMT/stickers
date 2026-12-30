import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/vet';
import {
  badge, band, bars, boards, books, C, checks, CREAM, curtains, dots, floor, G, heart, INK, jar, L, ledge, LW, meadow, opening, P, paw, pendant, Poly,
  R, rail, rug, RW, skirt, slab, TALL, uprights, walls, wbox,
} from '../scenery';
import { shade } from '../svg';
import type { SceneDef } from '../types';

/** Back corner of the patient rooms, behind the waiting room. */
const B = -180;
const PEACH = '#f9c6b0', BLUE = '#9fc3e2', LILAC = '#c9b5e8';

function waitingRoom(open: boolean) {
  const mint = '#acddc8', wood = '#efcea2';
  const window = (u: number) =>
    opening({ u, w: 42, sill: 22, h: 32, shape: 'rect', depth: 9, side: '#c3e0d3', bottom: '#fff4e7', back: '#bfe5f7', view: meadow(u, 42, 22, 32) + bars(u, 42, 22, 32) }) +
    ledge(u, 42, -20) + curtains(u + 1, 40, -58, -25, PEACH, '#fcd2c5');
  const wallpaper = (c: string, d: string) => band(0, 150, -TALL, 0, c) + dots(0, 150, -TALL, -20, d) + band(0, 150, -18, 0, '#fff6ec') + rail(0, 150, -21) + rail(0, 150, -68);
  const left = wallpaper('#cfeadf', '#bfe0d3') + window(22) + window(82);
  // shelf niche with books, boxes and jars
  const goods = wbox(32, -41, 62, 1.6, 9, '#e6c08c', '#c9a06c') + books(41, -42.6, ['#a9c6e4', '#f7b3c4', '#f0d080', '#9fd3bd', '#c9b5e8'], 11) +
    RW.up(76, -38, jar('#eba99a', 40, 22)) + wbox(42, -27, 19, 6, 8, CREAM) + wbox(41.5, -33, 20, 5, 8.5, '#fbc9d1', '#f0a9b8') +
    RW.up(62, -21, jar('#8cc9b4', 42)) + RW.up(74, -20, jar('#ecd188', 48, 23));
  const door = opening({
    u: 102, w: 40, h: 54, depth: open ? 7 : 3, side: open ? '#e0ded3' : '#c69e89', bottom: open ? '#e0ded3' : '#eacfb2', back: PEACH,
    view: open
      ? Poly([[102, 0], [142, -40], [142, 0]], '#edf5ee', { s: false }) + Poly([[120, -6], [128, -14], [136, -6], [128, 2]], '#dbeade', { s: false }) + L('M102 0 L142 -40', INK, 2)
      : uprights(102, 142, -54, 0, 10, '#e6ae97', 2.5) + R(112, -46, 20, 18, 4, '#dceff4') + paw(122, -19, 3.6, CREAM) + C(136, -23, 1.7, '#fbd677'),
  });
  const right = wallpaper('#ddf1e8', '#cbe5da') + opening({ u: 32, w: 62, sill: 27, h: 30, shape: 'rect', depth: 9, side: '#d9b482', bottom: '#efcea2', back: '#e8c493', over: goods }) + door;
  const seat = '#c9ddf0', leftC = '#a9c9e4', rightC = '#93afc5';
  const arm = (y: number) => slab(3, y, 20, 6, 21, '#fbdfb4', { r: 2.5, base: 46, left: '#f2cfa0', right: '#dcb586' });
  const den = (u: number, c: string) => opening({ u, w: 26, sill: 1.5, h: 20, rise: 13, depth: 9, side: '#6fa48f', bottom: c, back: shade(c, -0.04), fw: 6 });
  return walls(left, right, open) +
    floor(boards('#f7deb6') + rug(88, 92, 34, mint, paw(88, 92, 9, CREAM))) + skirt() +
    slab(1, 13, 8, 128, 96, seat, { r: 4, left: leftC, right: rightC }) +
    slab(1, 13, 24, 128, 46, seat, { r: 7, left: leftC, right: rightC, trim: ['icing', CREAM] }) + [15, 42, 70, 98, 126].map(arm).join('') +
    slab(36, 3, 59, 28, 82, wood, { r: 9, left: '#a6d6c0', right: '#8fbfa9', trim: ['icing', CREAM] }) +
    RW.on(den(39, PEACH) + den(66.5, LILAC), 31, 0, 0) +
    (open ? '' : pendant(715, -8, 385, '#fbdfa0'));
}

function patientRooms() {
  const bed = (u: number, c: string) => opening({
    u, w: 51, sill: 5, h: 32, rise: 25, depth: 20, side: shade(c, -0.12), bottom: CREAM, back: shade(c, -0.2),
    over: wbox(u, -5, 51, 6, 20, CREAM, '#dcd8ca') + wbox(u + 4, -11, 13, 3, 13, CREAM) + wbox(u + 18, -5, 36, 8, 20.4, shade(c, 0.35), shade(c, -0.05)),
  });
  const mark = (u: number, c: string) => badge(u, -50, 8.7, c, heart(u, -50, 4.4, CREAM));
  const wallOf = (peach: string, c: string, side: string) =>
    band(0, 88, -TALL, 0, peach) + band(88, 330, -TALL, 0, side) + L(`M88 ${-TALL} V0`, shade(side, -0.12), 3) + band(0, 330, -19, 0, '#fff3e0') + rail(0, 330, -22) +
    bed(98, c) + mark(123, c);
  const left = wallOf('#fbdecc', LILAC, '#e7dcf2') + bed(21, PEACH) + mark(47, '#fbc5ae');
  const right = wallOf('#fbe2d2', BLUE, '#d5e7f3') +
    opening({ u: 23, w: 45, sill: 25, h: 36, shape: 'rect', depth: 9, side: '#f3d8c6', bottom: '#fff4e7', back: '#bfe5f7', view: meadow(23, 45, 25, 36) + bars(23, 45, 25, 36) }) +
    ledge(23, 45, -23) + curtains(24, 42, -65, -28, PEACH, '#fcd2c5');
  const guide = (d: string, c: string) => L(d, c, 9);
  const tiles = G(checks('#edf5ee', '#dbeade', [0, 0, 330, 330]) +
    R(0, 88, 56, 242, 0, '#eee4f5', { s: false }) + R(88, 0, 242, 56, 0, '#ddebf4', { s: false }) + P('M0 0 H88 V56 H58 V58 H56 V88 H0 Z', '#fce5d8', { s: false }) +
    guide('M58 122 H76 V108 L92 92 H330', LILAC) + guide('M68 60 L92 84 H330', '#fbc5ae') + guide('M122 58 V76 H330', '#a5c8e6'), `translate(${B} ${B})`);
  const half = { r: 2, left: '#fff1df', right: '#dacfbe' };
  return LW.on(left, B) + RW.on(right, B) + floor(tiles) +
    slab(B + 1, B + 84, 52, 6, 118, CREAM, half) + slab(B + 84, B + 1, 6, 52, 118, CREAM, half) + pendant(660, -790, -414, '#fbdc9c');
}

const vetBg = (open: boolean) => (open ? patientRooms() : '') + waitingRoom(open);

export const vet: SceneDef = {
  id: 'vet',
  name: 'My vet clinic',
  mat: '#6db99f',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, vetBg(open)),
  stickers: [
    char('vet-bear-doc', 'Bear doctor', { sp: 'bear', body: 'labcoat', hat: 'mirror', neck: 'stethoscope', held: 'kitten' }),
    char('vet-bunny-nurse', 'Bunny nurse', { sp: 'bunny', body: 'scrubs', hat: 'nurse', held: 'medkit' }),
    char('vet-cat-patient', 'Cat with a bump', { sp: 'cat', body: ['tee', '#fbd677'], face: 'bandage', pose: 'sit', eyes: 'closed' }),
    char('vet-panda-puppy', 'Panda with puppy', { sp: 'panda', body: 'labcoat', neck: 'stethoscope', held: 'puppy', eyes: 'happy' }),
    char('vet-sheep-wave', 'Sheep doctor', { sp: 'sheep', body: 'labcoat', face: 'glasses', neck: 'stethoscope', pose: 'wave' }),
    char('vet-koala-gift', 'Koala get-well gift', { sp: 'koala', body: ['sweater', '#8bd1df'], held: 'gift', mouth: 'open' }),
    char('vet-deer-balloon', 'Deer with a bandage', { sp: 'deer', body: ['bandage', '#9ccf8a'], held: 'balloon' }),
    obj('vet-carrier', 'Pet carrier', prop.petCarrier(), [-102, -95, 203, 156], 0.9),
    obj('vet-xray', 'X-ray light box', prop.xRayLightBox(), [-84, -125, 167, 174], 0.9),
    obj('vet-bed', 'Pet bed', prop.petBed(), [-92, -61, 185, 77], 0.8),
    obj('vet-fishbowl', 'Fish bowl', prop.fishBowl(), [14, 18, 92, 106], 0.5),
  ],
  extended: {
    place: 'the patient rooms',
    picture: BIG_UP,
    stickers: [
      char('vet-dog-cone', 'Dog with a cone', { sp: 'dog', body: ['bandage', '#86b7d7'], neck: 'cone', eyes: 'big', mouth: 'o' }),
      char('vet-raccoon-clip', 'Raccoon vet nurse', { sp: 'raccoon', body: ['scrubs', '#848fe8'], held: 'clipboard' }),
      char('vet-pig-bottle', 'Pig with medicine', { sp: 'pig', body: ['bandage', '#fba4b2'], held: 'bottle' }),
      char('vet-mouse-scrubs', 'Mouse helper', { sp: 'mouse', body: ['scrubs', '#fba4b2'], hat: 'nurse', held: 'bone' }),
      obj('vet-table', 'Exam table', prop.examTable(), [-137, -139, 275, 193], 0.9),
      obj('vet-scale', 'Pet scale', prop.petScale(), [-98, -121, 195, 180], 0.9),
    ],
  },
};
