import { char, obj } from '../animals/base';
import { BIG_DOWN, SMALL, framed } from '../iso';
import * as prop from '../objects/props/pirate';
import {
  band, bars, boards, C, clip, cloud, deck, E, fence, FLOOR, floor, fp, G, hatch, hatchLadder, heart, L, lights, LW, opening, P, R, RW, seams, skirt,
  slab, TALL, wbox,
} from '../scenery';
import { rng, shade } from '../svg';
import type { SceneDef } from '../types';

const WOOD = '#ecc89c', GOLD = '#f0d28a';

/** Sea, sky and an island, in the coordinates of the small picture. */
const sea = () => {
  const r = rng(12);
  const waves = Array.from({ length: 34 }, () => { const x = 60 + r() * 1200, y = 600 + r() * 560; return L(`M${x.toFixed(0)} ${y.toFixed(0)} q9 -8 24 0 t26 0`, '#d8f1f8', 4.5); }).join('');
  return band(0, 1320, 0, 560, '#c2e6f5') + P('M0 360 Q660 260 1320 360 V560 H0 Z', '#dbf1f7', { s: false }) + P('M0 560 Q60 430 660 430 T1320 560 Z', '#fbeed0', { s: false }) +
    C(300, 420, 92, '#fdf0c0', { s: false, op: 0.7 }) + C(300, 420, 60, '#fee7a6', { s: false }) + cloud(470, 281) + cloud(1010, 361) + cloud(170, 520, 0.62) +
    band(0, 1320, 560, 1320, '#8bc3d9') + band(0, 1320, 560, 670, '#98cede') + band(0, 1320, 560, 586, '#b4dfec') +
    P('M112 575 Q170 512 230 527 Q300 500 345 572 Q230 586 112 575 Z', '#c6ddb3', { s: false }) + waves;
};

function ship(open: boolean) {
  const posts = '#fbe6bf', rope = '#cc9e77';
  const cabinSide = '#dcb082', H = 178;
  const pane = (u: number) => opening({ u, w: 17, sill: 13, h: 15, shape: 'rect', depth: 5, side: '#b88e6c', bottom: '#e0b999', back: '#ffeab0', view: bars(u, 17, 13, 15, '#d9ae84'), frame: '#c69a73', fw: 5 });
  const face = seams(60, 152, -H / 4.6, 0, 8, shade(cabinSide, -0.06), 2.5) + pane(73) + pane(131) + opening({
    u: 94, w: 32, sill: 2, h: 36, depth: 4, side: '#ba7a6d', bottom: '#d9a59c', back: '#e2a293', frame: GOLD, fw: 6,
    view: L('M110 0 V-50', '#c98a7f', 2.5) + C(108, -25, 5, '#fff0b8') + C(118, -18, 2.2, GOLD),
  });
  const mast = G(
    E(493, 1020, 42, 21, rope) + R(476, 60, 34, 960, 10, '#d3a57e') + R(483, 60, 7, 938, 3, '#e9c7a0', { s: false }) +
    P('M343 420 Q360 520 337 620 Q420 670 493 640 Q570 668 649 620 Q624 520 642 420 Q493 390 343 420 Z', '#fff6e7') +
    P('M549 408 Q562 530 553 648 Q610 645 647 619 Q622 520 641 420 Q600 411 549 408 Z', '#f3e2ca', { s: false }) +
    heart(489, 536, 23, '#eda199') + R(320, 408, 346, 19, 9.5, rope), 'translate(0 -240)');
  const plank = { r: 2, left: '#c99f76', right: '#b08868' };
  const horizon = [fp(0, 160), fp(0, 0), fp(160, 0), [1320, -240], [0, -240]].map((p) => p.join(',')).join(' ');
  return clip(`<polygon points="${horizon}"/>`, G(sea(), 'translate(0 -240)')) + floor(boards(WOOD, [0, 0, 150, 150], 8)) + skirt() + fence([2, 26], [2, 2], 1, rope, posts) + fence([2, 2], [40, 2], 2, rope, posts) + fence([2, 147], [2, 26], 6, rope, posts) + mast +
    slab(37, 4, 9, 34, 135, WOOD, plank) + slab(46, 4, 8, 34, 90, WOOD, plank) + slab(54, 4, 8, 34, 45, WOOD, plank) +
    slab(62, -3, 87, 51, H, WOOD, {
      r: 6, left: cabinSide, right: '#c09a70', trim: ['icing', GOLD], sides: RW.on(face, 48, 0, 0) + LW.on(seams(-4, 50, -H / 4.6, 0, 8, '#b28c64', 2.5), 149, 0, 0),
      decor: clip('<rect x="62.6" y="-2.4" width="85.8" height="49.8" rx="6"/>', boards(WOOD, [62, -3, 149, 48], 4)) }) +
    fence([64, 0], [147, 0], 5, rope, posts, 56, H) + hatch(open, '#dcb086', '#8f6f58') +
    lights([492, 140], [1124, 134], 38);
}

function hold() {
  const dark = '#ac8064', frame = '#e4bd93';
  const wallOf = (c: string) => band(0, 150, -TALL, 0, c) + seams(0, 150, -TALL, 0, 10, shade(c, -0.08), 2.5) + band(0, 150, -4, 0, dark);
  const left = wallOf('#bc9270') + opening({
    u: 78, w: 26, sill: 38, h: 30, shape: 'round', depth: 8, side: '#916b58', back: '#a9dcea', frame, fw: 6,
    view: P('M70 0 V-50 Q88 -62 110 -48 V0 Z', '#8bc3d9', { s: false }),
  });
  const bunk = (u: number, sill: number, c: string) => opening({
    u, w: 34, sill, h: 30, rise: 17, depth: 20, side: '#8f6c78', bottom: c, back: '#7f7592', frame, fw: 6, over: wbox(u + 0.5, -sill, 33, 3, 19.5, c),
  });
  const right = wallOf('#b08868') + bunk(75, 42, '#fcdfa4') + bunk(75, 8, '#f8bcc0') + bunk(117, 42, '#c5b5df') + bunk(117, 8, '#abd9c9');
  const post = { r: 1.5, left: '#cfa57f', right: '#b38d6f' };
  return LW.on(left) + RW.on(right) + floor(boards('#dbb086', FLOOR, 21)) + skirt() + slab(0, 66, 8, 7, 640, WOOD, post) + slab(0, 111, 8, 7, 640, WOOD, post) +
    slab(3, 3, 58, 58, 48, '#e4bd93', { r: 9, left: '#c99f76', right: '#b08868', trim: ['icing', GOLD], decor: clip('<rect x="3.6" y="3.6" width="56.8" height="56.8" rx="9"/>', boards('#e4bd93', [3, 3, 61, 61], 6)) }) +
    slab(54, 0, 110, 14, 32, WOOD, { left: '#cb9d76', right: '#b08868' }) + hatchLadder('#cfa07a');
}

const pirateBg = (open: boolean) => {
  if (!open) return ship(false);
  return floor(boards('#dbb086', [0, 0, 330, 330], 21), -640) + G(hold(), 'translate(0 640)') + ship(true) + deck(46, '#cca078', '#b08868', ['icing', GOLD]);
};

export const pirate: SceneDef = {
  id: 'pirate',
  name: 'My pirate ship',
  mat: '#6f97cb',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_DOWN : SMALL, pirateBg(open)),
  stickers: [
    char('pir-bear-captain', 'Bear captain', { sp: 'bear', body: ['coat', '#435b91'], hat: 'tricorn', held: 'telescope' }),
    char('pir-tiger-sword', 'Tiger swashbuckler', { sp: 'tiger', body: ['stripes', '#cb5a61'], hat: 'bandana', held: 'sword', mouth: 'open' }),
    char('pir-penguin-wave', 'Penguin first mate', { sp: 'penguin', body: ['uniform', '#303b54'], hat: 'captain', pose: 'point' }),
    char('pir-mouse-flag', 'Mouse lookout', { sp: 'mouse', body: ['stripes', '#cb5a61'], held: 'flag' }),
    char('pir-bunny-rod', 'Bunny fishing', { sp: 'bunny', body: ['stripes', '#6bc5a5'], hat: 'straw', held: 'rod' }),
    char('pir-dog-bino', 'Dog on watch', { sp: 'dog', body: ['stripes', '#5980b3'], hat: 'bandana', held: 'binoculars' }),
    char('pir-monkey-dance', 'Dancing monkey', { sp: 'monkey', body: ['stripes', '#cb5a61'], hat: 'bandana', pose: 'dance' }),
    obj('pir-chest', 'Treasure chest', prop.treasureChest(), [-106, -122, 211, 185], 0.9),
    obj('pir-wheel', "Ship's wheel", prop.shipsWheel(), [-4, -4, 147, 147], 0.6),
    obj('pir-barrel', 'Barrel', prop.barrel(), [-42, -79, 84, 97], 0.9),
    obj('pir-parrot', 'Parrot', prop.parrot(), [8, 4, 104, 148], 0.55),
    obj('pir-mast', 'Mast and sails', prop.mastAndSails(), [-217, -779, 434, 785], 1.0),
  ],
  extended: {
    place: 'the hold',
    picture: BIG_DOWN,
    stickers: [
      char('pir-raccoon-map', 'Raccoon navigator', { sp: 'raccoon', body: ['stripes', '#5980b3'], face: 'eyepatch', held: 'map' }),
      char('pir-cat-coins', 'Cat with treasure', { sp: 'cat', body: ['vest', '#cb5a61'], hat: 'bandana', held: 'coins', eyes: 'happy' }),
      char('pir-fox-compass', 'Fox with compass', { sp: 'fox', body: ['vest', '#5c3e2e'], hat: 'tricorn', held: 'compass' }),
      char('pir-otter-fish', 'Otter cook', { sp: 'otter', body: ['apron', '#fff8ee'], hat: 'bandana', held: 'fish', eyes: 'happy' }),
      obj('pir-cannon', 'Cannon', prop.cannon(), [-85, -97, 194, 147], 0.9),
      obj('pir-anchor', 'Anchor', prop.anchor(), [2, 1, 116, 135], 0.55),
      obj('pir-rope', 'Coil of rope', prop.coilOfRope(), [-36, -32, 88, 48], 0.9),
      obj('pir-lantern', 'Lantern', prop.lantern(), [-26, -65, 53, 82], 1.4),
    ],
  },
};
