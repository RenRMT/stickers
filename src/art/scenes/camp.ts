import { char, obj } from '../animals/base';
import { room, sprites } from '../iso';
import { FLOOR, LEFT, RIGHT, bush, fill, pine, rock, scatter, starfield, grass, type Box } from '../objects/common';
import { C, E, L, P, R, rng, sparkle } from '../svg';
import type { SceneDef } from '../types';

const tent = () =>
  P('M10 120 L80 20 L150 120 Z', '#ffb347') + P('M80 20 L150 120 L176 112 L110 24 Z', '#f08a3c') +
  P('M58 120 L80 60 L102 120 Z', '#7a4c30') + P('M80 60 L64 120 L56 120 Z', '#ffd28a', { sw: 1.8 }) +
  L('M80 20 L72 6 M110 24 L118 10', '#5b6b7a', 2) + R(4, 118, 176, 6, 3, '#8b5a3c', { sw: 1.6 }) + C(80, 36, 3, '#ffffff', { sw: 1.2 });

const campfire = () =>
  P('M40 92 Q24 60 44 34 Q46 52 56 48 Q50 24 64 8 Q66 34 80 40 Q92 54 80 92 Z', '#ff9f43') +
  P('M50 92 Q42 70 54 56 Q56 70 64 66 Q62 48 72 40 Q80 64 74 92 Z', '#ffd45c', { sw: 2 }) +
  R(14, 86, 96, 14, 7, '#a5713f', { t: 'rotate(10 62 93)' }) + R(14, 86, 96, 14, 7, '#8b5a3c', { t: 'rotate(-10 62 93)' }) +
  [12, 30, 92, 110].map((x, i) => E(x, 104 - (i % 2) * 2, 10, 7, '#a8a2b0')).join('') + sparkle(98, 20, 5, '#ffd45c') + sparkle(28, 30, 4, '#ffd45c');

const logSeat = () =>
  R(10, 30, 150, 36, 18, '#a5713f') + E(150, 48, 14, 18, '#e9c28f') + E(150, 48, 8, 11, 'none', { s: '#c98f55', sw: 1.6 }) + C(150, 48, 2, '#c98f55', { s: false }) +
  L('M30 40 H80 M50 54 H120', '#8b5a3c', 1.8) + P('M60 30 Q62 18 70 20 Q66 26 68 30', '#7cc96a', { sw: 1.6 });

const canoe = () =>
  P('M6 40 Q20 76 100 76 Q180 76 194 40 Q100 52 6 40 Z', '#ff6b6b') + P('M6 40 Q100 52 194 40 Q100 34 6 40 Z', '#c94f4f') +
  L('M20 52 Q100 68 180 52', '#ffffff', 3) + tube2();
function tube2() {
  return R(120, 8, 8, 70, 3, '#c98f55', { t: 'rotate(40 124 43)' }) + E(150, 72, 10, 18, '#c98f55', { t: 'rotate(40 150 72)' });
}

const mushroom = () =>
  R(36, 50, 28, 40, 10, '#fff3e2') + P('M6 56 Q6 10 50 10 Q94 10 94 56 Q50 64 6 56 Z', '#ff6b6b') +
  C(30, 32, 6, '#ffffff', { s: false }) + C(56, 22, 7, '#ffffff', { s: false }) + C(74, 40, 5, '#ffffff', { s: false }) +
  C(44, 70, 2.6, '#3b2f2f', { s: false }) + C(56, 70, 2.6, '#3b2f2f', { s: false }) + L('M47 76 Q50 79 53 76', '#3b2f2f', 1.6);

function campBg() {
  const r = rng(41);
  const sky = (seed: number, [x0, , x1]: Box) => {
    const w = x1 - x0;
    let ridge = `M${x0} 74`;
    for (let x = x0, i = 0; x < x1; x += 15, i++) ridge += ` L${x + 7} ${i % 2 ? 50 : 58} L${x + 15} ${66 + (i % 3) * 3}`;
    return fill('#3e4a7a', [x0, 0, x1, 100]) + R(x0, 40, w, 60, 0, '#7a6aa6', { s: false, op: 0.7 }) + R(x0, 60, w, 40, 0, '#f2a76b', { s: false, op: 0.6 }) +
      starfield(seed, x0, 0, w, 40, Math.round(w / 6)) +
      P(ridge + ` L${x1} 100 L${x0} 100 Z`, '#4a5a8a', { s: false }) +
      scatter(seed + 1, Math.round(w / 8), () => {
        const x = x0 + r() * w, h = 14 + r() * 14, y = 100;
        return P(`M${x} ${y - h - 10} L${x + 5} ${y - 6} L${x - 5} ${y - 6} Z`, '#2f5a4a', { s: false });
      }) + R(x0, 86, w, 14, 0, '#2f5a4a', { s: false });
  };
  const left = sky(2, LEFT);
  const right = sky(5, RIGHT) + C(74, 18, 8, '#fff1b8', { s: false }) + C(71, 16, 7.5, '#3e4a7a', { s: false, op: 0 }) + E(30, 22, 10, 3, '#ffffff', { s: false, op: 0.35 });
  const floor = fill('#8cc56f', FLOOR) + P('M150 62 Q100 50 74 66 Q52 80 44 104 Q36 128 22 150 L38 150 Q52 128 60 108 Q70 84 90 76 Q114 66 150 74 Z', '#e9c79a', { s: false }) +
    scatter(7, 50, () => { const x = r() * 150, y = r() * 150; return L(`M${x} ${y} l-1 -2 M${x + 1} ${y} l0 -2.5 M${x + 2} ${y} l1 -2`, '#5aa84a', 1.4); }) +
    [[18, 40, '#ff8fb8'], [70, 20, '#ffe066'], [30, 80, '#ffffff'], [84, 88, '#ff8fb8'], [120, 30, '#ffe066'], [20, 130, '#ffffff'], [110, 120, '#ff8fb8'], [130, 96, '#ffffff']].map(([x, y, c]) => C(x as number, y as number, 1.4, c as string, { sw: 1 })).join('');
  const front = sprites([
    { x: 8, y: 20, svg: pine(220, '#3f8a64') },
    { x: 22, y: 6, svg: pine(180, '#4f9a74') },
    { x: 6, y: 52, svg: pine(160, '#4f9a74') },
    { x: 46, y: 6, svg: pine(150, '#3f8a64') },
    { x: 70, y: 6, svg: bush(28) },
    { x: 8, y: 80, svg: bush(24, '#6fb85e') },
    { x: 30, y: 30, svg: rock(40) },
    { x: 58, y: 26, svg: grass() },
    { x: 6, y: 118, svg: pine(190, '#3f8a64') },
    { x: 8, y: 140, svg: bush(22) },
    { x: 112, y: 6, svg: pine(200, '#4f9a74') },
    { x: 136, y: 8, svg: pine(150, '#3f8a64') },
    { x: 96, y: 10, svg: rock(30, '#b9b3c0') },
  ]);
  return room({ mat: '#5f8f5a', left: '#3e4a7a', right: '#3e4a7a', floor: '#8cc56f', leftDecor: left, rightDecor: right, floorDecor: floor, front });
}

export const camp: SceneDef = {
  id: 'camp',
  name: 'Forest Campsite',
  mat: '#5f8f5a',
  background: campBg,
  stickers: [
    char('camp-bear-lantern', 'Bear with lantern', { sp: 'bear', body: 'flannel', hat: 'beanie', held: 'lantern' }),
    char('camp-fox-mallow', 'Fox toasting marshmallows', { sp: 'fox', body: 'scout', hat: 'scout', held: 'stick', eyes: 'happy' }),
    char('camp-bunny-guitar', 'Bunny guitarist', { sp: 'bunny', body: ['sweater', '#ff9fb2'], held: 'guitar', eyes: 'happy', mouth: 'open' }),
    char('camp-raccoon-rod', 'Raccoon fishing', { sp: 'raccoon', body: ['flannel', '#5b8fd6'], hat: 'straw', held: 'rod' }),
    char('camp-panda-map', 'Panda scout', { sp: 'panda', body: 'scout', hat: 'scout', held: 'map' }),
    char('camp-sheep-sleep', 'Sleepy sheep', { sp: 'sheep', body: ['hoodie', '#c9b3ff'], pose: 'sleep' }),
    char('camp-frog-bino', 'Frog birdwatcher', { sp: 'frog', body: 'scout', held: 'binoculars' }),
    char('camp-dog-cocoa', 'Dog with cocoa', { sp: 'dog', body: ['hoodie', '#ffb37a'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    char('camp-mouse-torch', 'Mouse with flashlight', { sp: 'mouse', body: ['flannel', '#7cc96a'], hat: 'beanieRed', held: 'flashlight' }),
    char('camp-hedgehog-book', 'Hedgehog storyteller', { sp: 'hedgehog', body: ['sweater', '#7fb7dd'], held: 'book', mouth: 'open' }),
    obj('camp-tent', 'Tent', tent(), [0, 0, 184, 128], 0.95),
    obj('camp-fire', 'Campfire', campfire(), [0, 4, 124, 112], 0.55),
    obj('camp-log', 'Log seat', logSeat(), [6, 14, 162, 56], 0.6),
    obj('camp-canoe', 'Canoe', canoe(), [2, 0, 196, 94], 0.75),
    obj('camp-pine', 'Pine tree', `<g transform="translate(60 180)">${pine(170, '#4f9a74')}</g>`, [0, 0, 120, 184], 0.8),
    obj('camp-mushroom', 'Mushroom friend', mushroom(), [2, 6, 96, 88], 0.4),
  ],
};
