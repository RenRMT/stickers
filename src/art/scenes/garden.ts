import { char, obj } from '../animals/base';
import { faceY, fp, isoBox, onFloorAt, room, sprites } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, scatter, type Box } from '../objects/common';
import { C, L, P, R, rng } from '../svg';
import * as prop from '../objects/props/garden';
import type { SceneDef } from '../types';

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
  return room({ left: '#d8f3ea', right: '#d8f3ea', floor: '#e2c7a2', leftDecor: glass(1, LEFT), rightDecor: glass(2, RIGHT), floorDecor: floor, front });
}

export const garden: SceneDef = {
  id: 'garden',
  name: 'Greenhouse Garden',
  mat: '#9ccf8a',
  background: gardenBg,
  stickers: [
    char('gar-bear-water', 'Bear gardener', { sp: 'bear', body: 'overalls', hat: 'straw', held: 'watering' }),
    char('gar-bunny-carrot', 'Bunny with carrot', { sp: 'bunny', body: ['overalls', '#fba4b2'], held: 'carrot', eyes: 'happy' }),
    char('gar-frog-flower', 'Frog with flower', { sp: 'frog', body: ['tee', '#fbd677'], held: 'flower', mouth: 'open' }),
    char('gar-mouse-seeds', 'Mouse planting seeds', { sp: 'mouse', body: ['apron', '#9ccf8a'], hat: 'straw', held: 'seeds' }),
    char('gar-panda-trowel', 'Panda digging', { sp: 'panda', body: ['overalls', '#84c670'], held: 'trowel' }),
    char('gar-sheep-basket', 'Sheep with harvest', { sp: 'sheep', body: ['apron', '#f5b864'], hat: 'flower', held: 'basket' }),
    char('gar-cat-net', 'Cat butterfly catcher', { sp: 'cat', body: ['tee', '#cab4fd'], hat: 'straw', held: 'net' }),
    char('gar-hedgehog-sun', 'Hedgehog with sunflower', { sp: 'hedgehog', body: ['overalls', '#86b7d7'], held: 'sunflower' }),
    char('gar-pig-mud', 'Pig in boots', { sp: 'pig', body: ['overalls', '#fbd677'], held: 'carrot', pose: 'sit', eyes: 'happy' }),
    char('gar-duck-water', 'Duck watering', { sp: 'duck', body: ['tee', '#8bd1df'], hat: 'flower', held: 'watering' }),
    obj('gar-barrow', 'Wheelbarrow', prop.wheelbarrow(), [-157, -129, 246, 178], 0.9),
    obj('gar-sunflower', 'Sunflower', prop.sunflower(), [9, 1, 102, 201], 0.6),
    obj('gar-box', 'Flower box', prop.flowerBox(), [-117, -111, 235, 181], 0.85),
    obj('gar-bee', 'Bumblebee', prop.bumblebee(), [8, -6, 96, 96], 0.4),
    obj('gar-birdhouse', 'Birdhouse', prop.birdhouse(), [-84, -187, 154, 204], 0.8),
    obj('gar-pot-blue', 'Little blue pot', prop.littleBluePot(), [-34, -64, 67, 70], 1.0),
    obj('gar-pot-pink', 'Little pink pot', prop.littlePinkPot(), [-41, -79, 82, 85], 1.0),
    obj('gar-plant', 'Big plant', prop.bigPlant(), [4, 8, 113, 118], 0.7),
  ],
};
