import { char, obj } from '../animals/base';
import { faceX, faceY, isoBox, onFloorAt, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, planks, tiles, windowFrame } from '../objects/common';
import { C, E, G, L, P, R } from '../svg';
import * as prop from '../objects/props/bakery';
import type { SceneDef } from '../types';

const loaf = (x: number, y: number, w = 10) =>
  E(x, y, w / 2, w / 3.2, '#e9a55f', { sw: 1.4 }) + L(`M${x - w / 4} ${y - 1} l2 -2 M${x} ${y - 1} l2 -2 M${x + w / 4} ${y - 1} l2 -2`, '#f6d3a8', 1.2);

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
  // pastry counter standing out in the room, with the baker's side toward the bread shelves
  const CX0 = 40, CY0 = 42, CW = 26, CD = 78, CH = 80;
  const pastryRow = (y: number, kinds: string[]) => kinds.map((c, i) => {
    const u = 9 + i * 10;
    return c === 'cro'
      ? P(`M${u - 3.6} ${y} Q${u} ${y - 12} ${u + 3.6} ${y} Z`, '#e9a55f', { sw: 1.3 })
      : c === 'don'
        ? R(u - 3.6, y - 9, 7.2, 9, 3.5, '#ff9fc0', { sw: 1.3 }) + R(u - 1.2, y - 6, 2.4, 3, 1.2, '#fff3e6', { s: false })
        : R(u - 3.4, y - 10, 6.8, 10, 2, c, { sw: 1.3 }) + R(u - 3.4, y - 13, 6.8, 4, 1.8, '#ffffff', { sw: 1 });
  }).join('');
  const display = faceX(CX0 + CW, CY0,
    R(0, -12, CD, 12, 0, '#e98aa4', { s: false }) + L(`M0 -12 H${CD}`, '#d9738f', 1.4) +
    R(4, -72, CD - 8, 50, 2, '#e6f6ff', { sw: 2 }) + L(`M4 -47 H${CD - 4}`, '#ffffff', 2.4) +
    pastryRow(-50, ['cro', '#ffd3e0', 'don', 'cro', '#c9b3ff', 'don', '#ffe066']) +
    pastryRow(-25, ['#ffe066', 'cro', '#ff9fb2', 'don', 'cro', '#ffd3e0', 'cro']) +
    L('M10 -68 L17 -61 M54 -68 L62 -60', '#ffffff', 2, { op: 0.8 }));
  const endPanel = faceY(CY0 + CD, CX0,
    R(0, -12, CW, 12, 0, '#ff9fb2', { s: false }) +
    G(P('M0 -28 Q-16 -38 -13 -48 Q-9 -57 0 -48 Q9 -57 13 -48 Q16 -38 0 -28 Z', '#ffffff', { s: false, op: 0.9 }), `translate(${CW / 2} 0) scale(${1 / 3.98 * 1.2} 1)`));
  // café nook: one step up along the window wall, wooden floor, window seat, low rail with an opening
  const NX = 30, ND = 32, NH = 20, GAP0 = 76, GAP1 = 96, up = (inner: string) => G(inner, `translate(0 ${-NH})`);
  const nookRail = (len: number, gaps: Array<[number, number]>) => {
    const open = (u: number) => gaps.some(([a, b]) => u > a && u < b);
    const posts = Array.from({ length: Math.floor(len / 6) + 1 }, (_, i) => i * 6).filter((u) => !open(u));
    const segs: string[] = [];
    let start = 0;
    for (const [a, b] of [...gaps, [len, len] as [number, number]]) { if (a > start) segs.push(`M${start} ${-NH - 34} H${a}`); start = b; }
    return posts.map((u) => L(`M${u} ${-NH} V${-NH - 34}`, '#c98f55', 2.4)).join('') + L(segs.join(' '), '#3b2f2f', 6) + L(segs.join(' '), '#ffd3e0', 3.6);
  };
  const nook =
    isoBox(NX, 0, 150 - NX, ND, NH, '#e9c28f', '#f09ab0', '#e07f98') + onFloorAt(NH, planks('#e9c28f', 6, 'x', 4, [NX, 0, 150, ND])) +
    up(isoBox(56, 0, 84, 9, 30, '#ffffff', '#f2e6f0', '#e6d6e2')) + up(onFloorAt(30, [0, 1, 2, 3].map((i) => R(58 + i * 20.5, 1, 19, 7, 2.5, '#ff9fb2', { sw: 1.4 })).join(''))) +
    faceY(ND, NX, nookRail(150 - NX, [[GAP0 - NX, GAP1 - NX]])) + faceX(NX, 0, nookRail(ND, []));
  const front = nook + isoBox(CX0, CY0, CW, CD, CH, '#fff3e6', '#ffb3c6', '#f09ab0') + display + endPanel;
  return room({
    left: '#bfe8dc', right: '#ffd9d2', floor: '#fff3e6',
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
    char('bake-bunny-cupcake', 'Bunny with cupcake', { sp: 'bunny', body: ['apron', '#fba4b2'], hat: 'bow', held: 'cupcake' }),
    char('bake-cat-coffee', 'Cat barista', { sp: 'cat', body: ['apron', '#6bc5a5'], hat: 'cap', held: 'coffee' }),
    char('bake-sheep-cake', 'Sheep with cake', { sp: 'sheep', body: 'chef', hat: 'chef', held: 'cake', eyes: 'happy' }),
    char('bake-mouse-croissant', 'Mouse with croissant', { sp: 'mouse', body: ['apron', '#fbd677'], held: 'croissant' }),
    char('bake-fox-baguette', 'Fox with baguette', { sp: 'fox', body: 'chef', hat: 'beret', held: 'baguette' }),
    char('bake-panda-pie', 'Panda with pie', { sp: 'panda', body: ['apron', '#f8a590'], held: 'pie' }),
    char('bake-duck-tray', 'Duck with cookies', { sp: 'duck', body: ['apron', '#cab4fd'], hat: 'chef', held: 'tray' }),
    char('bake-dog-donut', 'Dog eating a donut', { sp: 'dog', body: ['tee', '#86b7d7'], held: 'donut', mouth: 'open' }),
    char('bake-hedgehog-cocoa', 'Hedgehog with cocoa', { sp: 'hedgehog', body: ['sweater', '#fbd677'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    obj('bake-table', 'Café table', prop.cafeTable(), [-76, -102, 159, 122], 0.9),
    obj('bake-counter', 'Pastry counter', prop.pastryCounter(), [-106, -120, 211, 183], 0.9),
    obj('bake-oven', 'Oven', prop.oven(), [-74, -146, 147, 191], 0.9),
    obj('bake-cake', 'Party cake', prop.partyCake(), [-57, -112, 113, 131], 0.85),
    obj('bake-basket', 'Bread basket', prop.breadBasket(), [-70, -65, 139, 108], 0.9),
    obj('bake-register', 'Cash register', prop.cashRegister(), [-58, -61, 115, 97], 0.9),
    obj('bake-coffee', 'Coffee machine', prop.coffeeMachine(), [-70, -114, 127, 157], 0.8),
  ],
};
