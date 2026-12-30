import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/haunted';
import {
  band, bars, boards, books, C, clip, CREAM, curtains, edge, flame, floor, FLOOR, fp, G, heart, INK, L, ladder, ledge, LW, opening, P, path, pendant,
  pitHole, Poly, R, rail, rug, RW, seams, skirt, slab, star, stripes, TALL, uprights, walls, wbox,
} from '../scenery';
import { shade } from '../svg';
import type { SceneDef } from '../types';

const PINK = '#d6aebf', GOLD = '#f0c98c', PLUM = '#c78ea8', WOOD = '#c49b84';

const night = (u: number, w: number, sill: number, h: number) =>
  band(u, u + w, -sill - h, -sill, '#7f8bbd') + P(`M${u} ${-sill} V${-sill - h * 0.2} Q${u + w * 0.5} ${-sill - h * 0.7} ${u + w} ${-sill - h * 0.3} V${-sill} Z`, '#7480b0', { s: false }) +
  [[0.3, 0.8], [0.62, 0.9], [0.2, 0.5], [0.8, 0.66]].map(([a, b]) => C(u + w * a, -sill - h * b, 0.8, CREAM, { s: false })).join('');

function parlour(open: boolean) {
  const wallOf = (a: string, b: string, dark: string, block: string) => stripes(0, 150, -TALL, 0, b, a) + band(0, 150, -24, 0, dark) +
    Array.from({ length: 7 }, (_, i) => R(4 + i * 23, -20, 17, 12, 4, block, { s: false })).join('') + rail(0, 150, -27, 3.4, PINK) + rail(0, 150, -4, 4, PINK);
  const niche = (u: number, view: string) => opening({ u, w: 24, sill: 32, h: 25, rise: 13, depth: 4, side: '#c8b6dc', bottom: '#a99ac1', back: '#e8d8f0', view, frame: GOLD, fw: 6 });
  const ghost = LW.up(25, -31, P('M-22 0 V-58 C-22 -92 22 -92 22 -58 V0 L14 -9 L7 0 L0 -9 L-7 0 L-14 -9 Z', CREAM) + C(-9, -52, 3.4, '#6d6478', { s: false }) + C(8, -56, 3.4, '#6d6478', { s: false }) + L('M-5 -44 q4 5 8 -2', '#6d6478', 3));
  const left = wallOf('#b09dcc', '#a48fc3', '#8f7cad', '#a99ac1') +
    opening({ u: 57, w: 40, sill: 27, h: 44, shape: 'rect', depth: 9, side: '#8e7ca6', bottom: '#fef7ea', back: '#7f8bbd', view: night(57, 40, 27, 44) + bars(57, 40, 27, 44, '#d9c3dc'), frame: '#e3c8da' }) +
    ledge(56, 42, -25, '#ddc2d0', '#a893a5') + curtains(56, 42, -71, -32, PLUM, '#db9fb5') + niche(17, ghost);
  const right = wallOf('#a28cbf', '#9784b6', '#8a77a9', '#a391b9') + niche(120, heart(128, -42, 6, '#eba0aa'));
  const top = '#dbbecc', H = 188;
  const chimney = seams(55, 105, -200, 0, 5.6, '#a88ca2', 2.5), side = seams(-2, 24, -200, 0, 5.6, '#94798d', 2.5);
  const hearth = opening({
    u: 62, w: 40, sill: 1, h: 30, rise: 19, depth: 18, side: '#77688f', bottom: '#8a7a92', back: '#776589', frame: '#ead1d0',
    over: C(74, -4, 13, '#f7c98a', { s: false, op: 0.35 }) + RW.up(78, 8, flame(0.95)),
  });
  const [lx, ly] = [204, 475];
  return walls(left, right, false) + floor(boards('#d0a898', FLOOR, 14) + rug(90, 92, 37, PLUM, star(90, 92, 10, '#f3d6ab', { s: '#f3d6ab', sw: 4 }))) + skirt() +
    slab(59, 1, 42, 19, 900 - H, top, { r: 4, base: H - 6, left: '#b89caf', right: '#9f8798', sides: RW.on(chimney, 20, 0, 0) + LW.on(side, 101, 0, 0) }) +
    slab(3, 51, 20, 53, 52, '#db9fb5', { r: 7, left: '#b57a98', right: '#9c6a85', trim: ['icing', GOLD] }) +
    slab(51, 1, 58, 28, H, top, { r: 7, left: '#b89caf', right: '#a38c9d', trim: ['icing', '#ead1d0'] }) + RW.on(hearth, 29, 0, 0) +
    (open ? ladder(8, 114, 'y', 0, 700, WOOD, 17)
      : ladder(3, 106, 'y', 318, 690, WOOD, 17) + L(`M${lx} ${ly} V560`, INK, 4, { op: 0.6 }) + C(lx, 578, 18, '#e2949f') + heart(lx, 579, 9, CREAM) + pendant(660, 20, 385, PLUM));
}

function attic() {
  const beam = '#c69f88', T = 83, S = 34;
  const wallOf = (c: string) => band(0, 150, -TALL, 0, c) + uprights(0, 150, -TALL, 0, 14, shade(c, -0.06), 2.5);
  const rafter = (u0: number, u1: number, c: string) => Poly([[u0, -76], [u0 + 6.5, -76], [u1 + 6.5, -148], [u1, -148]], c);
  const girder = band(0, 150, -75, -69, beam) + L('M0 -75 H150 M0 -69 H150', INK, 2.5);
  const left = wallOf('#917eb0') + rafter(16, 7, '#c0947d') + rafter(58, 30, '#c0947d') + rafter(101, 52, '#c0947d') + rafter(138, 72, '#c0947d') +
    opening({
      u: 70, w: 50, sill: 17, h: 51, shape: 'round', depth: 9, side: '#8674a4', back: '#7f8bbd', frame: '#e3c8da',
      view: night(66, 58, 15, 56) + C(104, -53, 6.5, '#fdeebb', { s: false }) + bars(70, 50, 17, 51, '#d9c3dc'),
    }) + girder;
  const nook = wbox(14, -31, 34, 1.8, 7, '#dbb9a7', '#c49b84') + books(22, -32.8, ['#a5d3bd', '#eec58a', '#cc92ab', '#8fb0d6'], 13, 5) + books(17, -12, ['#cc92ab', '#8fb0d6', '#eec58a', '#a5d3bd', '#c07f9d', '#b7a3da', '#eec58a'], 14, 5);
  const right = wallOf('#8a77a9') + rafter(16, 7, '#ab8478') + rafter(58, 26, '#ab8478') + rafter(108, 62, '#ab8478') + rafter(141, 96, '#ab8478') + girder +
    opening({ u: 13, w: 36, sill: 12, h: 43, depth: 7, side: '#79678f', bottom: '#c49b84', back: '#76628c', frame: '#dbb39c', fw: 6, over: nook });
  // the floor leaves the front of the room below open
  const rim: Array<[number, number]> = [fp(T, 330)];
  for (let i = 0; i <= 14; i++) { const t = i / 14; rim.push(fp(T + S * t * t, T + S * (1 - t) * (1 - t))); }
  rim.push(fp(330, T));
  const post = { r: 1, left: '#a9826f', right: '#a9826f' };
  const top = path([fp(0, 0), fp(0, 330), ...rim, fp(330, 0)]);
  return P(path([...rim, ...rim.map(([x, y]): [number, number] => [x, y + 46]).reverse()]) + ' Z', '#876a80', { sw: 3 }) +
    LW.on(left) + RW.on(right) + clip(`<path d="${top} Z"/>`, floor(boards('#c8a08c', [0, 0, 330, 330], 9))) + L(path([fp(0, 330), fp(0, 0), fp(330, 0)]), INK, 2.5) + edge(rim, ['icing', GOLD]) +
    slab(0, 47, 3, 12, 318, beam, post) + slab(0, 133, 3, 12, 318, beam, post) +
    pitHole(1, 105, 21, 30, 34, '#7f6c92', '#76678c', '#dbb39c') +
    clip(`<polygon points="${[fp(1, 135), fp(22, 135), fp(22, 105), fp(22, 105, 200), fp(1, 135, 200)].map((p) => p.join(',')).join(' ')}"/>`, ladder(8, 112, 'y', -60, 72, WOOD, 17)) +
    slab(59, 1, 42, 19, 900, '#dbbecc', { r: 4, left: '#b89caf', right: '#9f8798', sides: RW.on(seams(55, 105, -200, 0, 5.6, '#a88ca2', 2.5), 20, 0, 0) + LW.on(seams(-2, 24, -200, 0, 5.6, '#94798d', 2.5), 101, 0, 0) }) +
    slab(118, 1, 45, 29, 62, '#dbb3c5', { r: 7, left: '#ab859d', right: '#957890', trim: ['icing', GOLD] });
}

const hauntedBg = (open: boolean) => parlour(open) + (open ? G(attic(), 'translate(0 -680)') : '');

export const haunted: SceneDef = {
  id: 'haunted',
  name: 'My haunted house',
  mat: '#8a70b0',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, hauntedBg(open)),
  stickers: [
    char('hh-bear-vampire', 'Vampire bear', { sp: 'brownbear', body: 'cape', pose: 'raise', legs: 'walk', mouth: 'open' }),
    char('hh-bunny-pumpkin', 'Pumpkin bunny', { sp: 'bunny', body: 'pumpkin', held: 'candy', eyes: 'happy' }),
    char('hh-fox-wizard', 'Fox wizard', { sp: 'fox', body: ['robe', '#435b91'], hat: 'witch', held: 'wand' }),
    char('hh-raccoon-torch', 'Raccoon explorer', { sp: 'raccoon', body: ['hoodie', '#6bc5a5'], held: 'flashlight', mouth: 'o' }),
    char('hh-frog-potion', 'Frog with potion', { sp: 'frog', body: ['robe', '#62a550'], hat: 'witch', held: 'potion', eyes: 'happy' }),
    char('hh-sheep-candy', 'Sheep trick-or-treater', { sp: 'sheep', body: 'pumpkin', hat: 'ears', held: 'candy' }),
    char('hh-redpanda-space', 'Red panda astronaut', { sp: 'redpanda', body: 'space', held: 'candy', eyes: 'happy' }),
    obj('hh-ghost', 'Friendly ghost', prop.friendlyGhost(), [2, 6, 116, 120], 0.6),
    obj('hh-cauldron', 'Cauldron', prop.cauldron(), [-60, -132, 120, 142], 0.6),
    obj('hh-bat', 'Bat', prop.bat(), [-2, 8, 124, 60], 0.45),
    obj('hh-web', 'Spider web', prop.spiderWeb(), [-6, -6, 108, 119], 0.6),
  ],
  extended: {
    place: 'the attic',
    picture: BIG_UP,
    stickers: [
      char('hh-cat-witch', 'Witch cat', { sp: 'blackcat', body: 'robe', hat: 'witch', held: 'broom' }),
      char('hh-panda-mummy', 'Mummy panda', { sp: 'panda', body: 'mummy', face: 'bandage', pose: 'raise', legs: 'walk', mouth: 'o' }),
      char('hh-mouse-lantern', 'Mouse with lantern', { sp: 'mouse', body: 'cape', held: 'lantern' }),
      char('hh-dog-skull', 'Skeleton costume dog', { sp: 'dog', body: 'mummy', held: 'skull', mouth: 'open' }),
      obj('hh-pumpkin', "Jack-o'-lantern", prop.jackOLantern(), [1, 10, 118, 101], 0.45),
      obj('hh-candles', 'Candelabra', prop.candelabra(), [2, 4, 116, 161], 0.5),
    ],
  },
};
