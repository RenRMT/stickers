import { char, obj } from '../animals/base';
import { room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, planks } from '../objects/common';
import { C, E, L, P, R, sparkle, star, tube } from '../svg';
import type { SceneDef } from '../types';

export const chest = () =>
  R(14, 54, 112, 60, 6, '#c98f55') + P('M14 58 Q14 18 70 18 Q126 18 126 58 Z', '#b5743f') +
  L('M14 70 H126 M14 96 H126', '#8b5a3c', 2) + R(30, 18, 12, 96, 2, '#ffd45c', { sw: 2 }) + R(98, 18, 12, 96, 2, '#ffd45c', { sw: 2 }) +
  R(60, 50, 20, 22, 4, '#ffd45c') + C(70, 59, 3, '#3b2f2f', { s: false }) + L('M70 61 V66', '#3b2f2f', 2) +
  C(50, 20, 7, '#ffd45c', { sw: 1.6 }) + C(66, 14, 7, '#ffd45c', { sw: 1.6 }) + C(84, 18, 7, '#ffd45c', { sw: 1.6 }) + sparkle(110, 8, 8, '#ffe066') + sparkle(28, 12, 5, '#ffffff');

const wheel = () =>
  Array.from({ length: 8 }, (_, i) => tube(`M70 70 L${70 + Math.cos((i * Math.PI) / 4) * 62} ${70 + Math.sin((i * Math.PI) / 4) * 62}`, '#c98f55', 7)).join('') +
  C(70, 70, 46, 'none', { sw: 15 }) + C(70, 70, 46, 'none', { s: '#b5743f', sw: 10 }) + C(70, 70, 14, '#8b5a3c') + C(70, 70, 5, '#ffd45c', { sw: 1.6 });

const barrel = () =>
  P('M20 20 Q10 70 20 120 L90 120 Q100 70 90 20 Z', '#c98f55') + L('M16 44 H94 M14 96 H96', '#5b6b7a', 6) + L('M40 22 Q36 70 40 118 M70 22 Q74 70 70 118', '#a5713f', 1.6) +
  E(55, 20, 35, 8, '#d9a066');

const pirateCannon = () =>
  R(30, 70, 100, 30, 4, '#8b5a3c') + C(48, 104, 15, '#5c3d2e') + C(48, 104, 5, '#c98f55') + C(112, 104, 15, '#5c3d2e') + C(112, 104, 5, '#c98f55') +
  R(20, 40, 130, 34, 17, '#4a4552', { t: 'rotate(-12 85 57)' }) + R(142, 36, 16, 42, 6, '#3a3540', { t: 'rotate(-12 85 57)' }) + C(26, 60, 8, '#3a3540');

const parrot = () =>
  L('M10 120 H110', '#8b5a3c', 6) +
  P('M48 112 Q40 132 36 148 L46 146 Q50 132 56 114 Z', '#5b8fd6') + P('M58 112 Q60 136 58 150 L66 148 Q68 132 64 112 Z', '#ffd45c') +
  E(58, 88, 24, 30, '#ff6b6b') + E(48, 94, 12, 22, '#5cc9a7', { t: 'rotate(15 48 94)' }) + C(62, 52, 20, '#ff6b6b') +
  P('M76 48 Q92 50 86 66 Q80 60 74 60 Z', '#fff3d6') + C(64, 48, 3.4, '#3b2f2f', { s: false }) + C(65, 47, 1.1, '#fff', { s: false }) +
  E(70, 58, 4, 2.5, '#ff9fc0', { s: false }) + L('M44 116 l-4 6 M50 116 l0 6 M64 116 l0 6 M70 116 l4 6', '#f2b05e', 3) + P('M54 34 Q58 22 64 30 Q66 20 72 32', '#ffd45c', { sw: 2 });

const anchor = () =>
  C(60, 18, 10, 'none', { sw: 9 }) + C(60, 18, 10, 'none', { s: '#9aa6b2', sw: 5 }) +
  tube('M60 28 V128', '#9aa6b2', 8) + tube('M36 46 H84', '#9aa6b2', 7) + tube('M18 100 Q30 134 60 134 Q90 134 102 100', '#9aa6b2', 8) +
  P('M10 104 L20 88 L28 106 Z M110 104 L100 88 L92 106 Z', '#9aa6b2');

function pirateBg() {
  const sea =
    fill('#bfe6ff', LEFT) + C(78, 20, 9, '#fff1b8', { s: false }) + E(-26, 20, 9, 3.5, '#ffffff', { s: false }) + E(-20, 17, 5, 3.5, '#ffffff', { s: false }) +
    E(24, 16, 10, 4, '#ffffff', { s: false }) + E(30, 13, 6, 4, '#ffffff', { s: false }) + E(60, 24, 8, 3, '#ffffff', { s: false }) +
    R(-50, 40, 150, 60, 0, '#4f9fd6', { s: false }) + L('M-40 52 q3 -2 6 0 M-18 46 q3 -2 6 0 M6 48 q3 -2 6 0 M30 54 q3 -2 6 0 M60 46 q3 -2 6 0 M80 58 q3 -2 6 0 M16 62 q3 -2 6 0', '#ffffff', 1.5) +
    P('M40 40 L44 26 L48 40 Z', '#ffffff', { sw: 1 }) + L('M44 40 V24', '#3b2f2f', 1) +
    R(-50, 64, 150, 36, 0, '#b5743f', { s: false }) + L('M-50 64 H100', '#8b5a3c', 3) + L('M-50 70 H100', '#8b5a3c', 2) +
    Array.from({ length: 19 }, (_, i) => R(i * 8 - 46, 70, 4, 22, 2, '#d9a066', { sw: 1.2 })).join('') + R(-50, 92, 150, 8, 0, '#8b5a3c', { s: false });
  const cabin = planks('#b5743f', 10, 'y', 9, RIGHT) +
    C(116, 34, 11, '#ffd45c', { sw: 2 }) + C(116, 34, 8, '#4f9fd6', { sw: 1.4 }) + L('M112 30 q2 -3 6 -3', '#ffffff', 2) +
    L('M136 20 V30', '#3b2f2f', 1.2) + R(132, 30, 8, 10, 2, '#ffe9a3', { sw: 1.4 }) + R(131, 29, 10, 2, 1, '#5b6b7a', { sw: 1 }) +
    C(24, 34, 11, '#ffd45c', { sw: 2 }) + C(24, 34, 8, '#4f9fd6', { sw: 1.4 }) + L('M20 30 q2 -3 6 -3', '#ffffff', 2) +
    picture(46, 22, 30, 22, P('M50 38 Q56 28 62 34 Q68 40 72 28', 'none', { s: '#ff6b6b', sw: 1.5 }) + P('M68 26 l4 4 M72 26 l-4 4', 'none', { s: '#ff6b6b', sw: 1.6 }) + C(52, 28, 3, '#7cc96a', { s: false }), '#8b5a3c') +
    L('M86 20 V30', '#3b2f2f', 1.2) + R(82, 30, 8, 10, 2, '#ffe9a3', { sw: 1.4 }) + R(81, 29, 10, 2, 1, '#5b6b7a', { sw: 1 }) +
    P('M10 60 h22 v-6 h-22 Z', '#8b5a3c', { sw: 1.4 }) + star(60, 58, 4, '#ffd45c', { sw: 1 });
  const mast = R(-8, -380, 16, 380, 4, '#b5743f') + L('M-46 -340 H46', '#8b5a3c', 6) +
    P('M-44 -336 Q-56 -250 -40 -180 L40 -180 Q56 -250 44 -336 Z', '#fff8ee') + P('M-10 -284 Q0 -296 10 -284 Q14 -268 0 -262 Q-14 -268 -10 -284 Z', '#3b2f2f', { s: false }) +
    L('M-6 -256 L6 -250 M6 -256 L-6 -250', '#3b2f2f', 2.4) + P('M0 -380 L36 -368 L0 -356 Z', '#ff6b6b');
  const front = sprites([
    { x: 40, y: 40, svg: mast },
    { x: 12, y: 74, svg: `<g transform="translate(-30 -64) scale(0.55)">${barrel()}</g>` },
    { x: 20, y: 84, svg: `<g transform="translate(-30 -64) scale(0.55)">${barrel()}</g>` },
    { x: 70, y: 10, svg: E(0, -8, 30, 12, '#e9c28f') + E(0, -10, 19, 7, 'none', { sw: 2 }) + E(0, -11, 8, 3, '#c98f55', { sw: 2 }) },
  ]);
  return room({
    mat: '#4f7fbf', left: '#bfe6ff', right: '#b5743f', floor: '#d9a066',
    leftDecor: sea, rightDecor: cabin, floorDecor: planks('#d9a066', 8, 'x', 5) + C(30, 30, 4, '#8b5a3c', { s: false, op: 0.4 }), front,
  });
}

export const pirate: SceneDef = {
  id: 'pirate',
  name: 'Pirate Ship',
  mat: '#4f7fbf',
  background: pirateBg,
  stickers: [
    char('pir-bear-captain', 'Bear captain', { sp: 'bear', body: ['coat', '#3d5a99'], hat: 'tricorn', held: 'telescope' }),
    char('pir-tiger-sword', 'Tiger swashbuckler', { sp: 'tiger', body: ['stripes', '#d94f5c'], hat: 'bandana', held: 'sword', mouth: 'open' }),
    char('pir-raccoon-map', 'Raccoon navigator', { sp: 'raccoon', body: ['stripes', '#4f7fbf'], face: 'eyepatch', held: 'map' }),
    char('pir-cat-coins', 'Cat with treasure', { sp: 'cat', body: ['vest', '#d94f5c'], hat: 'bandana', held: 'coins', eyes: 'happy' }),
    char('pir-penguin-wave', 'Penguin first mate', { sp: 'penguin', body: ['uniform', '#2f3b55'], hat: 'captain', pose: 'point' }),
    char('pir-mouse-flag', 'Mouse lookout', { sp: 'mouse', body: ['stripes', '#d94f5c'], held: 'flag' }),
    char('pir-fox-compass', 'Fox with compass', { sp: 'fox', body: ['vest', '#5c3d2e'], hat: 'tricorn', held: 'compass' }),
    char('pir-bunny-rod', 'Bunny fishing', { sp: 'bunny', body: ['stripes', '#5cc9a7'], hat: 'straw', held: 'rod' }),
    char('pir-dog-bino', 'Dog on watch', { sp: 'dog', body: ['stripes', '#4f7fbf'], hat: 'bandana', held: 'binoculars' }),
    char('pir-otter-fish', 'Otter cook', { sp: 'otter', body: ['apron', '#fff8ee'], hat: 'bandana', held: 'fish', eyes: 'happy' }),
    obj('pir-chest', 'Treasure chest', chest(), [10, 0, 128, 118], 0.65),
    obj('pir-wheel', "Ship's wheel", wheel(), [0, 0, 140, 140], 0.6),
    obj('pir-barrel', 'Barrel', barrel(), [8, 10, 94, 114], 0.55),
    obj('pir-cannon', 'Cannon', pirateCannon(), [10, 20, 156, 102], 0.6),
    obj('pir-parrot', 'Parrot', parrot(), [6, 18, 106, 134], 0.55),
    obj('pir-anchor', 'Anchor', anchor(), [4, 2, 112, 142], 0.55),
  ],
};
