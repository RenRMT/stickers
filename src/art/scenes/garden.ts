import { char, obj } from '../animals/base';
import { faceY, fp, isoBox, onFloorAt, room, sprites } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, leaf, pottedPlant, scatter, type Box } from '../objects/common';
import { C, E, L, P, R, rng, star } from '../svg';
import { blkC, cyl, ip, line, onL, onT, poly, ringY, stand, wheelY } from '../objects/isoprop';
import type { SceneDef } from '../types';

const bloom = (x: number, y: number, r: number, c: string) =>
  [0, 72, 144, 216, 288].map((a) => C(x + Math.cos((a * Math.PI) / 180) * r, y + Math.sin((a * Math.PI) / 180) * r, r * 0.85, c, { sw: 1.4 })).join('') + C(x, y, r * 0.7, '#ffe066', { sw: 1.2 });

const wheelbarrow = () => {
  const rim = (x: number, y: number) => ip(x, y, 40), bot = (x: number, y: number) => ip(x, y, 18);
  return line([ip(-16, -7, 40), ip(-31, -7, 36)], '#a5713f', 4) + line([ip(-12, -5, 18), ip(-13, -5, 0)], '#5b6b7a', 3) +
    poly([rim(-16, -9), rim(10, -9), rim(10, 9), rim(-16, 9)], '#5c3d2e') + onT(34, -13, -6, 7, 6, '#7a5240', { sw: 1.6 }) +
    poly([rim(-16, 9), rim(10, 9), bot(7, 5.5), bot(-11, 5.5)], '#5cc9a7') + poly([rim(10, -9), rim(10, 9), bot(7, 5.5), bot(7, -5.5)], '#4fb595') +
    line([ip(-12, 5, 18), ip(-13, 5, 0)], '#5b6b7a', 3) + line([ip(-16, 7, 40), ip(-31, 7, 36)], '#a5713f', 4) +
    line([ip(-8, 6, 20), ip(16, 0, 25)], '#5b6b7a', 3) + wheelY(1, 16, 5.5, '#3a3540') +
    stand(-6, -2, 34, bloom(0, -6, 5, '#ff8fb8') + leaf(-4, -2, -150, 12, '#7cc96a'));
};

const sunflowerBig = () =>
  L('M60 200 Q56 140 60 70', '#5aa84a', 6) + leaf(58, 150, -160, 40, '#7cc96a') + leaf(60, 120, -20, 40, '#7cc96a') +
  Array.from({ length: 12 }, (_, i) => E(60, 30, 7, 18, '#ffd45c', { sw: 1.8, t: `rotate(${i * 30} 60 52)` })).join('') +
  C(60, 52, 18, '#8b5a3c') + C(54, 50, 2.6, '#3b2f2f', { s: false }) + C(66, 50, 2.6, '#3b2f2f', { s: false }) + L('M55 58 Q60 62 65 58', '#3b2f2f', 1.8) +
  E(48, 57, 3.5, 2, '#ff9d9d', { s: false, op: 0.8 }) + E(72, 57, 3.5, 2, '#ff9d9d', { s: false, op: 0.8 });

const flowerBox = () =>
  blkC(0, 0, 44, 12, 22, '#c98f55', '#b5743f', '#a5713f') + onL(6, -22, 22, 10.5, 11.5, '#a5713f', { s: false }) + onT(22, -21, -5, 21, 5, '#7a5240', { sw: 1.6 }) +
  [-16, -8, 0, 8, 16].map((x, i) => stand(x, (i % 2) * 2 - 1, 22, L('M0 0 V-26', '#5aa84a', 3) + leaf(0, -12, i % 2 ? -30 : -150, 14, '#7cc96a') +
    bloom(0, -28, 6, ['#ff8fb8', '#ff6b6b', '#c9b3ff', '#ffb347', '#7fb7dd'][i]))).join('');

const bee = () =>
  E(40, 22, 14, 18, '#e6f6ff', { fo: 0.7, t: 'rotate(-20 40 22)' }) + E(64, 20, 14, 18, '#e6f6ff', { fo: 0.7, t: 'rotate(20 64 20)' }) +
  E(52, 54, 34, 26, '#ffd45c') + L('M40 32 Q34 54 40 78 M58 30 Q52 54 58 80', '#3b2f2f', 7) + E(52, 54, 34, 26, 'none') +
  P('M86 54 L96 54 L86 60 Z', '#3b2f2f', { s: false }) + C(32, 50, 3, '#3b2f2f', { s: false }) + E(26, 58, 3.5, 2, '#ff9d9d', { s: false }) + L('M22 56 Q26 60 30 57', '#3b2f2f', 1.6) +
  L('M28 32 Q22 20 26 12 M36 30 Q34 20 40 14', '#3b2f2f', 1.8) + C(26, 12, 2.4, '#3b2f2f', { s: false }) + C(40, 14, 2.4, '#3b2f2f', { s: false });

const birdhouse = () =>
  cyl(0, 0, 1.3, 0, 112, '#c98f55') + blkC(0, 0, 16, 16, 30, '#ff9fb2', '#ff8fa8', '#e87894', 110) +
  poly([ip(8, -8, 140), ip(8, 8, 140), ip(8, 0, 156)], '#ff9fb2') +
  poly([ip(-10, 10, 136), ip(10, 10, 136), ip(10, 0, 158), ip(-10, 0, 158)], '#5cc9a7') + line([ip(-10, 0, 158), ip(10, 0, 158)], '#3e9c80', 3) +
  poly(ringY(8, 0, 126, 2.8), '#3b2f2f') + line([ip(0, 8, 115), ip(0, 12, 115)], '#8b5a3c', 3) + stand(-2, 9, 0, bloom(0, -8, 5, '#ffd45c'));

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
    beds.map(([x0, y0, x1, y1]) => R(x0 - 1, y0 - 1, x1 - x0 + 3, y1 - y0 + 3, 2, '#cfae84', { s: false, op: 0.7 })).join('');
  const BH = 14;
  const raisedBeds = [...beds].sort((a, b) => a[0] + a[1] - (b[0] + b[1])).map(([x0, y0, x1, y1], bi) =>
    isoBox(x0, y0, x1 - x0, y1 - y0, BH, '#7a5240', '#c98f55', '#a5713f') +
    onFloorAt(BH, R(x0 + 1.5, y0 + 1.5, x1 - x0 - 3, y1 - y0 - 3, 1, 'none', { s: '#a5713f', sw: 1.4 }) +
      scatter(20 + bi, 14, () => { const x = x0 + 5 + r() * (x1 - x0 - 10), y = y0 + 5 + r() * (y1 - y0 - 10); return L(`M${x} ${y} q-1 -2 -2.5 -2.5 M${x} ${y} q1 -2 2.5 -2.5`, '#7cc96a', 1.8); }))).join('');
  const bench = isoBox(64, 4, 60, 14, 46, '#c98f55', '#b5743f', '#a5713f') +
    onFloorAt(46, L('M64 8.5 H124 M64 13 H124', '#a5713f', 1.2)) +
    faceY(18, 64, R(3, -38, 26, 30, 1.5, '#5c3d2e', { sw: 1.6 }) + R(31, -38, 26, 30, 1.5, '#5c3d2e', { sw: 1.6 }) +
      R(6, -16, 7, 8, 1.5, '#e9a87a', { sw: 1.2 }) + R(14, -14, 6, 6, 1.5, '#e9a87a', { sw: 1.2 }) + R(36, -20, 14, 12, 2, '#c9a46a', { sw: 1.2 }) + L('M38 -20 l3 -5 M44 -20 l1 -6', '#5aa84a', 1.6));
  const front = bench + raisedBeds;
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
    obj('gar-barrow', 'Wheelbarrow', wheelbarrow(), [-120, -200, 240, 240], 0.9),
    obj('gar-sunflower', 'Sunflower', sunflowerBig(), [14, 2, 96, 200], 0.6),
    obj('gar-box', 'Flower box', flowerBox(), [-120, -200, 240, 240], 0.85),
    obj('gar-bee', 'Bumblebee', bee() + star(96, 20, 5, '#ffe066'), [10, 0, 94, 84], 0.4),
    obj('gar-birdhouse', 'Birdhouse', birdhouse(), [-120, -200, 240, 240], 0.8),
    obj('gar-pot-blue', 'Little blue pot', pottedPlant('#7fb7dd', '#5aa84a', 60), [-30, -60, 60, 62], 1.0),
    obj('gar-pot-pink', 'Little pink pot', pottedPlant('#ff9fb2', '#7cc96a', 76), [-34, -76, 68, 78], 1.0),
    obj('gar-plant', 'Big plant', `<g transform="translate(60 120)">${pottedPlant('#e9a87a', '#7cc96a', 110)}</g>`, [0, 0, 120, 124], 0.7),
  ],
};
