import { char, obj } from '../animals/base';
import { isoBox, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, pottedPlant, tiles, windowFrame } from '../objects/common';
import { C, E, L, P, R, sparkle } from '../svg';
import type { SceneDef } from '../types';

const loaf = (x: number, y: number, w = 10) =>
  E(x, y, w / 2, w / 3.2, '#e9a55f', { sw: 1.4 }) + L(`M${x - w / 4} ${y - 1} l2 -2 M${x} ${y - 1} l2 -2 M${x + w / 4} ${y - 1} l2 -2`, '#f6d3a8', 1.2);

export const cafeTable = () =>
  [[22, 60], [118, 60]].map(([x]) => R(x - 12, 40, 24, 8, 3, '#ff9fb2') + L(`M${x - 10} 48 V100 M${x + 10} 48 V100`, '#c98f55', 4) + R(x - 14, 62, 28, 6, 3, '#ff9fb2') + L(`M${x - 12} 68 V100 M${x + 12} 68 V100`, '#c98f55', 4)).join('') +
  L('M70 52 V96 M56 100 H84', '#5b6b7a', 5) + E(70, 50, 42, 10, '#ffffff') + E(70, 47, 42, 10, '#fff3e6') +
  R(52, 30, 12, 14, 3, '#ffffff', { sw: 1.8 }) + E(84, 42, 10, 3, '#ffffff', { sw: 1.6 }) + P('M78 40 L84 30 L90 40 Z', '#ffd3e0', { sw: 1.6 }) + C(84, 29, 2.4, '#ff5c7a', { sw: 1.2 });

const counter = () =>
  R(10, 56, 160, 70, 6, '#ffd3e0') + R(16, 62, 148, 14, 3, '#ffffff', { sw: 1.6 }) + L('M30 62 V76 M50 62 V76 M70 62 V76 M90 62 V76 M110 62 V76 M130 62 V76 M150 62 V76', '#ff9fb2', 4) +
  R(14, 10, 152, 46, 6, '#e6f6ff', { fo: 0.7 }) + R(14, 48, 152, 8, 2, '#ffffff') +
  P('M34 44 L28 30 Q40 22 52 30 L46 44 Z', '#ffb3d1', { sw: 1.6 }) + C(40, 24, 3, '#ff5c7a', { sw: 1.2 }) +
  R(64, 28, 30, 16, 3, '#fff3e6', { sw: 1.6 }) + R(64, 24, 30, 6, 2, '#c98f55', { sw: 1.4 }) +
  E(124, 40, 14, 5, '#f2b05e') + E(124, 36, 12, 4, '#ffe066', { sw: 1.4 }) + E(152, 40, 8, 6, '#c98f55') + E(152, 34, 6, 3, '#ff9fc0', { sw: 1.2 }) +
  L('M20 18 Q24 14 30 14', '#ffffff', 3) + R(76, 90, 28, 22, 4, '#ffffff', { sw: 1.6 }) + P('M90 106 Q82 100 84 96 Q86 92 90 96 Q94 92 96 96 Q98 100 90 106 Z', '#ff6b8b', { s: false });

const oven = () =>
  R(14, 30, 112, 110, 10, '#ff9f8a') + R(26, 62, 88, 62, 8, '#3a3540') + R(34, 70, 72, 46, 5, '#ffb347', { fo: 0.75 }) +
  E(70, 104, 26, 8, '#e9a55f') + L('M54 102 l4 -3 M68 102 l4 -3 M82 102 l4 -3', '#f6d3a8', 1.6) +
  R(30, 54, 80, 6, 3, '#c9ccd6') + [40, 60, 80, 100].map((x) => C(x, 42, 5, '#fff3e6', { sw: 1.6 })).join('') +
  R(50, 0, 40, 30, 4, '#c9ccd6') + L('M58 0 q-4 -8 0 -14 M70 0 q-4 -8 0 -14 M82 0 q-4 -8 0 -14', '#ffffff', 2, { op: 0.8 });

const bigCake = () =>
  L('M60 150 V128', '#c9ccd6', 6) + E(60, 150, 30, 7, '#c9ccd6') + E(60, 126, 54, 10, '#ffffff') +
  R(14, 82, 92, 40, 10, '#ffd3e0') + P('M14 92 Q22 100 30 92 Q38 100 46 92 Q54 100 62 92 Q70 100 78 92 Q86 100 94 92 Q100 98 106 92 L106 86 L14 86 Z', '#ffffff', { sw: 1.8 }) +
  R(30, 46, 60, 38, 8, '#c9b3ff') + P('M30 56 Q38 64 46 56 Q54 64 62 56 Q70 64 78 56 Q84 62 90 56 L90 50 L30 50 Z', '#ffffff', { sw: 1.8 }) +
  [40, 60, 80].map((x) => R(x - 2, 28, 4, 20, 1.5, '#7fd3e6', { sw: 1.2 }) + E(x, 24, 3, 5, '#ffd45c', { s: false })).join('') +
  [24, 44, 64, 84, 100].map((x) => C(x, 108, 3, '#ff5c7a', { sw: 1.2 })).join('') + sparkle(108, 40, 6, '#ffe066');

const coffeeMachine = () =>
  R(16, 10, 88, 110, 10, '#c9ccd6') + R(24, 18, 72, 28, 5, '#5b6b7a') + C(40, 32, 6, '#ff6b6b', { sw: 1.4 }) + C(60, 32, 6, '#7cc96a', { sw: 1.4 }) + C(80, 32, 6, '#ffd45c', { sw: 1.4 }) +
  R(30, 50, 60, 54, 4, '#3a3540') + R(52, 50, 16, 10, 2, '#9aa6b2') + R(48, 82, 24, 22, 4, '#ffffff') + L('M72 88 q8 0 8 6 q0 6 -8 6', '#3b2f2f', 2.4) +
  L('M54 76 q-3 -5 0 -9 M62 76 q-3 -5 0 -9', '#ffffff', 2) + R(10, 118, 100, 10, 4, '#9aa6b2');

function bakeryBg() {
  const shelves = [30, 52, 74].map((y) => R(8, y, 84, 3, 1, '#c98f55', { sw: 1.4 })).join('');
  const breads = [10, 21, 32, 43, 60, 72, 84].map((x, i) => loaf(x + 4, 27.5, i % 2 ? 9 : 11)).join('') +
    [14, 28, 42, 58, 74].map((x) => E(x + 2, 49, 5, 3.4, '#f2b05e', { sw: 1.3 }) + E(x + 2, 47.5, 4, 1.6, '#f6d3a8', { s: false })).join('') +
    [12, 24, 36, 48, 60, 72, 84].map((x, i) => P(`M${x} 74 Q${x + 4} 66 ${x + 8} 74 Z`, i % 2 ? '#c98f55' : '#e9a55f', { sw: 1.3 })).join('');
  const jars = [-40, -30, -20].map((x, i) => R(x, 44, 8, 10, 2, '#e6f6ff', { sw: 1.4 }) + R(x + 1, 48, 6, 5, 1, ['#ff9fb2', '#ffd45c', '#c98f55'][i], { s: false }) + R(x - 0.5, 42, 9, 3, 1, '#c98f55', { sw: 1 })).join('');
  const left = fill('#bfe8dc', LEFT) + L('M-50 84 H100', '#9fd3c4', 2) + R(-50, 84, 150, 16, 0, '#ffffff', { s: false }) +
    L('M-50 88 H100 M-50 92 H100 M-50 96 H100', '#e6f2ee', 1) + shelves + breads +
    R(-44, 54, 34, 3, 1, '#c98f55', { sw: 1.4 }) + jars + R(-42, 14, 30, 22, 2, '#ffffff', { s: '#ff9fb2', sw: 4 }) + P('M-27 32 Q-36 24 -34 20 Q-31 16 -27 21 Q-23 16 -20 20 Q-18 24 -27 32 Z', '#ff8fb8', { s: false });
  const right = fill('#ffd9d2', RIGHT) + L('M0 84 H150', '#f2b5a7', 2) + R(0, 84, 150, 16, 0, '#ffffff', { s: false }) +
    windowFrame(104, 18, 30, 34, '#ffffff', '#cdeefc') + P('M102 16 H136 V22 Q127 28 119 22 Q111 28 102 22 Z', '#ff9fb2', { sw: 1.4 }) +
    L('M120 0 V8', '#3b2f2f', 1.2) + P('M116 12 Q120 6 124 12 Z', '#ffd45c', { sw: 1.2 }) +
    R(10, 16, 36, 30, 2, '#3e4a4a', { s: '#c98f55', sw: 5 }) + L('M15 24 h20 M15 30 h26 M15 36 h16 M15 42 h22', '#ffffff', 1.5, { op: 0.8 }) + C(40, 24, 2.4, '#ff9fb2', { s: false }) +
    windowFrame(58, 18, 30, 34, '#ffffff', '#cdeefc') + P('M56 16 H90 V22 Q81 28 73 22 Q65 28 56 22 Z', '#ff9fb2', { sw: 1.4 }) +
    [30, 72].map((x) => L(`M${x} 0 V8`, '#3b2f2f', 1.2) + P(`M${x - 4} 12 Q${x} 6 ${x + 4} 12 Z`, '#ffd45c', { sw: 1.2 })).join('');
  const front = isoBox(6, 8, 22, 60, 50, '#ffd3e0', '#ffb3c6', '#f09ab0') +
    sprites([
      { x: 14, y: 20, svg: `<g transform="translate(-24 -62) scale(0.4)">${bigCake()}</g>`, h: 50 },
      { x: 14, y: 48, svg: R(-14, -20, 28, 20, 4, '#e6f6ff', { fo: 0.8 }) + E(0, -8, 9, 5, '#f2b05e', { sw: 1.4 }), h: 50 },
      { x: 80, y: 8, svg: pottedPlant('#ffffff', '#7cc96a', 80) },
    ]);
  return room({
    mat: '#f2b5a7', left: '#bfe8dc', right: '#ffd9d2', floor: '#fff3e6',
    leftDecor: left, rightDecor: right, floorDecor: tiles('#fff3e6', '#f7c9c0', 10), front,
  });
}

export const bakery: SceneDef = {
  id: 'bakery',
  name: 'Bakery & Café',
  mat: '#f2b5a7',
  background: bakeryBg,
  stickers: [
    char('bake-bear-pin', 'Bear baker', { sp: 'bear', body: 'chef', hat: 'chef', held: 'rollingpin' }),
    char('bake-bunny-cupcake', 'Bunny with cupcake', { sp: 'bunny', body: ['apron', '#ff9fb2'], hat: 'bow', held: 'cupcake' }),
    char('bake-cat-coffee', 'Cat barista', { sp: 'cat', body: ['apron', '#5cc9a7'], hat: 'cap', held: 'coffee' }),
    char('bake-sheep-cake', 'Sheep with cake', { sp: 'sheep', body: 'chef', hat: 'chef', held: 'cake', eyes: 'happy' }),
    char('bake-mouse-croissant', 'Mouse with croissant', { sp: 'mouse', body: ['apron', '#ffd45c'], held: 'croissant' }),
    char('bake-fox-baguette', 'Fox with baguette', { sp: 'fox', body: 'chef', hat: 'beret', held: 'baguette' }),
    char('bake-panda-pie', 'Panda with pie', { sp: 'panda', body: ['apron', '#ff9f8a'], held: 'pie' }),
    char('bake-duck-tray', 'Duck with cookies', { sp: 'duck', body: ['apron', '#c9b3ff'], hat: 'chef', held: 'tray' }),
    char('bake-dog-donut', 'Dog eating a donut', { sp: 'dog', body: ['tee', '#7fb7dd'], held: 'donut', mouth: 'open' }),
    char('bake-hedgehog-cocoa', 'Hedgehog with cocoa', { sp: 'hedgehog', body: ['sweater', '#ffd45c'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    obj('bake-table', 'Café table', cafeTable(), [6, 24, 128, 80], 0.75),
    obj('bake-counter', 'Pastry counter', counter(), [6, 6, 168, 124], 0.8),
    obj('bake-oven', 'Oven', oven(), [10, -16, 120, 160], 0.7),
    obj('bake-cake', 'Party cake', bigCake(), [6, 16, 110, 144], 0.55),
    obj('bake-coffee', 'Coffee machine', coffeeMachine(), [6, 6, 108, 126], 0.55),
  ],
};
