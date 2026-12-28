import { char, obj } from '../animals/base';
import { isoBox, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, pottedPlant, tiles, windowFrame } from '../objects/common';
import { C, E, L, P, R, sparkle, star, tube } from '../svg';
import type { SceneDef } from '../types';

const BONE = '#fff8e6';

const skeleton = () =>
  R(40, 150, 160, 14, 4, '#8b5a3c') + R(110, 120, 8, 30, 2, '#9aa6b2') +
  tube('M70 116 Q30 126 8 100', BONE, 9) + [20, 34, 48].map((x) => L(`M${x} ${110 - (x - 8) * 0.25} l-2 -6`, '#3b2f2f', 1.5)).join('') +
  tube('M84 116 L80 150 M120 116 L126 150', BONE, 8) + E(76, 152, 10, 4, BONE) + E(130, 152, 10, 4, BONE) +
  tube('M70 110 Q110 92 140 100', BONE, 8) +
  [80, 92, 104, 116, 128].map((x) => tube(`M${x} ${106 - (x - 80) * 0.1} Q${x + 4} 124 ${x} 132`, BONE, 4)).join('') +
  tube('M140 100 Q156 76 160 54', BONE, 8) + tube('M150 90 l12 8 M146 82 l12 4', BONE, 4) +
  P('M146 48 Q150 26 176 26 Q200 28 202 44 L200 56 Q186 62 170 58 L166 66 Q152 64 146 48 Z', BONE) +
  C(176, 38, 5, '#3b2f2f', { s: false }) + L('M170 52 L198 50 M176 50 v4 M184 50 v4 M192 50 v4', '#3b2f2f', 1.6) +
  E(186, 40, 3, 2, '#ff9d9d', { s: false, op: 0.6 });

const displayCase = () =>
  R(20, 90, 100, 50, 4, '#c98f55') + R(26, 96, 88, 38, 3, '#b5743f', { sw: 1.4 }) +
  R(24, 20, 92, 70, 4, '#e6f6ff', { fo: 0.55 }) + R(18, 14, 104, 8, 3, '#c98f55') +
  E(70, 84, 22, 5, '#d9534f') + E(70, 64, 16, 21, '#c8f0e0') + C(64, 58, 4, '#7fd3b0', { s: false }) + C(76, 70, 5, '#7fd3b0', { s: false }) +
  L('M30 30 Q34 24 42 24', '#ffffff', 3) + sparkle(98, 34, 6, '#ffe066');

const vase = () =>
  R(24, 80, 72, 70, 3, '#f6ead3') + R(18, 74, 84, 10, 3, '#e6d3b3') + R(18, 146, 84, 8, 3, '#e6d3b3') +
  P('M44 74 Q30 50 46 34 L44 20 L76 20 L74 34 Q90 50 76 74 Z', '#5b8fd6') + L('M40 50 H80', '#ffd45c', 3) + P('M48 60 l6 -6 l6 6 l6 -6 l6 6', 'none', { s: '#ffffff', sw: 1.8 }) + R(42, 16, 36, 6, 2, '#5b8fd6');

const ropeBarrier = () =>
  [20, 140].map((x) => R(x - 5, 30, 10, 90, 4, '#ffd45c') + E(x, 122, 16, 6, '#ffd45c') + C(x, 26, 8, '#ffd45c')).join('') +
  P('M24 40 Q80 80 136 40', 'none', { sw: 11 }) + P('M24 40 Q80 80 136 40', 'none', { s: '#d9534f', sw: 7 });

const bench = () =>
  R(10, 40, 160, 14, 5, '#c98f55') + R(18, 54, 10, 34, 2, '#5b6b7a') + R(152, 54, 10, 34, 2, '#5b6b7a') + L('M20 46 H160', '#a5713f', 1.6);

function museumBg() {
  const left = fill('#f6ead3', LEFT) + R(-50, 84, 150, 16, 0, '#e6d3b3', { s: false }) + L('M-50 84 H100', '#c9a46a', 2) + L('M-50 10 H100', '#e6d3b3', 3) +
    picture(-40, 22, 30, 36, R(-40, 22, 30, 36, 0, '#ffe3d0', { s: false }) + C(-25, 36, 7, '#c9b3ff', { s: false }) + P('M-36 56 Q-25 44 -14 56 Z', '#7a8cff', { s: false }), '#c98f55') +
    picture(10, 24, 24, 30, P('M12 50 L20 34 L26 42 L30 36 L34 50 Z', '#7cc96a', { s: false }) + C(28, 30, 3, '#ffd45c', { s: false }), '#c98f55') +
    picture(44, 18, 44, 40, R(44, 18, 44, 40, 0, '#bfe8dc', { s: false }) + P('M50 52 Q56 40 64 44 Q64 30 72 26 L78 28 Q72 34 72 46 Q80 46 82 52 Z', '#6fcfb5', { sw: 1.2 }) + C(75, 29, 0.8, '#3b2f2f', { s: false }), '#ffd45c');
  const right = fill('#e6d3b3', RIGHT) + R(0, 84, 150, 16, 0, '#d9c29b', { s: false }) + L('M0 84 H150', '#c9a46a', 2) + L('M0 10 H150', '#d9c29b', 3) +
    windowFrame(102, 22, 34, 40, '#ffffff', '#bfe6ff') + R(100, 62, 38, 4, 1.5, '#c98f55', { sw: 1.4 }) +
    P('M58 100 L58 52 Q72 34 86 52 L86 100 Z', '#a5713f', { sw: 2 }) + P('M62 100 L62 54 Q72 40 82 54 L82 100 Z', '#f6ead3', { sw: 1.2 }) +
    R(10, 26, 36, 30, 2, '#8b5a3c', { sw: 2 }) + R(12, 28, 32, 26, 1, '#c9b49a', { s: false }) +
    L('M16 46 Q22 36 30 40 Q36 44 40 34', BONE, 2.6) + C(40, 33, 2, BONE, { sw: 1 }) + star(28, 16, 3, '#ffd45c', { sw: 1 });
  const floor = tiles('#efe6d8', '#e6d9c6', 12.5) + R(30, 0, 22, 150, 0, '#d9534f', { s: false, op: 0.85 }) + L('M32 0 V150 M50 0 V150', '#ffd45c', 1.4);
  const plinth = isoBox(60, 8, 32, 30, 20, '#f6ead3', '#e6d3b3', '#d9c29b');
  const front = plinth + sprites([
    { x: 76, y: 22, h: 20, svg: `<g transform="translate(-100 -160) scale(0.95)">${skeleton()}</g>` },
    { x: 8, y: 14, svg: pottedPlant('#c98f55', '#7cc96a', 80) },
    { x: 8, y: 86, svg: pottedPlant('#c98f55', '#7cc96a', 70) },
  ]);
  return room({ mat: '#c9a46a', left: '#f6ead3', right: '#e6d3b3', floor: '#efe6d8', leftDecor: left, rightDecor: right, floorDecor: floor, front });
}

export const museum: SceneDef = {
  id: 'museum',
  name: 'Dino Museum',
  mat: '#c9a46a',
  background: museumBg,
  stickers: [
    char('mus-bear-mag', 'Bear explorer', { sp: 'bear', body: 'vest', hat: 'safari', face: 'glasses', held: 'magnifier' }),
    char('mus-cat-brush', 'Cat fossil hunter', { sp: 'cat', body: 'labcoat', held: 'brush' }),
    char('mus-bunny-ticket', 'Bunny visitor', { sp: 'bunny', body: ['tee', '#ffd45c'], hat: 'cap', held: 'ticket', legs: 'jump', mouth: 'open' }),
    char('mus-tiger-guide', 'Tiger tour guide', { sp: 'tiger', body: ['uniform', '#5cc9a7'], neck: 'lanyard', held: 'flag' }),
    char('mus-mouse-bone', 'Mouse with a bone', { sp: 'mouse', body: ['overalls', '#c98f55'], held: 'bone', eyes: 'happy' }),
    char('mus-panda-photo', 'Panda tourist', { sp: 'panda', body: ['tee', '#ff8fb8'], hat: 'cap', held: 'photo' }),
    char('mus-sheep-book', 'Sheep reading', { sp: 'sheep', body: ['sweater', '#9ccf8a'], face: 'glasses', held: 'book' }),
    char('mus-raccoon-egg', 'Raccoon with dino egg', { sp: 'raccoon', body: 'vest', held: 'egg', mouth: 'o' }),
    char('mus-koala-crystal', 'Koala with crystal', { sp: 'koala', body: ['tee', '#c9b3ff'], held: 'crystal', eyes: 'happy' }),
    char('mus-robot-wave', 'Robot guide', { sp: 'robot', body: ['tee', '#f2f5f8'], hat: 'conductor', pose: 'point' }),
    obj('mus-skeleton', 'Dino skeleton', skeleton(), [0, 22, 210, 146], 1.0),
    obj('mus-case', 'Egg display', displayCase(), [14, 10, 112, 134], 0.6),
    obj('mus-vase', 'Ancient vase', vase(), [14, 12, 92, 146], 0.5),
    obj('mus-rope', 'Rope barrier', ropeBarrier(), [0, 14, 160, 116], 0.55),
    obj('mus-bench', 'Bench', bench(), [6, 36, 168, 56], 0.6),
  ],
};
