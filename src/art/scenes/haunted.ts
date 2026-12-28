import { char, obj } from '../animals/base';
import { CX, TOPY, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, planks, windowFrame, type Box } from '../objects/common';
import { C, E, L, P, R, sparkle, star } from '../svg';
import type { SceneDef } from '../types';

const jackOLantern = (glow = true) =>
  E(60, 66, 48, 38, '#f79a3e') + P('M36 34 Q28 66 36 100 M60 28 V104 M84 34 Q92 66 84 100', 'none', { s: '#c8661c', sw: 2 }) + E(60, 66, 48, 38, 'none') +
  R(54, 18, 12, 14, 3, '#5aa84a') + P('M66 24 Q80 14 86 22', 'none', { s: '#5aa84a', sw: 3 }) +
  P('M36 56 L46 44 L56 56 Z M64 56 L74 44 L84 56 Z', glow ? '#ffe066' : '#3b2f2f', { sw: 2 }) +
  P('M34 74 Q60 96 86 74 L80 80 L74 76 L68 84 L60 78 L52 84 L46 76 L40 80 Z', glow ? '#ffe066' : '#3b2f2f', { sw: 2 });

const ghost = () =>
  P('M20 120 L20 60 Q20 14 60 14 Q100 14 100 60 L100 120 Q90 108 80 120 Q70 108 60 120 Q50 108 40 120 Q30 108 20 120 Z', '#ffffff') +
  P('M20 80 Q4 76 8 62 Q16 66 22 66 M100 80 Q116 76 112 62 Q104 66 98 66', '#ffffff') +
  C(46, 56, 5, '#3b2f2f', { s: false }) + C(74, 56, 5, '#3b2f2f', { s: false }) + C(47.6, 54, 1.6, '#fff', { s: false }) + C(75.6, 54, 1.6, '#fff', { s: false }) +
  E(60, 72, 5, 6, '#3b2f2f', { s: false }) + E(38, 66, 6, 3.5, '#ff9fc0', { s: false, op: 0.7 }) + E(82, 66, 6, 3.5, '#ff9fc0', { s: false, op: 0.7 });

const cauldron = () =>
  L('M20 130 L30 110 M100 130 L90 110', '#3a3540', 5) +
  E(60, 90, 50, 36, '#3a3540') + E(60, 60, 52, 12, '#4a4552') + E(60, 60, 44, 8, '#7ff0b8', { sw: 2 }) +
  C(46, 50, 7, '#7ff0b8') + C(64, 42, 9, '#7ff0b8') + C(78, 52, 5, '#7ff0b8') + C(56, 28, 4, '#c9b3ff', { sw: 1.6 }) + C(72, 20, 3, '#c9b3ff', { sw: 1.6 }) +
  L('M30 86 Q60 100 90 86', '#4a4552', 2) + sparkle(96, 30, 6, '#ffe066');

const candelabra = () =>
  E(60, 150, 26, 7, '#ffd45c') + R(55, 70, 10, 80, 3, '#ffd45c') + P('M20 70 Q20 96 60 96 Q100 96 100 70', 'none', { sw: 8 }) + P('M20 70 Q20 96 60 96 Q100 96 100 70', 'none', { s: '#ffd45c', sw: 4.5 }) +
  [20, 60, 100].map((x) => R(x - 6, 36, 12, 34, 3, '#fff8ee') + P(`M${x} 18 Q${x + 7} 28 ${x} 34 Q${x - 7} 28 ${x} 18 Z`, '#ffb347', { sw: 1.6 }) + E(x, 70, 10, 3, '#ffd45c')).join('');

const bat = () =>
  P('M50 40 Q30 18 4 24 Q14 30 12 40 Q22 36 28 46 Q36 40 50 50 Z M70 40 Q90 18 116 24 Q106 30 108 40 Q98 36 92 46 Q84 40 70 50 Z', '#4a4552') +
  C(60, 44, 16, '#4a4552') + P('M48 32 L50 20 L56 30 Z M72 32 L70 20 L64 30 Z', '#4a4552') +
  C(54, 42, 2.8, '#ffffff', { s: false }) + C(66, 42, 2.8, '#ffffff', { s: false }) + P('M56 50 l2 4 l2 -4 Z M60 50 l2 4 l2 -4 Z', '#ffffff', { s: false }) + E(50, 48, 3, 2, '#ff9fc0', { s: false, op: 0.8 }) + E(70, 48, 3, 2, '#ff9fc0', { s: false, op: 0.8 });

const spiderWeb = () =>
  [0, 22.5, 45, 67.5, 90].map((a) => L(`M0 0 L${Math.cos((a * Math.PI) / 180) * 100} ${Math.sin((a * Math.PI) / 180) * 100}`, '#ffffff', 1.4)).join('') +
  [30, 55, 80].map((r) => L([0, 22.5, 45, 67.5, 90].map((a, i) => `${i ? 'L' : 'M'}${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r}`).join(' '), '#ffffff', 1.2)).join('') +
  L('M60 60 V90', '#ffffff', 1) + C(60, 96, 7, '#3a3540', { sw: 1.4 }) + C(57.6, 95, 1.4, '#ffffff', { s: false }) + C(62.4, 95, 1.4, '#ffffff', { s: false });

function hauntedBg() {
  const paper = (bg: string, c: string, [x0, , x1]: Box) =>
    fill(bg, [x0, 0, x1, 100]) + Array.from({ length: Math.round((x1 - x0) / 10) }, (_, i) => R(x0 + i * 10 + 4, 0, 2, 82, 0, c, { s: false })).join('') +
    R(x0, 80, x1 - x0, 20, 0, '#3e2c52', { s: false }) + L(`M${x0} 80 H${x1}`, '#2b1f3a', 2.5);
  const left = paper('#4a3566', '#55407a', LEFT) +
    picture(-40, 22, 22, 28, E(-29, 34, 6, 7, '#c9e6b9', { s: false }) + P('M-38 50 Q-29 40 -20 50 Z', '#5aa84a', { s: false }) + C(-31, 33, 0.9, '#3b2f2f', { s: false }) + C(-27, 33, 0.9, '#3b2f2f', { s: false }), '#c9a46a') +
    R(-12, 40, 8, 40, 2, '#5c4a4a', { sw: 1.6 }) + R(-10, 30, 4, 10, 1, '#fff8ee', { sw: 1 }) + E(-8, 28, 1.4, 2.4, '#ffb347', { s: false }) +
    windowFrame(14, 16, 32, 44, '#3e2c52', '#26304f') + C(34, 28, 6, '#fff1b8', { s: false }) + C(32, 26, 5, '#26304f', { s: false, op: 0 }) +
    P('M18 44 l4 -3 l4 3 l-4 -1 Z M38 50 l3 -2 l3 2 l-3 -1 Z', '#1f1a2e', { s: false }) + sparkle(20, 22, 1.6, '#ffffff') +
    picture(60, 18, 26, 32, E(73, 32, 7, 8, '#b9aadb', { s: false }) + P('M64 50 Q73 38 82 50 Z', '#7a5aa6', { s: false }) + C(70, 31, 1, '#3b2f2f', { s: false }) + C(76, 31, 1, '#3b2f2f', { s: false }), '#c9a46a');
  const right = paper('#3e2c52', '#4a3566', RIGHT) +
    windowFrame(104, 16, 30, 44, '#3e2c52', '#26304f') + sparkle(112, 24, 1.6, '#ffffff') + sparkle(126, 40, 1.2, '#ffffff') + P('M114 34 l4 -3 l4 3 l-4 -1 Z', '#1f1a2e', { s: false }) +
    R(30, 46, 46, 34, 2, '#5c4a4a', { sw: 2 }) + R(26, 42, 54, 6, 2, '#7a6262', { sw: 1.6 }) + R(38, 56, 30, 24, 10, '#1f1a2e', { sw: 1.6 }) +
    P('M44 80 Q46 64 52 70 Q54 58 58 70 Q62 62 64 80 Z', '#ffb347', { s: false }) + P('M48 80 Q50 70 54 74 Q56 66 60 80 Z', '#ffe066', { s: false }) +
    R(36, 34, 6, 8, 1, '#fff8ee', { sw: 1 }) + E(39, 32, 1.2, 2, '#ffb347', { s: false }) + R(64, 36, 6, 6, 1, '#fff8ee', { sw: 1 }) + E(67, 34, 1.2, 2, '#ffb347', { s: false }) +
    picture(10, 14, 14, 18, star(17, 23, 4, '#ffe066', { s: false }), '#c9a46a') + picture(82, 14, 12, 16, C(88, 22, 3, '#7ff0b8', { s: false }), '#c9a46a');
  const front = sprites([
    { x: 14, y: 16, svg: `<g transform="translate(-30 -52) scale(0.5)">${jackOLantern()}</g>` },
    { x: 24, y: 10, svg: `<g transform="translate(-22 -40) scale(0.36)">${jackOLantern()}</g>` },
    { x: 66, y: 8, svg: `<g transform="translate(-30 -78) scale(0.5)">${candelabra()}</g>` },
  ]);
  return room({
    mat: '#5b3f7a', left: '#4a3566', right: '#3e2c52', floor: '#6b4f45',
    leftDecor: left, rightDecor: right,
    floorDecor: planks('#6b4f45', 8, 'y', 13) + E(46, 50, 26, 22, '#7a3e5c', { s: false }) + E(46, 50, 22, 18, 'none', { s: '#ffd45c', sw: 1.5 }),
    back: `<g transform="translate(${CX} ${TOPY}) scale(0.8)">${spiderWeb()}</g>`,
    front,
  });
}

export const haunted: SceneDef = {
  id: 'haunted',
  name: 'Haunted House',
  mat: '#5b3f7a',
  background: hauntedBg,
  stickers: [
    char('hh-cat-witch', 'Witch cat', { sp: 'blackcat', body: 'robe', hat: 'witch', held: 'broom' }),
    char('hh-bear-vampire', 'Vampire bear', { sp: 'brownbear', body: 'cape', pose: 'raise', legs: 'walk', mouth: 'open' }),
    char('hh-bunny-pumpkin', 'Pumpkin bunny', { sp: 'bunny', body: 'pumpkin', held: 'candy', eyes: 'happy' }),
    char('hh-fox-wizard', 'Fox wizard', { sp: 'fox', body: ['robe', '#3d5a99'], hat: 'witch', held: 'wand' }),
    char('hh-raccoon-torch', 'Raccoon explorer', { sp: 'raccoon', body: ['hoodie', '#5cc9a7'], held: 'flashlight', mouth: 'o' }),
    char('hh-panda-mummy', 'Mummy panda', { sp: 'panda', body: 'mummy', face: 'bandage', pose: 'raise', legs: 'walk', mouth: 'o' }),
    char('hh-mouse-lantern', 'Mouse with lantern', { sp: 'mouse', body: 'cape', held: 'lantern' }),
    char('hh-frog-potion', 'Frog with potion', { sp: 'frog', body: ['robe', '#5aa84a'], hat: 'witch', held: 'potion', eyes: 'happy' }),
    char('hh-dog-skull', 'Skeleton costume dog', { sp: 'dog', body: 'mummy', held: 'skull', mouth: 'open' }),
    char('hh-sheep-candy', 'Sheep trick-or-treater', { sp: 'sheep', body: 'pumpkin', hat: 'ears', held: 'candy' }),
    obj('hh-ghost', 'Friendly ghost', ghost(), [2, 10, 116, 114], 0.6),
    obj('hh-pumpkin', "Jack-o'-lantern", jackOLantern(), [8, 12, 104, 96], 0.45),
    obj('hh-cauldron', 'Cauldron', cauldron(), [6, 10, 108, 124], 0.6),
    obj('hh-candles', 'Candelabra', candelabra(), [10, 14, 100, 146], 0.5),
    obj('hh-bat', 'Bat', bat(), [0, 14, 120, 46], 0.45),
    obj('hh-web', 'Spider web', spiderWeb(), [-4, -4, 108, 108], 0.6),
  ],
};
