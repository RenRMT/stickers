import { char, obj } from '../animals/base';
import { CX, TOPY, fp, isoBox, room } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, truss } from '../objects/common';
import { C, E, L, P, R, sparkle, star } from '../svg';
import type { SceneDef } from '../types';

const drumKit = () =>
  L('M30 60 L20 130 M30 60 L40 130 M150 50 L140 130 M150 50 L160 130', '#9aa6b2', 3) +
  E(30, 56, 22, 5, '#ffd45c') + E(150, 46, 22, 5, '#ffd45c') +
  R(40, 70, 40, 30, 6, '#ff6b8b') + E(60, 70, 20, 6, '#ffffff') + R(100, 70, 40, 30, 6, '#ff6b8b') + E(120, 70, 20, 6, '#ffffff') +
  C(90, 112, 36, '#ff6b8b') + C(90, 112, 28, '#ffffff') + star(90, 112, 14, '#ff6b8b', { sw: 1.6 }) +
  R(62, 140, 56, 6, 2, '#5b6b7a');

const amp = () =>
  R(10, 10, 110, 130, 8, '#3a3540') + R(16, 16, 98, 20, 4, '#4a4552') + [30, 50, 70].map((x) => C(x, 26, 4, '#c9ccd6', { sw: 1.4 })).join('') + R(88, 22, 18, 8, 2, '#ffd45c', { sw: 1.2 }) +
  C(65, 92, 38, '#2b2630') + C(65, 92, 30, '#4a4552') + C(65, 92, 12, '#2b2630') + C(65, 92, 5, '#9aa6b2', { s: false });

const micStand = () =>
  E(50, 168, 26, 7, '#3a3540') + L('M50 168 V40', '#9aa6b2', 4) + L('M50 40 L76 22', '#9aa6b2', 3.5) +
  R(70, 4, 14, 24, 7, '#c9ccd6', { t: 'rotate(-35 77 16)' }) + L('M50 140 Q70 150 60 168', '#3b2f2f', 1.8);

const keyboard = () =>
  L('M30 70 L120 130 M120 70 L30 130', '#9aa6b2', 5) + R(6, 40, 138, 34, 5, '#3a3540') + R(12, 54, 126, 16, 2, '#ffffff', { sw: 1.6 }) +
  Array.from({ length: 13 }, (_, i) => L(`M${21 + i * 9} 54 V70`, '#3b2f2f', 1)).join('') + Array.from({ length: 9 }, (_, i) => R(24 + i * 12.5, 54, 5, 9, 1, '#3a3540', { s: false })).join('') +
  [20, 30, 40].map((x) => C(x, 47, 2.6, ['#ff6b6b', '#7ff0b8', '#ffd45c'][(x / 10) % 3], { sw: 1 })).join('');

const discoBall = () =>
  L('M60 0 V20', '#9aa6b2', 2.5) + C(60, 60, 40, '#c9ccd6') +
  Array.from({ length: 7 }, (_, i) => L(`M${24 + i * 12} ${28 + Math.abs(3 - i) * 4} V${92 - Math.abs(3 - i) * 4}`, '#9aa6b2', 1.2)).join('') +
  [36, 48, 60, 72, 84].map((y) => L(`M${60 - Math.sqrt(1600 - (y - 60) ** 2)} ${y} H${60 + Math.sqrt(1600 - (y - 60) ** 2)}`, '#9aa6b2', 1.2)).join('') +
  C(60, 60, 40, 'none') + R(44, 38, 10, 10, 1, '#ffffff', { s: false, op: 0.9 }) + R(66, 64, 8, 8, 1, '#bfe6ff', { s: false }) + R(52, 74, 8, 8, 1, '#ffc9de', { s: false }) +
  sparkle(16, 40, 8, '#ffe066') + sparkle(106, 80, 7, '#ffffff');

function concertBg() {
  const speaker = (x: number, y: number) => R(x, y, 22, 40, 2, '#2b2630', { sw: 2 }) + C(x + 11, y + 12, 6, '#4a4552', { sw: 1.4 }) + C(x + 11, y + 29, 8, '#4a4552', { sw: 1.4 });

  const screen = R(16, 18, 68, 44, 3, '#1f1a2e', { sw: 2 }) +
    P('M50 56 Q30 44 32 34 Q34 26 42 28 Q48 30 50 36 Q52 30 58 28 Q66 26 68 34 Q70 44 50 56 Z', '#ff6b8b', { s: false }) +
    sparkle(26, 26, 3, '#7ff0e6') + sparkle(76, 50, 3, '#ffe066') + sparkle(74, 24, 2, '#ffffff') + R(16, 18, 68, 44, 3, 'none', { s: '#4a4552', sw: 4 });
  const left = fill('#3a3150', LEFT) + screen + truss(-40, 90, 6, ['#ff6b8b', '#7ff0e6', '#ffe066', '#c9b3ff', '#ff6b8b', '#7ff0e6', '#ffe066']) + speaker(-38, 36) + star(-6, 30, 5, '#ff8fb8', { sw: 1.2 }) + R(-50, 76, 150, 24, 0, '#2b2633', { s: false });
  const right = fill('#433a5c', RIGHT) + truss(8, 140, 8, ['#7ff0e6', '#ffe066', '#ff6b8b', '#c9b3ff', '#7ff0e6', '#ffe066']) +
    speaker(8, 40) + speaker(70, 40) + speaker(118, 40) + star(104, 28, 5, '#ffe066', { sw: 1.2 }) +
    star(50, 34, 7, '#ffe066', { sw: 1.4 }) + star(40, 50, 4, '#ff8fb8', { sw: 1 }) + star(60, 52, 4, '#7ff0e6', { sw: 1 }) + R(0, 76, 150, 24, 0, '#2b2633', { s: false });
  const stage = isoBox(4, 4, 70, 70, 20, '#6b4f9c', '#4f3a7a', '#3f2e63');
  const pools = [[22, 24, '#ff6b8b'], [50, 30, '#7ff0e6'], [32, 54, '#ffe066']].map(([x, y, c]) => {
    const [sx, sy] = fp(x as number, y as number, 20);
    return E(sx, sy, 60, 30, c as string, { s: false, op: 0.25 });
  }).join('');
  const beams = [[300, '#ff6b8b'], [500, '#7ff0e6'], [700, '#ffe066']].map(([x, c]) => {
    const [sx, sy] = fp(30 + ((x as number) - 300) / 20, 34, 20);
    return P(`M${(x as number) + CX - 500} ${TOPY + 80} L${sx - 40} ${sy} L${sx + 40} ${sy} Z`, c as string, { s: false, op: 0.12 });
  }).join('');
  return room({
    mat: '#2d2a3e', left: '#3a3150', right: '#433a5c', floor: '#2b2633',
    leftDecor: left, rightDecor: right,
    floorDecor: fill('#2b2633', FLOOR) + L('M84 0 V150 M0 84 H150', '#ffe066', 2, { op: 0.5 }),
    front: stage + pools + beams,
  });
}

export const concert: SceneDef = {
  id: 'concert',
  name: 'Rock Concert',
  mat: '#2d2a3e',
  background: concertBg,
  stickers: [
    char('rock-tiger-guitar', 'Tiger guitarist', { sp: 'tiger', body: 'leather', face: 'sunglasses', held: 'guitar', mouth: 'open' }),
    char('rock-bunny-mic', 'Bunny singer', { sp: 'bunny', body: ['dress', '#c9b3ff'], held: 'mic', mouth: 'open', eyes: 'happy' }),
    char('rock-bear-drums', 'Bear drummer', { sp: 'bear', body: ['tee', '#ff6b8b'], hat: 'headband', held: 'drumsticks', mouth: 'open' }),
    char('rock-fox-bass', 'Fox bassist', { sp: 'fox', body: 'leather', hat: 'spiky', held: 'guitar' }),
    char('rock-raccoon-roadie', 'Raccoon roadie', { sp: 'raccoon', body: ['tee', '#3a3540'], hat: 'headset', held: 'clipboard' }),
    char('rock-panda-glow', 'Panda fan', { sp: 'panda', body: ['tee', '#7ff0b8'], held: 'glowsticks', mouth: 'open' }),
    char('rock-sheep-sign', 'Sheep with sign', { sp: 'sheep', body: ['hoodie', '#ff8fb8'], held: 'sign', eyes: 'happy' }),
    char('rock-mouse-dj', 'Mouse DJ', { sp: 'mouse', body: ['hoodie', '#7a8cff'], hat: 'headphones', held: 'laptop' }),
    char('rock-penguin-trophy', 'Penguin with award', { sp: 'penguin', neck: 'bowtie', held: 'trophy', eyes: 'happy' }),
    char('rock-duck-photo', 'Duck photographer', { sp: 'duck', body: ['tee', '#ffd45c'], hat: 'cap', held: 'photo' }),
    obj('rock-drums', 'Drum kit', drumKit(), [6, 38, 168, 112], 0.8),
    obj('rock-amp', 'Amplifier', amp(), [6, 6, 118, 138], 0.6),
    obj('rock-mic', 'Mic stand', micStand(), [20, 0, 70, 178], 0.6),
    obj('rock-keys', 'Keyboard', keyboard(), [2, 36, 146, 98], 0.65),
    obj('rock-disco', 'Disco ball', discoBall(), [4, -2, 114, 106], 0.55),
  ],
};
