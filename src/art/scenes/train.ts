import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/train';
import {
  band, C, checks, cloud, CREAM, E, fir, floor, FLOOR, fp, G, INK, L, LW, opening, P, pendant, Poly, R, rail, RW, skirt, slab, TALL, uprights, walls,
  wbox,
} from '../scenery';
import type { SceneDef } from '../types';

/** Back corner of the platform, behind the ticket hall. */
const B = -180;

function ticketHall(open: boolean) {
  const bricks = (us: Array<[number, number]>, c: string) => us.map(([u, v]) => R(u, v, 17, 10, 3, c, { s: false })).join('');
  const wallOf = (top: string, low: string) => band(0, 150, -TALL, -69, top) + band(0, 150, -69, 0, low);
  const dado = band(0, 150, -18, 0, '#fff3e0') + rail(0, 150, -20) + rail(0, 150, -69, 4);
  const teal = '#adcfc2', gold = '#eec58a';
  const left = wallOf('#f9d4c0', '#f3bba7') + bricks([[-1, -62], [80, -62], [0, -32], [70, -36], [80, -27], [122, -36]], '#e8ae98') + dado +
    opening({
      u: 14, w: 62, sill: 19, h: 35, rise: 20, depth: 14, side: '#e4bd93', bottom: '#d9b083', back: '#f5d79f', frame: teal, fw: 7,
      over: wbox(28, -19, 17, 9, 8, '#c5d8f0', '#a5bfe0') + wbox(50, -19, 13, 7, 10, '#fbe3a4', '#e6cd8b'),
    }) + wbox(12, -18, 74, 3.4, 9, '#f2cfa0', '#bc9673') +
    C(113, -47, 17, gold) + C(113.8, -47.8, 14.3, '#d9a96a') + C(113, -47, 13.7, CREAM) + L('M113 -47 V-56 M113 -47 L120 -44', '#7c5d4a', 6) +
    [[101.5, -47], [113, -35.8]].map(([u, v]) => C(u, v, 1, '#c98f7a', { s: false })).join('');
  const door = opening({
    u: 48, w: 46, h: 54, rise: 24, depth: open ? 7 : 3, side: open ? '#e2ddd3' : '#7c9b92', bottom: open ? '#e2ddd3' : '#f0d7bb', back: '#93bdaf', frame: teal, fw: 7,
    view: open
      ? band(48, 94, -60, 0, '#f6e5cf') + [[52, -38], [70, -22], [86, -40], [54, -8]].map(([u, v]) => Poly([[u - 8, v - 4], [u, v - 8], [u + 8, v - 4], [u, v]], '#ecd4bc', { s: false })).join('')
      : uprights(48, 94, -54, 0, 7.7, '#7fa99b', 2.5) + L('M71 0 V-56', INK, 3) + R(53, -48, 13, 19, 4, '#dceff4') + R(74.5, -48, 13, 19, 4, '#dceff4') + C(67, -23, 1.7, '#fbd99a') + C(75, -23, 1.7, '#fbd99a'),
  });
  const chips = [['#fff0c2', '#f2a9b4'], ['#fff0c2', '#a9dcc6'], ['#fff0c2', '#fbd98c']].map(([a, b], i) =>
    R(114, -46 + i * 7.5, 12, 4.2, 1.5, a, { s: false }) + R(129, -46 + i * 7.5, 9, 4.2, 1.5, b, { s: false })).join('');
  const right = wallOf('#fbdecc', '#f6c5b1') + bricks([[0, -62], [30, -52], [80, -63], [0, -30], [110, -57]], '#eeb8a3') + dado + door +
    opening({ u: 112, w: 34, sill: 27, h: 28, shape: 'rect', depth: 6, side: '#6d7690', bottom: '#9aa3bf', back: '#7e8bad', view: chips, frame: gold });
  const pillar = (x: number) => slab(x, -5, 7, 6, 264, CREAM, { r: 1.5, left: '#f0d9c1', right: '#cebaa6' });
  return walls(left, right, open) + pillar(35) + pillar(95) +
    floor(checks('#f6e0c5', '#edd2b4', FLOOR, 15) + band(58, 87, 0, 150, '#eba7a5') + L('M61.5 0 V150 M83.5 0 V150', '#f6d3cc', 6)) + skirt() +
    (open ? '' : pendant(437, -8, 390, gold) + pendant(867, -18, 363, gold));
}

/** Lamp post on a round foot. */
const lampPost = (x: number, y: number) => {
  const [px, py] = fp(B + x, B + y);
  const drum = (r: number, h: number, c: string, top: string) =>
    P(`M${-r} ${-h} V0 A${r} ${r * 0.58} 0 0 0 ${r} 0 V${-h} Z`, c) + E(0, -h, r, r * 0.58, top);
  return G(E(0, 4, 38, 20, INK, { s: false, op: 0.12 }) + drum(27, 16, '#8fb3a6', '#adcfc2') + R(-6, -245, 12, 238, 5, '#93b8ab') +
    E(0, -238, 46, 42, '#fff0b0', { s: false, op: 0.45 }) + G(drum(33, 34, '#eadb9f', '#fff6cf'), 'translate(0 -222)') + G(drum(41, 14, '#8fb3a6', '#adcfc2'), 'translate(0 -254)'), `translate(${px} ${py})`);
};

function platform() {
  const E_ = 104;
  const sky = band(0, 1320, 0, 460, '#c2e5f1') + P('M0 200 Q660 160 1320 200 V460 H0 Z', '#dceff4', { s: false }) + C(1005, 250, 82, '#fdf3cf', { s: false, op: 0.7 }) +
    P('M0 350 Q660 310 1320 372 V600 H0 Z', '#feeed4', { s: false }) + cloud(480, 200, 1) +
    P('M250 470 L425 290 Q455 248 487 290 L660 475 Z', '#bccbe5', { s: false }) + P('M400 314 L425 290 Q455 248 487 290 L520 321 Q490 308 470 325 Q440 304 400 314 Z', CREAM, { s: false }) +
    P('M500 440 Q590 430 700 480 Q880 338 1080 480 Q1180 430 1320 426 V700 H500 Z', '#bfdeb8', { s: false }) +
    P('M500 520 Q660 470 808 530 Q950 480 1098 526 Q1200 480 1320 492 V700 H500 Z', '#acd4a0', { s: false }) +
    P('M0 600 Q400 570 700 575 Q820 575 900 592 Q1100 560 1220 592 L1320 588 V1300 H0 Z', '#bce0a9', { s: false }) +
    G(fir(0.75), 'translate(900 550)') + G(fir(1.05), 'translate(1130 560)') + G(fir(0.82), 'translate(1190 578)');
  const sleepers = Array.from({ length: 28 }, (_, i) => R(12 + i * 13, 56, 6, 36, 1.5, '#cb9f77', { s: '#b38a68', sw: 1.5 })).join('');
  const track = band(-60, 330, 51, E_, '#c6b3b9') + sleepers + [63, 85].map((y) => R(-60, y, 390, 2.6, 0, '#eadfe6', { sw: 2 })).join('');
  const deck = band(-60, 330, E_, 330, '#f6e5cf') + G(checks('#f6e5cf', '#ecd4bc', [-72, 108, 330, 330])) + band(-60, 330, E_, E_ + 6, '#fffbf1') + band(-60, 330, E_ + 8, E_ + 13, '#fde69c');
  const hill = slab(B - 90, B + 18, 100, 92, 202, '#c9e9ae', {
    r: 18, left: '#d0a682', right: '#ad8765', trim: ['grass', '#a9d690', 1.35],
    sides: RW.on(band(-90, 10, -14, 0, '#c4966f') + band(-90, 10, -38, -26, '#dcb592'), B + 110, 0, B) + LW.on(band(0, 120, -14, 0, '#a07b58') + band(0, 120, -38, -26, '#b9926f'), B + 10, 0, B),
  });
  const tunnel = LW.on(opening({ u: 51, w: 49, sill: 1, h: 41, rise: 27, depth: 24, side: '#8c798d', bottom: '#ac98a4', back: '#857382', frame: '#f3d9c4' }), B + 10, 0, B);
  const signal = slab(B + 152, B + 32, 8, 8, 168, CREAM, { r: 1.5, left: '#fff3e0', right: '#dad1bf' }) + slab(B + 150.5, B + 30.5, 11, 11, 76, '#a5afc8', { r: 1.5, base: 168, left: '#7e8bad', right: '#7e8497' });
  const [sx, sy] = fp(B + 156, B + 43, 168);
  return G(sky, 'translate(0 -880)') + floor(G(track, `translate(${B} ${B})`)) + hill + tunnel + floor(G(deck, `translate(${B} ${B})`)) +
    signal + C(sx - 6, sy - 50, 10, '#a9dcc6') + C(sx - 6, sy - 24, 10, '#f2afb3') + lampPost(76, 134) + lampPost(250, 134);
}

const trainBg = (open: boolean) => (open ? platform() : '') + ticketHall(open);

export const train: SceneDef = {
  id: 'train',
  name: 'My train station',
  mat: '#879cd0',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, trainBg(open)),
  stickers: [
    char('tr-bear-conductor', 'Bear conductor', { sp: 'bear', body: 'uniform', hat: 'conductor', held: 'flag' }),
    char('tr-bunny-case', 'Bunny traveller', { sp: 'bunny', body: ['dress', '#86b7d7'], hat: 'bow', held: 'suitcase' }),
    char('tr-cat-ticket', 'Cat with ticket', { sp: 'greycat', body: ['sweater', '#fba4b2'], held: 'ticket' }),
    char('tr-sheep-coffee', 'Sheep with coffee', { sp: 'sheep', body: ['hoodie', '#6bc5a5'], held: 'coffee' }),
    char('tr-tiger-wave', 'Tiger backpacker', { sp: 'tiger', body: 'safari', hat: 'cap', pose: 'wave', legs: 'walk', mouth: 'open' }),
    char('tr-pig-gift', 'Pig with a gift', { sp: 'pig', body: ['sweater', '#cab4fd'], held: 'gift', eyes: 'happy' }),
    char('tr-giraffe-book', 'Giraffe with a book', { sp: 'giraffe', body: ['coat', '#668fc8'], held: 'book' }),
    obj('tr-bench', 'Station bench', prop.stationBench(), [-125, -137, 253, 209], 0.9),
    obj('tr-clock', 'Station clock', prop.stationClock(), [16, -11, 88, 248], 0.6),
    obj('tr-cart', 'Luggage cart', prop.luggageCart(), [-141, -121, 306, 193], 0.9),
  ],
  extended: {
    place: 'the platform',
    picture: BIG_UP,
    stickers: [
      char('tr-dog-paper', 'Dog reading the news', { sp: 'dog', body: ['vest', '#85808a'], face: 'glasses', held: 'newspaper' }),
      char('tr-duck-balloon', 'Duck with balloon', { sp: 'duck', body: ['tee', '#f797b6'], held: 'balloon' }),
      char('tr-panda-map', 'Panda tourist', { sp: 'panda', body: ['hoodie', '#fbd677'], neck: 'camera', held: 'map' }),
      char('tr-mouse-umbrella', 'Mouse with umbrella', { sp: 'mouse', body: ['coat', '#6bc5a5'], held: 'umbrella' }),
      obj('tr-engine', 'Steam engine', prop.steamEngine(), [-205, -198, 416, 322], 1.0),
      obj('tr-carriage', 'Carriage', prop.carriage(), [-205, -192, 410, 298], 1.0),
    ],
  },
};
