import { char, obj } from '../animals/base';
import { fp, isoBox, room, sprites } from '../iso';
import { FLOOR, LEFT, RIGHT, bush, fill, leaf, pottedPlant, scatter, type Box } from '../objects/common';
import { C, E, L, P, R, rng, star } from '../svg';
import type { SceneDef } from '../types';

const bloom = (x: number, y: number, r: number, c: string) =>
  [0, 72, 144, 216, 288].map((a) => C(x + Math.cos((a * Math.PI) / 180) * r, y + Math.sin((a * Math.PI) / 180) * r, r * 0.85, c, { sw: 1.4 })).join('') + C(x, y, r * 0.7, '#ffe066', { sw: 1.2 });

const wheelbarrow = () =>
  L('M40 70 L20 108 M120 60 L170 40', '#8b5a3c', 6) + P('M20 40 L140 40 L120 84 L44 84 Z', '#5cc9a7') + L('M30 52 H134', '#3e9c80', 2) +
  C(36, 108, 16, '#3a3540') + C(36, 108, 6, '#c9ccd6') + L('M110 84 L104 112', '#5b6b7a', 4) +
  bloom(54, 34, 6, '#ff8fb8') + bloom(80, 30, 7, '#ffd45c') + bloom(106, 34, 6, '#c9b3ff') + leaf(70, 40, -150, 22, '#7cc96a') + leaf(94, 40, -30, 22, '#7cc96a');

const sunflowerBig = () =>
  L('M60 200 Q56 140 60 70', '#5aa84a', 6) + leaf(58, 150, -160, 40, '#7cc96a') + leaf(60, 120, -20, 40, '#7cc96a') +
  Array.from({ length: 12 }, (_, i) => E(60, 30, 7, 18, '#ffd45c', { sw: 1.8, t: `rotate(${i * 30} 60 52)` })).join('') +
  C(60, 52, 18, '#8b5a3c') + C(54, 50, 2.6, '#3b2f2f', { s: false }) + C(66, 50, 2.6, '#3b2f2f', { s: false }) + L('M55 58 Q60 62 65 58', '#3b2f2f', 1.8) +
  E(48, 57, 3.5, 2, '#ff9d9d', { s: false, op: 0.8 }) + E(72, 57, 3.5, 2, '#ff9d9d', { s: false, op: 0.8 });

const flowerBox = () =>
  R(10, 60, 160, 44, 6, '#c98f55') + L('M10 74 H170 M10 88 H170', '#a5713f', 1.6) + E(90, 60, 78, 6, '#6b4a3a') +
  [26, 56, 90, 124, 154].map((x, i) => L(`M${x} 60 V${36 - (i % 2) * 8}`, '#5aa84a', 3) + leaf(x, 50, i % 2 ? -30 : -150, 16, '#7cc96a') + bloom(x, 30 - (i % 2) * 8, 6, ['#ff8fb8', '#ff6b6b', '#c9b3ff', '#ffb347', '#7fb7dd'][i])).join('');

const bee = () =>
  E(40, 22, 14, 18, '#e6f6ff', { fo: 0.7, t: 'rotate(-20 40 22)' }) + E(64, 20, 14, 18, '#e6f6ff', { fo: 0.7, t: 'rotate(20 64 20)' }) +
  E(52, 54, 34, 26, '#ffd45c') + L('M40 32 Q34 54 40 78 M58 30 Q52 54 58 80', '#3b2f2f', 7) + E(52, 54, 34, 26, 'none') +
  P('M86 54 L96 54 L86 60 Z', '#3b2f2f', { s: false }) + C(32, 50, 3, '#3b2f2f', { s: false }) + E(26, 58, 3.5, 2, '#ff9d9d', { s: false }) + L('M22 56 Q26 60 30 57', '#3b2f2f', 1.6) +
  L('M28 32 Q22 20 26 12 M36 30 Q34 20 40 14', '#3b2f2f', 1.8) + C(26, 12, 2.4, '#3b2f2f', { s: false }) + C(40, 14, 2.4, '#3b2f2f', { s: false });

const birdhouse = () =>
  R(54, 90, 12, 90, 3, '#c98f55') + R(24, 40, 72, 60, 6, '#7fb7dd') + P('M14 46 L60 6 L106 46 Z', '#ff6b6b') + C(60, 66, 12, '#3a3540') + R(56, 80, 8, 14, 2, '#c98f55') +
  C(60, 6, 4, '#ffd45c', { sw: 1.4 }) + bloom(34, 98, 5, '#ff8fb8');

function gardenBg() {
  const r = rng(61);
  const glass = (seed: number, [x0, , x1]: Box) =>
    fill('#d8f3ea', [x0, 0, x1, 100]) +
    scatter(seed, Math.round((x1 - x0) / 7), () => { const x = x0 + r() * (x1 - x0); return C(x, 60 + r() * 18, 8 + r() * 6, ['#9ccf8a', '#7cc96a', '#b5dea0'][Math.floor(r() * 3)], { s: false }); }) +
    R(x0, 74, x1 - x0, 26, 0, '#c9a46a', { s: false }) + L(`M${x0} 76 H${x1}`, '#a5713f', 2) +
    Array.from({ length: Math.floor((x1 - x0) / 20) + 1 }, (_, i) => L(`M${x0 + i * 20} 0 V74`, '#ffffff', 3.5)).join('') + L(`M${x0} 26 H${x1} M${x0} 50 H${x1}`, '#ffffff', 3) +
    [10, 50, 90].map((x) => x0 < 0 ? x - 50 : x).concat(x1 > 100 ? [130] : []).map((x) => L(`M${x} 0 V10`, '#3b2f2f', 1) + P(`M${x - 5} 10 L${x + 5} 10 L${x + 3} 16 L${x - 3} 16 Z`, '#e9a87a', { sw: 1.2 }) +
      L(`M${x - 3} 16 q-2 8 0 14 M${x} 16 q0 10 1 18 M${x + 3} 16 q2 8 0 12`, '#5aa84a', 1.8)).join('');
  const beds: Box[] = [[4, 52, 44, 92], [54, 52, 94, 92], [104, 52, 144, 92], [54, 104, 94, 144]];
  const floor = fill('#e2c7a2', FLOOR) +
    Array.from({ length: 15 }, (_, i) => L(`M0 ${i * 10 + 5} H150`, '#cfae84', 1.1)).join('') +
    beds.map(([x0, y0, x1, y1]) => R(x0, y0, x1 - x0, y1 - y0, 3, '#7a5240', { s: false })).join('') +
    scatter(9, 48, () => { const [bx, by] = beds[Math.floor(r() * beds.length)]; const x = bx + 2 + r() * 36, y = by + 4 + r() * 32; return L(`M${x} ${y} q-1 -2 -2.5 -2.5 M${x} ${y} q1 -2 2.5 -2.5`, '#7cc96a', 1.6); });
  const planter = isoBox(6, 6, 22, 54, 28, '#7a5240', '#c98f55', '#a5713f');
  const flowers = scatter(12, 10, () => {
    const [x, y] = fp(10 + r() * 14, 10 + r() * 46, 28);
    return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${L('M0 0 V-16', '#5aa84a', 2)}${bloom(0, -18, 4, ['#ff8fb8', '#ffd45c', '#c9b3ff', '#ff6b6b'][Math.floor(r() * 4)])}</g>`;
  });
  const front = planter + flowers + sprites([
    { x: 70, y: 8, svg: pottedPlant('#e9a87a', '#7cc96a', 90) },
    { x: 88, y: 8, svg: bush(24, '#9ccf8a') },
    { x: 8, y: 82, svg: pottedPlant('#7fb7dd', '#5aa84a', 60) },
    { x: 8, y: 128, svg: pottedPlant('#ff9fb2', '#7cc96a', 80) },
    { x: 124, y: 8, svg: pottedPlant('#c9b3ff', '#5aa84a', 70) },
  ]);
  return room({ mat: '#9ccf8a', left: '#d8f3ea', right: '#d8f3ea', floor: '#e2c7a2', leftDecor: glass(1, LEFT), rightDecor: glass(2, RIGHT), floorDecor: floor, front });
}

export const garden: SceneDef = {
  id: 'garden',
  name: 'Greenhouse Garden',
  mat: '#9ccf8a',
  background: gardenBg,
  stickers: [
    char('gar-bear-water', 'Bear gardener', { sp: 'bear', body: 'overalls', hat: 'straw', held: 'watering' }),
    char('gar-bunny-carrot', 'Bunny with carrot', { sp: 'bunny', body: ['overalls', '#ff9fb2'], held: 'carrot', eyes: 'happy' }),
    char('gar-frog-flower', 'Frog with flower', { sp: 'frog', body: ['tee', '#ffd45c'], held: 'flower', mouth: 'open' }),
    char('gar-mouse-seeds', 'Mouse planting seeds', { sp: 'mouse', body: ['apron', '#9ccf8a'], hat: 'straw', held: 'seeds' }),
    char('gar-panda-trowel', 'Panda digging', { sp: 'panda', body: ['overalls', '#7cc96a'], held: 'trowel' }),
    char('gar-sheep-basket', 'Sheep with harvest', { sp: 'sheep', body: ['apron', '#ffb347'], hat: 'flower', held: 'basket' }),
    char('gar-cat-net', 'Cat butterfly catcher', { sp: 'cat', body: ['tee', '#c9b3ff'], hat: 'straw', held: 'net' }),
    char('gar-hedgehog-sun', 'Hedgehog with sunflower', { sp: 'hedgehog', body: ['overalls', '#7fb7dd'], held: 'sunflower' }),
    char('gar-pig-mud', 'Pig in boots', { sp: 'pig', body: ['overalls', '#ffd45c'], held: 'carrot', pose: 'sit', eyes: 'happy' }),
    char('gar-duck-water', 'Duck watering', { sp: 'duck', body: ['tee', '#7fd3e6'], hat: 'flower', held: 'watering' }),
    obj('gar-barrow', 'Wheelbarrow', wheelbarrow(), [2, 14, 176, 112], 0.7),
    obj('gar-sunflower', 'Sunflower', sunflowerBig(), [14, 2, 96, 200], 0.6),
    obj('gar-box', 'Flower box', flowerBox(), [6, 12, 168, 96], 0.6),
    obj('gar-bee', 'Bumblebee', bee() + star(96, 20, 5, '#ffe066'), [10, 0, 94, 84], 0.4),
    obj('gar-birdhouse', 'Birdhouse', birdhouse(), [8, 0, 104, 184], 0.55),
    obj('gar-plant', 'Big plant', `<g transform="translate(60 120)">${pottedPlant('#e9a87a', '#7cc96a', 110)}</g>`, [0, 0, 120, 124], 0.7),
  ],
};
