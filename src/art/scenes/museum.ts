import { char, obj } from '../animals/base';
import { BIG_DOWN, SMALL, framed } from '../iso';
import * as prop from '../objects/props/museum';
import {
  band, bars, boards, bone, C, checks, CREAM, deck, E, floor, fp, G, hatch, hatchLadder, INK, L, ladder, ledge, LW, meadow, opening, P, path, pendant,
  pitHole, Poly, R, rail, RW, skirt, slab, spiral, stripes, TALL, walls, wbox,
} from '../scenery';
import { rng } from '../svg';
import type { SceneDef } from '../types';

const GOLD = '#f0c98c', STONE = '#fffbf1';

function gallery(open: boolean) {
  const dado = band(0, 150, -18, 0, '#f6ebdc') + rail(0, 150, -21, 3.4) + band(0, 150, -3.5, 0, CREAM);
  const beam = (front: string) => wbox(9, -108.6, 160, 6, 9, STONE, front);
  const window = (u: number) =>
    opening({ u, w: 40, sill: 27, h: 71, depth: 9, side: '#aacabc', bottom: '#fff5e5', back: '#c5e7f5', view: meadow(u, 40, 27, 66) + bars(u, 40, 27, 71) }) + ledge(u, 40, -25);
  const left = stripes(0, 150, -TALL, 0, '#adcfc2', '#b9d9cc') + dado + window(25) + window(86);
  const fossils = band(33, 114, -90, 0, '#deb892') + P('M33 -46 Q58 -58 80 -42 T114 -34 V0 H33 Z', '#d0a684', { s: false }) + spiral(54, -56, 16, '#f9e0c2') + spiral(95, -62, 7.5, '#e6c4d8') +
    G(bone(23, 0.26), 'translate(74 -45) rotate(-7)') + L('M74 -31 v-12 M74 -35 l-5 -6 M74 -35 l5 -3 M74 -39 l-4 -5', '#b38a68', 5);
  const right = stripes(0, 150, -TALL, 0, '#bddbcc', '#c8e3d6') + dado +
    opening({ u: 33, w: 81, sill: 24, h: 56, shape: 'rect', depth: 8, side: '#bc9474', bottom: '#edd2a5', back: '#deb892', view: fossils, frame: GOLD, fw: 6 });
  const pillar = { r: 1, left: '#f0e0cf', right: '#cec1ae' };
  const medallion = C(70, 88, 27.5, GOLD, { s: false }) + C(70, 88, 26, '#adcfc2', { s: false }) + spiral(70, 88, 18.6, '#f7debe');
  const pillars = slab(9, -6, 8, 6, 480, STONE, pillar) + slab(119, -6, 8, 6, 480, STONE, pillar) + slab(-6, 63, 6, 8, 480, STONE, pillar) + slab(-6, 127, 6, 8, 480, STONE, pillar);
  return walls(left, right, false) + pillars + floor(checks('#f2e6cb', '#e6d3bc') + medallion) + skirt() +
    LW.on(beam('#cec1ae')) + RW.on(beam('#f2e2d0')) + Poly([fp(0, 0, 527), fp(0, 9, 527), fp(9, 9, 527), fp(9, 0, 527)], STONE, { s: false }) +
    L(path([fp(0, 9, 527), fp(0, 0, 527), fp(9, 0, 527)]), INK, 2) + L(path([fp(0, 0, 527), fp(9, 9, 527), fp(9, 9, 499)]), INK, 2) +
    slab(17, 1, 113, 31, 30, '#f7cbc5', { r: 7, left: '#e6a6a7', right: '#c98f92', trim: ['icing', GOLD, 0.8] }) + hatch(open, '#e2bb90', '#a07f66');
}

function digSite() {
  const r = rng(4);
  const layers = (a: string, b: string, c: string) => band(0, 150, -TALL, 0, a) + P('M0 -120 Q30 -118 56 -92 T110 -84 T150 -58 V0 H0 Z', b, { s: false }) + P('M0 -56 Q28 -66 50 -46 T100 -44 T150 -22 V0 H0 Z', c, { s: false });
  const left = layers('#ddba94', '#c59a76', '#d3aa86') + spiral(118, -67, 11.5, '#f3dcbd');
  const right = layers('#ddba94', '#cfa480', '#c39874') +
    opening({ u: 83, w: 45, h: 55, rise: 24, depth: 22, side: '#8c6d60', bottom: '#b8906c', back: '#9c7c6b', frame: '#cc9e77', fw: 6, over: RW.up(95, -28, pendant(0, -100, 0, '#f2c98a')) }) +
    G(bone(22, 0.24), 'translate(131 -53) rotate(28)');
  const pebbles = Array.from({ length: 26 }, () => E(10 + r() * 135, 10 + r() * 135, 2.6 + r() * 1.6, 2.4 + r() * 1.4, '#d3b083', { s: false })).join('');
  const track = Array.from({ length: 11 }, (_, i) => R(96, 3 + i * 6.4, 18, 3.4, 1, '#bb946c', { s: false })).join('') + L('M99.5 0 V73 M110.5 0 V73', INK, 9) + L('M99.5 0 V73 M110.5 0 V73', '#e6dbe3', 6);
  const wood = { r: 1.5, left: '#d0a27a', right: '#b88d68' };
  const rib = (x: number, y: number, k: number) => G(P('M0 0 C-4 -26 12 -44 26 -46 C16 -34 14 -18 16 4 Z', CREAM), `translate(${x} ${y}) scale(${k})`);
  const [px, py] = fp(39, 123);
  const bones = G(rib(112, -8, 0.9) + rib(140, 8, 1) + rib(170, 26, 1) + rib(200, 44, 0.9) + rib(230, 66, 0.75) + G(bone(166, 0.8), 'translate(100 24) rotate(30)'), `translate(${px} ${py})`);
  const leg = (y: number) => slab(21, y, 4.5, 4.5, 190, '#e2b98e', wood);
  return LW.on(left) + RW.on(right) + floor(R(20, 20, 130, 130, 24, '#e6c9a1', { s: false }) + pebbles + track) +
    pitHole(39, 75, 54, 48, 82, '#a98468', '#f1dbae', '#d9b085', bones) +
    leg(42) + leg(88) + leg(136) + slab(2, 4, 25, 144, 13, '#ecc89c', { r: 1, base: 190, left: '#cb9d76', right: '#bc9270', decor: boards('#ecc89c', [2.6, 4, 26.4, 147.4], 9, 12) }) +
    ladder(34, 63, 'y', 0, 214, '#cfa07a', 14) + slab(108, 70, 38, 46, 62, '#edd2a5', { r: 17, left: '#cba07a', right: '#ba9171', trim: ['icing', '#f3dfb6'] }) + hatchLadder('#cfa07a');
}

const museumBg = (open: boolean) => {
  if (!open) return gallery(false);
  return floor(band(0, 330, 0, 330, '#e6c9a1'), -640) + G(digSite(), 'translate(0 640)') + gallery(true) + deck(46, '#ddaa9e', '#bc9285', ['icing', GOLD]);
};

export const museum: SceneDef = {
  id: 'museum',
  name: 'My dino museum',
  mat: '#d99572',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_DOWN : SMALL, museumBg(open)),
  stickers: [
    char('mus-bear-mag', 'Bear explorer', { sp: 'bear', body: 'vest', hat: 'safari', face: 'glasses', held: 'magnifier' }),
    char('mus-bunny-ticket', 'Bunny visitor', { sp: 'bunny', body: ['tee', '#fbd677'], hat: 'cap', held: 'ticket', legs: 'jump', mouth: 'open' }),
    char('mus-tiger-guide', 'Tiger tour guide', { sp: 'tiger', body: ['uniform', '#6bc5a5'], neck: 'lanyard', held: 'flag' }),
    char('mus-mouse-bone', 'Mouse with a bone', { sp: 'mouse', body: ['overalls', '#c6935f'], held: 'bone', eyes: 'happy' }),
    char('mus-panda-photo', 'Panda tourist', { sp: 'panda', body: ['tee', '#f797b6'], hat: 'cap', held: 'photo' }),
    char('mus-owl-map', 'Owl with a map', { sp: 'owl', body: ['vest', '#668fc8'], held: 'map' }),
    char('mus-robot-wave', 'Robot guide', { sp: 'robot', body: ['tee', '#f6f0e6'], hat: 'conductor', pose: 'point' }),
    obj('mus-skeleton', 'Dino skeleton', prop.dinoSkeleton(), [-121, -157, 243, 230], 1.0),
    obj('mus-vase', 'Ancient vase', prop.ancientVase(), [-90, -122, 179, 169], 0.8),
    obj('mus-eggdome', 'Dino egg', prop.dinoEgg(), [-32, -74, 64, 84], 0.9),
    obj('mus-bench', 'Bench', prop.bench(), [-119, -108, 239, 173], 0.9),
  ],
  extended: {
    place: 'the dig site',
    picture: BIG_DOWN,
    stickers: [
      char('mus-cat-brush', 'Cat fossil hunter', { sp: 'cat', body: 'labcoat', held: 'brush' }),
      char('mus-sheep-book', 'Sheep reading', { sp: 'sheep', body: ['sweater', '#9ccf8a'], face: 'glasses', held: 'book' }),
      char('mus-raccoon-egg', 'Raccoon with dino egg', { sp: 'raccoon', body: 'vest', held: 'egg', mouth: 'o' }),
      char('mus-koala-crystal', 'Koala with crystal', { sp: 'koala', body: ['tee', '#cab4fd'], held: 'crystal', eyes: 'happy' }),
      obj('mus-case', 'Egg display', prop.eggDisplay(), [-102, -137, 203, 198], 0.9),
      obj('mus-rope', 'Rope barrier', prop.ropeBarrier(), [-102, -112, 205, 174], 0.9),
      obj('mus-ammonite', 'Ammonite fossil', prop.ammoniteFossil(), [-28, -55, 56, 63], 0.9),
      obj('mus-bucket', 'Dig bucket and brush', prop.digBucketAndBrush(), [-17, -42, 57, 49], 1.1),
    ],
  },
};
