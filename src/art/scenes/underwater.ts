import { char, obj } from '../animals/base';
import { faceX, faceY, fp, isoBox, onFloorAt, room, sprites, stairs } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, scatter } from '../objects/common';
import { C, E, L, P, R, rng, shade, sparkle } from '../svg';
import { blkC, ip, line, onL, onT } from '../objects/isoprop';
import type { SceneDef } from '../types';

const fishShape = (x: number, y: number, c: string, s = 1, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">` +
  P('M-8 0 Q-2 -6 5 -2 L9 -5 L9 5 L5 2 Q-2 6 -8 0 Z', c, { sw: 1.2 }) + C(-4, -1, 0.9, '#3b2f2f', { s: false }) + `</g>`;

const submarine = () =>
  R(120, 36, 12, 30, 3, '#5b6b7a') + R(118, 30, 26, 8, 3, '#5b6b7a') +
  P('M24 70 L4 52 L4 98 Z', '#ff9f5a') + E(100, 76, 84, 38, '#ffd45c') + R(80, 26, 48, 26, 10, '#ffd45c') +
  [62, 100, 138].map((x) => C(x, 76, 13, '#e6f6ff') + C(x, 76, 9, '#7fd3e6', { sw: 1.5 }) + L(`M${x - 5} ${72} q3 -4 7 -3`, '#ffffff', 2)).join('') +
  L('M22 92 Q100 124 178 92', '#e0a83a', 2) + C(184, 74, 4, '#ff6b6b', { sw: 1.4 }) +
  C(196, 50, 5, '#e6f6ff', { fo: 0.6, sw: 1.4 }) + C(206, 36, 3.5, '#e6f6ff', { fo: 0.6, sw: 1.4 });

const octopus = () =>
  [20, 38, 56, 74, 92].map((x, i) => P(`M${x} 70 Q${x - 8 + i * 4} 100 ${x + (i - 2) * 6} 112 Q${x + 6} 104 ${x + 10} 70 Z`, '#ff8fb8')).join('') +
  [24, 42, 60, 78].map((x) => C(x + 4, 96, 2.2, '#ffc9de', { s: false })).join('') +
  P('M14 76 Q10 16 60 14 Q110 16 106 76 Z', '#ff8fb8') +
  C(44, 52, 4.5, '#3b2f2f', { s: false }) + C(45.5, 50.5, 1.5, '#fff', { s: false }) + C(76, 52, 4.5, '#3b2f2f', { s: false }) + C(77.5, 50.5, 1.5, '#fff', { s: false }) +
  E(36, 62, 6, 3.5, '#ff5c9a', { s: false, op: 0.6 }) + E(84, 62, 6, 3.5, '#ff5c9a', { s: false, op: 0.6 }) + L('M54 62 Q60 68 66 62', '#3b2f2f', 2) +
  C(40, 30, 4, '#ffc9de', { s: false }) + C(52, 24, 3, '#ffc9de', { s: false });

const coral = () =>
  P('M50 130 L46 90 Q30 80 28 56 Q26 44 34 44 Q40 46 38 60 Q40 74 48 80 L48 50 Q44 30 52 26 Q60 26 58 42 L56 80 Q66 70 68 52 Q70 40 78 42 Q84 46 78 60 Q72 82 58 92 L56 130 Z', '#ff7e7e') +
  C(34, 44, 5, '#ffb3b3', { s: false }) + C(52, 26, 5, '#ffb3b3', { s: false }) + C(78, 42, 5, '#ffb3b3', { s: false }) +
  P('M70 130 Q76 104 92 96 Q100 104 96 130 Z', '#c9b3ff') + P('M16 130 Q14 110 26 100 Q36 112 34 130 Z', '#7fd3b0') +
  E(56, 130, 50, 8, '#f6dcb4');

const jelly = () =>
  L('M28 60 q-6 16 2 30 q6 14 -2 26 M44 62 q6 18 -2 34 M60 60 q-6 18 2 36 q4 10 0 20 M74 58 q6 16 -2 30', '#c9b3ff', 3) +
  P('M14 60 Q14 14 50 14 Q86 14 86 60 Q78 54 70 60 Q60 54 50 60 Q40 54 30 60 Q22 54 14 60 Z', '#e3d4ff') +
  C(38, 40, 3.4, '#3b2f2f', { s: false }) + C(62, 40, 3.4, '#3b2f2f', { s: false }) + L('M46 46 Q50 50 54 46', '#3b2f2f', 1.8) +
  E(32, 46, 4, 2.4, '#ff9fc0', { s: false, op: 0.7 }) + E(68, 46, 4, 2.4, '#ff9fc0', { s: false, op: 0.7 }) + L('M28 26 Q34 20 42 20', '#ffffff', 3);

const tank = () =>
  blkC(0, 0, 40, 14, 26, '#9aa6b2') + onL(7, -18, 18, 6, 20, '#c9ccd6', { sw: 1.4 }) +
  blkC(0, 0, 38, 12, 44, '#7fd3e6', '#5fb8d6', '#4fa8c8', 26) + onL(6, -19, 19, 26, 34, '#f6dcb4', { s: false }) +
  [-14, -6, 10].map((x, i) => line([ip(x, 6, 32), ip(x + 1.5, 6, 52 + i * 4)], i % 2 ? '#3f8f5e' : '#5aa86f', 3)).join('') +
  `<g transform="translate(${ip(-4, 6, 50).join(' ')}) scale(2.2)">${fishShape(0, 0, '#ffb347', 1)}</g>` +
  `<g transform="translate(${ip(10, 6, 60).join(' ')}) scale(1.8)">${fishShape(0, 0, '#ff8fb8', 1, true)}</g>` +
  onT(70, -19, -6, 19, 6, '#bfeaff', { fo: 0.4 }) + blkC(0, 0, 40, 14, 4, '#c9ccd6', undefined, undefined, 70) + line([ip(-17, 6.2, 36), ip(-14, 6.2, 66)], '#ffffff', 3);

const flasks = () =>
  P('M-30 0 L-30 -22 L-22 -22 L-22 0 Z', '#e6f6ff') + R(-31, -12, 10, 12, 0, '#7ff0b8', { s: false }) +
  C(0, -12, 12, '#e6f6ff') + C(0, -12, 8, '#c9b3ff', { s: false }) + R(-3, -36, 6, 14, 1, '#e6f6ff');

function waterBg() {
  const r = rng(31);
  const glass =
    R(4, 6, 92, 74, 4, '#4fb5cc', { s: false }) + P('M4 6 H96 V24 Q50 18 4 26 Z', '#7fd3e6', { s: false, op: 0.6 }) +
    P('M4 80 L4 66 Q24 60 40 66 Q60 72 76 64 Q88 60 96 64 L96 80 Z', '#f6dcb4', { s: false }) +
    [12, 22, 48, 66, 84].map((x, i) => P(`M${x} 70 Q${x - 4} ${52 - i * 2} ${x + 2} ${34 + i * 3} Q${x + 2} ${54} ${x + 3} 70 Z`, i % 2 ? '#3f8f5e' : '#5aa86f', { s: false })).join('') +
    fishShape(30, 30, '#ffb347', 1.4) + fishShape(60, 44, '#ff8fb8', 1.1, true) + fishShape(78, 26, '#ffe066', 1.2) +
    scatter(3, 10, () => C(r() * 90 + 5, r() * 60 + 10, 0.6 + r(), 'none', { s: '#e6f6ff', sw: 1 })) +
    R(4, 6, 92, 74, 4, 'none', { s: '#d6e4ea', sw: 6 }) + R(4, 6, 92, 74, 4, 'none', { sw: 1.5 }) + L('M35 6 V80 M66 6 V80', '#d6e4ea', 4);
  const right =
    fill('#d6e4ea', RIGHT) + L('M0 30 H150 M0 70 H150', '#b9cdd6', 2) +
    [[24, 40], [56, 40], [116, 40]].map(([x, y]) => C(x, y, 12, '#9aa6b2', { sw: 2 }) + C(x, y, 9, '#2a6f8a', { sw: 1.4 }) + fishShape(x, y + 2, '#ffe066', 0.9) + L(`M${x - 5} ${y - 4} q3 -3 6 -3`, '#ffffff', 2)).join('') +
    tubePipe() + R(132, 18, 14, 24, 3, '#2e3542', { sw: 2 }) + L('M135 26 h8 M135 31 h6 M135 36 h8', '#7ff0e6', 1.4) + R(76, 50, 18, 50, 3, '#eef4f7', { sw: 2 }) + L('M85 50 V100', '#b9cdd6', 1.5) + C(90, 76, 1.2, '#ffd45c', { sw: 1 });
  const floor = fill('#b9cdd6', FLOOR) + Array.from({ length: 5 }, (_, i) => L(`M${i * 25 + 25} 0 V150 M0 ${i * 25 + 25} H150`, '#9fb5c0', 1.5)).join('') +
    scatter(4, 80, () => C(Math.round(r() * 6) * 25 + 2, Math.round(r() * 6) * 25 + 2, 0.6, '#8ea4b0', { s: false })) + E(56, 112, 16, 12, '#7fd3e6', { s: false, op: 0.35 }) +
    C(112, 112, 14, '#9aa6b2', { sw: 2 }) + C(112, 112, 10, '#cfdce3', { sw: 1.5 }) + L('M104 112 H120 M112 104 V120', '#9aa6b2', 2);
  const bench = isoBox(66, 12, 24, 44, 46, '#eef4f7', '#cfdce3', '#b9cdd6');
  // raised viewing deck along the aquarium window, with steps down at its middle
  // raised floor level along the aquarium window: one floor tile wide, same tiles as the room
  const VW = 25, VH = 30, STY = 50, STW = 50, FACE = '#a3b8c3';
  const deckTop = Array.from({ length: 5 }, (_, i) => L(`M0 ${i * 25 + 25} H${VW}`, '#9fb5c0', 1.5)).join('') +
    [0, 1, 2, 3, 4, 5].map((i) => C(2, i * 25 + 2, 0.6, '#8ea4b0', { s: false })).join('') + L(`M${VW - 0.6} 0 V150`, '#d6e4ea', 1.6);
  const deckSide = faceX(VW, 0, L('M0 -10 H150', shade(FACE, -0.12), 1.2) + [12, 37, 112, 137].map((u) => C(u, -20, 0.5, shade(FACE, -0.2), { s: false })).join(''));
  const viewDeck =
    isoBox(0, 0, VW, 150, VH, '#b9cdd6', FACE, shade(FACE, -0.1)) + onFloorAt(VH, deckTop) + deckSide +
    stairs(VW, STY, 15, STW, VH, 3, '-x', '#b9cdd6', FACE, shade(FACE, -0.1)) +
    onFloorAt(0, L(`M${VW + 15} ${STY} V${STY + STW}`, '#9fb5c0', 1.5));
  const benchFaces =
    faceX(90, 12, [4, 18, 32].map((u) => R(u, -40, 10, 30, 1.5, '#eef4f7', { sw: 1.4 }) + R(u + 3, -28, 4, 4, 1, '#9aa6b2', { sw: 1 })).join('')) +
    faceY(56, 66, R(3, -40, 18, 30, 1.5, '#cfdce3', { sw: 1.4 }) + R(6, -36, 12, 8, 1, '#2e3542', { sw: 1 }) + L('M8 -32 h8', '#7ff0e6', 1.4));
  return room({
    mat: '#3a8fa0', left: '#d6e4ea', right: '#d6e4ea', floor: '#b9cdd6',
    leftDecor: fill('#d6e4ea', LEFT) + glass + L('M-50 88 H100', '#b9cdd6', 2) +
      C(-28, 38, 13, '#9aa6b2', { sw: 2 }) + C(-28, 38, 10, '#2a6f8a', { sw: 1.4 }) + fishShape(-28, 40, '#ff8fb8', 1) + L('M-34 33 q3 -3 7 -3', '#ffffff', 2) +
      R(-42, 62, 30, 20, 3, '#eef4f7', { sw: 2 }) + [-36, -28, -20].map((x, i) => C(x, 70, 2.4, ['#ff6b6b', '#ffcf5a', '#7ff0b8'][i], { sw: 1 })).join('') + L('M-38 77 h22', '#9aa6b2', 1.5),
    rightDecor: right, floorDecor: floor,
    front: viewDeck + bench + benchFaces,
  });
}
function tubePipe() {
  return L('M0 12 H70 Q74 12 74 16 V100', '#9aa6b2', 7) + L('M0 12 H70 Q74 12 74 16 V100', '#c9d5dc', 4) + R(40, 9, 5, 7, 1, '#ffd45c', { sw: 1 });
}

export const underwater: SceneDef = {
  id: 'underwater',
  name: 'Underwater Lab',
  mat: '#3a8fa0',
  background: waterBg,
  stickers: [
    char('sea-frog-diver', 'Frog diver', { sp: 'frog', body: 'wetsuit', face: 'mask', held: 'starfish' }),
    char('sea-penguin-flask', 'Penguin scientist', { sp: 'penguin', body: 'labcoat', face: 'goggles', held: 'flask' }),
    char('sea-cat-fish', 'Cat with a fish', { sp: 'cat', body: 'wetsuit', face: 'mask', held: 'fish', eyes: 'happy' }),
    char('sea-otter-shell', 'Otter with shell', { sp: 'otter', body: ['tee', '#7fd3e6'], held: 'shell' }),
    char('sea-bear-clip', 'Bear lab chief', { sp: 'bear', body: 'labcoat', face: 'glasses', held: 'clipboard' }),
    char('sea-raccoon-mag', 'Raccoon researcher', { sp: 'raccoon', body: 'labcoat', held: 'magnifier' }),
    char('sea-mouse-tablet', 'Mouse with tablet', { sp: 'mouse', body: 'labcoat', held: 'tablet' }),
    char('sea-duck-wave', 'Duck snorkeler', { sp: 'duck', body: 'wetsuit', face: 'mask', pose: 'wave', legs: 'walk' }),
    char('sea-dog-star', 'Dog diver', { sp: 'dog', body: 'wetsuit', face: 'goggles', held: 'crystal' }),
    char('sea-robot', 'Lab robot', { sp: 'robot', body: ['tee', '#d6e4ea'], held: 'flask' }),
    obj('sea-sub', 'Mini submarine', submarine(), [0, 22, 212, 102], 0.85),
    obj('sea-octopus', 'Octopus', octopus(), [8, 10, 104, 104], 0.65),
    obj('sea-coral', 'Coral', coral(), [6, 20, 102, 120], 0.65),
    obj('sea-jelly', 'Jellyfish', jelly(), [10, 10, 80, 112], 0.55),
    obj('sea-flasks', 'Lab flasks', flasks(), [-33, -38, 48, 40], 1.2),
    obj('sea-tank', 'Fish tank', tank(), [-120, -200, 240, 240], 0.9),
    obj('sea-bubbles', 'Bubbles', [[20, 60, 14], [44, 34, 9], [30, 14, 6], [56, 64, 6]].map(([x, y, r]) => C(x, y, r, '#e6f6ff', { fo: 0.6, sw: 2 }) + L(`M${x - r * 0.5} ${y - r * 0.3} q${r * 0.2} ${-r * 0.4} ${r * 0.5} ${-r * 0.4}`, '#ffffff', 2)).join('') + sparkle(60, 20, 6, '#ffffff'), [0, 0, 74, 82], 0.5),
  ],
};
