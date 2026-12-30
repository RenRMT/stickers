import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, framed } from '../iso';
import * as prop from '../objects/props/underwater';
import {
  band, C, checks, clip, CREAM, E, edge, floor, fp, G, INK, L, LW, opening, P, Poly, R, rail, RW, skirt, slab, TALL, uprights, walls, wbox,
} from '../scenery';
import { shade } from '../svg';
import type { SceneDef } from '../types';

/** Origin of the reef's floor units, behind the lab. */
const B = -180;
const SHELL = '#f3e6da';

const fish = (c: string) => P('M-24 14 Q-16 6 -10 0 Q8 -22 30 -18 Q26 6 4 12 Q-4 14 -10 8 Q-16 20 -30 30 Q-26 20 -24 14 Z', c) + C(18, -10, 3, INK, { s: false });

function lab(open: boolean) {
  const wallOf = (c: string, dark: string) => band(0, 150, -TALL, 0, c) + uprights(0, 150, -TALL, 0, 14, shade(c, -0.07)) + band(0, 150, -15, 0, dark) +
    Array.from({ length: 7 }, (_, i) => R(5 + i * 23, -10, 16, 2.6, 1.3, shade(dark, 0.2), { s: false })).join('') +
    rail(0, 150, -17.5, 3.4, SHELL) + rail(0, 150, -3, 3, SHELL) + rail(0, 150, -69, 4, SHELL) + rail(0, 150, -76, 4.6, '#f7b4b1') + rail(0, 150, -82.5, 4.6, '#fad99a');
  const porthole = (u: number, c: string) => opening({
    u, w: 48, sill: 16, h: 48, shape: 'round', depth: 11, side: '#6a97aa', back: '#abd8eb', fw: 9,
    view: P(`M${u} 0 V-32 Q${u + 14} -46 ${u + 26} -34 T${u + 52} -36 V0 Z`, '#8db8d9', { s: false }) + LW.up(u + 21, -43, fish(c)),
  });
  const left = wallOf('#78acbb', '#6595a6') + porthole(13, '#f5cf7a') + porthole(82, '#f5a3a0');
  const desk = R(20, -40, 20, 16, 3, '#a9e0ea') + L('M23 -31 q3.5 -6 7 0 t7 0', CREAM, 5) + R(46, -30, 22, 3.4, 1.7, '#c9b5e8') + C(50, -37, 3.6, '#f7b4b1') + C(62, -39, 3.6, '#f5cf7a');
  const spoke = [0, 60, 120].map((a) => L(`M${113 + 10 * Math.cos((a * Math.PI) / 180)} ${-25 + 10 * Math.sin((a * Math.PI) / 180)} L${113 - 10 * Math.cos((a * Math.PI) / 180)} ${-25 - 10 * Math.sin((a * Math.PI) / 180)}`, INK, 9) +
    L(`M${113 + 10 * Math.cos((a * Math.PI) / 180)} ${-25 + 10 * Math.sin((a * Math.PI) / 180)} L${113 - 10 * Math.cos((a * Math.PI) / 180)} ${-25 - 10 * Math.sin((a * Math.PI) / 180)}`, '#fad99a', 4.5)).join('');
  const airlock = opening({
    u: 90, w: 47, sill: 1.5, h: 47, shape: 'round', depth: open ? 8 : 5, side: open ? '#d8ccc2' : '#84a9b6', back: open ? '#f0e1c0' : '#accbd1', frame: '#fad99a', fw: 10,
    view: open ? P('M86 0 V-6 L142 -62 V0 Z', '#cfe2e0', { s: false }) + L('M86 -6 L142 -62', INK, 2)
      : C(113, -25, 17, 'none', { s: '#94b7bf', sw: 5 }) + spoke + C(113, -25, 11, 'none', { sw: 11 }) + C(113, -25, 11, 'none', { s: '#fad99a', sw: 6 }) + C(113, -25, 3.4, '#f5a3a0'),
  });
  const right = wallOf('#81b8c3', '#6d9fac') +
    opening({ u: 15, w: 60, sill: 21, h: 26, shape: 'rect', depth: 9, side: '#5b87a0', bottom: SHELL, back: '#648ea4', view: desk, frame: SHELL, fw: 7 }) + airlock;
  // round platform in the corner
  const arc = (h: number) => Array.from({ length: 13 }, (_, i): [number, number] => { const t = (Math.PI / 2) * (1 - i / 12); return fp(48 * Math.cos(t), 48 * Math.sin(t), h); });
  const corner = Poly([...arc(26), ...arc(0).reverse()], '#b9a99c') + Poly([fp(0, 0, 26), ...arc(26)], '#e9decf') + edge(arc(26), ['icing', CREAM, 0.9]);
  const pool = C(82, 88, 33, SHELL, { sw: 3 }) + clip('<circle cx="82" cy="88" r="28"/>', C(82, 88, 28, '#6ba1bd', { s: false }) + C(89, 95, 28, '#8cc6d9', { s: false }) + C(89, 95, 17, '#aae1ec', { s: false })) +
    C(82, 88, 28, 'none', { sw: 3 }) + L('M74 81 q5 -2 9 2 M90 99 q5 -2 9 2', CREAM, 4);
  return walls(left, right, open, SHELL) + floor(checks('#dbece9', '#cbe2df') + pool) + skirt() + corner +
    slab(11, 0, 68, 16, 26, CREAM, { r: 6, base: 78, left: SHELL, right: '#d8ccc2', trim: ['icing', '#f7b4b1'] });
}

/** Table coral around a screen point: `w` px wide, standing h px high. */
const coral = (x: number, y: number, w: number, h: number, c: string) => {
  const k = w / 220, d = 'M-112 0 C-104 -26 -92 -30 -76 -56 C-58 -76 50 -78 72 -54 C84 -30 104 -22 112 0 C104 34 60 44 8 46 C-50 46 -100 26 -112 0 Z';
  return G(E(-6, h + 22, 88, 36, INK, { s: false, op: 0.13 }) + P(`M-30 20 V${h + 10} Q0 ${h + 40} 34 ${h + 10} V20 Z`, shade(c, -0.18)) + P(`M10 30 Q44 ${h * 0.5} 84 ${h * 0.35} L78 10 Z`, shade(c, -0.12)) +
    P(d, shade(c, -0.12), { t: 'translate(0 18)' }) + P('M-112 0 V18 M112 0 V18', 'none') + P(d, c) + E(2, -14, 64, 36, 'none', { s: shade(c, 0.35), sw: 4 }), `translate(${x} ${y}) scale(${k})`);
};
const kelp = (x: number, y: number, k = 1) => G(
  P('M-28 0 C-52 -70 -14 -90 -20 -152 C4 -110 -20 -60 -12 0 Z', '#8abf9b') + P('M4 0 C-6 -50 24 -70 16 -124 C48 -84 18 -50 24 0 Z', '#9fd3ad') +
  P('M-10 0 C-30 -80 14 -100 0 -190 C36 -120 0 -70 6 0 Z', '#96d0aa'), `translate(${x} ${y}) scale(${k})`);

function reef() {
  const bubble = [[629, 292, 10], [794, 266, 8], [644, 365, 10], [923, 320, 8], [490, 333, 4], [476, 368, 5], [411, 446, 8], [223, 467, 7], [203, 530, 9], [278, 522, 11], [866, 452, 7], [911, 493, 8], [914, 514, 11]]
    .map(([x, y, r]) => C(x, y, r, CREAM, { s: false, op: 0.6 })).join('');
  const water = band(0, 1320, 0, 620, '#7fb8d4') + P('M0 0 H1320 V360 Q1000 500 660 500 T0 360 Z', '#a8dae9', { s: false }) + P('M0 0 H1320 V120 Q900 300 660 300 T0 120 Z', '#c9e9f1', { s: false }) +
    [[380, 490, 310, 470], [650, 815, 620, 845], [905, 1010, 932, 1070]].map(([a, b, c, d]) => Poly([[a, 200], [b, 200], [d, 540], [c, 540]], CREAM, { s: false, op: 0.22 })).join('') +
    P('M0 490 Q180 440 370 526 Q570 444 780 530 Q980 380 1200 530 L1320 470 V700 H0 Z', '#7cb1cf', { s: false }) +
    P('M0 560 Q110 520 200 580 Q330 460 460 578 Q590 490 720 578 Q850 510 980 578 Q1110 460 1240 578 L1320 540 V700 H0 Z', '#84bacd', { s: false }) + bubble +
    P('M0 624 Q120 596 270 640 Q430 594 600 640 Q760 606 930 640 Q1090 582 1320 652 V760 H0 Z', '#ded7bc', { s: false }) +
    P('M0 680 Q120 666 240 684 T540 684 T840 684 T1140 684 L1320 676 V1500 H0 Z', '#f0e1c0', { s: false }) +
    [[660, 738], [610, 948], [708, 964], [322, 1252], [418, 1216], [116, 1335], [860, 1240]].map(([x, y]) => L(`M${x} ${y} q22 0 31 17`, '#d3c69c', 3)).join('');
  const stone = { left: '#efe3d2', right: '#c5bfaf' }, white = '#f8eddd';
  const pillar = (y: number, cap: number) => slab(B + 40, B + y, 20, 20, 22, white, { r: 2, ...stone }) + slab(B + 44, B + y + 4, 12, 12, cap - 22, white, { r: 6, base: 22, left: '#e7dac8', right: '#c5bfaf' }) +
    slab(B + 41, B + y + 1, 18, 18, 18, white, { r: 2, base: cap, ...stone });
  const arch = pillar(116, 196) + slab(B + 40, B + 114, 20, 80, 26, white, { r: 3, base: 214, ...stone, trim: ['grass', '#a5d8b4', 0.9] }) + pillar(186, 196);
  const cave = slab(B + 100, B + 11, 88, 88, 152, '#e7c9d8', {
    r: 44, left: '#c9a9bf', right: '#ab8ca6', trim: ['icing', '#f6dbe6', 1.5],
    sides: P('M700 760 Q1010 900 1320 740 V790 Q1010 950 700 810 Z', '#a886a2', { s: false, op: 0.45, t: 'translate(0 -520)' }),
  }) +
    RW.on(opening({ u: 125, w: 39, sill: 2, h: 35, depth: 18, side: '#9485ae', bottom: '#e7d1b0', back: '#7f74a3', frame: '#f6dbe6', over: wbox(140, -2, 7, 8, 7, '#fbe3a4', '#eccb7c') }), B + 99, 0, B);
  return G(water + kelp(546, 804), 'translate(0 -880)') + arch + cave + G(kelp(1262, 960, 0.5) + coral(508, 1082, 228, 90, '#f6c0ca') + coral(214, 1292, 168, 70, '#fcd4b0') + coral(1160, 1236, 156, 50, '#d7c8ed'), 'translate(0 -880)');
}

const underwaterBg = (open: boolean) => (open ? reef() : '') + lab(open);

export const underwater: SceneDef = {
  id: 'underwater',
  name: 'My underwater lab',
  mat: '#5fa9b2',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, underwaterBg(open)),
  stickers: [
    char('sea-frog-diver', 'Frog diver', { sp: 'frog', body: 'wetsuit', face: 'mask', held: 'starfish' }),
    char('sea-penguin-flask', 'Penguin scientist', { sp: 'penguin', body: 'labcoat', face: 'goggles', held: 'flask' }),
    char('sea-cat-fish', 'Cat with a fish', { sp: 'cat', body: 'wetsuit', face: 'mask', held: 'fish', eyes: 'happy' }),
    char('sea-raccoon-mag', 'Raccoon researcher', { sp: 'raccoon', body: 'labcoat', held: 'magnifier' }),
    char('sea-mouse-tablet', 'Mouse with tablet', { sp: 'mouse', body: 'labcoat', held: 'tablet' }),
    char('sea-robot', 'Lab robot', { sp: 'robot', body: ['tee', '#d6e4ea'], held: 'flask' }),
    char('sea-turtle-torch', 'Turtle diver', { sp: 'turtle', body: 'wetsuit', hat: 'goggles', held: 'flashlight' }),
    obj('sea-sub', 'Mini submarine', prop.miniSubmarine(), [-4, 4, 220, 118], 0.85),
    obj('sea-octopus', 'Octopus', prop.octopus(), [2, 6, 116, 111], 0.65),
    obj('sea-flasks', 'Lab flasks', prop.labFlasks(), [-39, -42, 60, 49], 1.2),
    obj('sea-tank', 'Fish tank', prop.fishTank(), [-121, -149, 243, 221], 0.9),
  ],
  extended: {
    place: 'the reef',
    picture: BIG_UP,
    stickers: [
      char('sea-otter-shell', 'Otter with shell', { sp: 'otter', body: ['tee', '#8bd1df'], held: 'shell' }),
      char('sea-bear-clip', 'Bear lab chief', { sp: 'bear', body: 'labcoat', face: 'glasses', held: 'clipboard' }),
      char('sea-duck-wave', 'Duck snorkeler', { sp: 'duck', body: 'wetsuit', face: 'mask', pose: 'wave', legs: 'walk' }),
      char('sea-dog-star', 'Dog diver', { sp: 'dog', body: 'wetsuit', face: 'goggles', held: 'crystal' }),
      obj('sea-coral', 'Coral', prop.coral(), [0, 27, 112, 119], 0.65),
      obj('sea-jelly', 'Jellyfish', prop.jellyfish(), [4, 6, 92, 112], 0.55),
      obj('sea-bubbles', 'Bubbles', prop.bubbles(), [0, 2, 68, 78], 0.5),
    ],
  },
};
