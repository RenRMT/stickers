import { char, obj } from '../animals/base';
import { faceX, faceY, fp, isoBox, onFloorAt, room, stairs, wl, wr } from '../iso';
import { LEFT, RIGHT, fill, scatter, tiles, truss } from '../objects/common';
import { C, E, G, L, P, R, sparkle, star } from '../svg';
import { blkC, cyl, disc, ip, line, onL, onT, poly, ringY, rodY } from '../objects/isoprop';
import type { SceneDef } from '../types';

const drumKit = () => {
  const standL = (x: number, y: number, h: number) => line([ip(x, y, 0), ip(x, y, h)], '#9aa6b2', 2.6) + line([ip(x - 3, y, 0), ip(x, y, 14), ip(x + 3, y + 1, 0)], '#9aa6b2', 2);
  const bz = 6.5 * 4.6;
  return standL(-14, -9, 78) + disc(-14, -9, 78, 8, '#ffd45c', { sw: 2 }) + standL(15, -9, 62) + disc(15, -9, 60, 6, '#ffd45c', { sw: 2 }) + disc(15, -9, 64, 6, '#ffe58a', { sw: 2 }) +
    cyl(-13, 4, 4.4, 0, 34, '#ff6b8b', '#fff8ee') +
    rodY(-6, 6, 0, bz, 6.5, '#ff6b8b', '#fff8ee') + poly(ringY(6, 0, bz, 5.6), 'none', { s: '#d94f5c', sw: 2 }) + star(...ip(0, 6, bz), 9, '#ffe066', { sw: 1.4 }) +
    cyl(-1, -3, 3.4, 2 * bz, 12, '#ff6b8b', '#fff8ee') +
    standL(11, 7, 40) + cyl(11, 7, 4, 40, 9, '#c9ccd6', '#fff8ee');
};

const amp = () =>
  blkC(0, 0, 18, 12, 74, '#4a4552', '#3a3540', '#2b2630') + onL(6, -8, 8, 6, 56, '#2b2630') +
  poly(ringY(6, 0, 31, 5.6), '#4a4552', { sw: 2 }) + poly(ringY(6, 0, 31, 2.2), '#3a3540', { sw: 1.6 }) +
  onL(6, -8, 8, 60, 70, '#c9ccd6') + [-5, -1.5, 2, 5.5].map((x) => { const [a, b] = ip(x, 6, 65); return C(a, b, 2.4, '#3a3540', { s: false }); }).join('') +
  star(...ip(-6, 6, 50), 4, '#ffe066', { sw: 1 });

const micStand = () =>
  E(50, 166, 26, 14, '#3a3540') + L('M50 168 V40', '#9aa6b2', 4) + L('M50 40 L76 22', '#9aa6b2', 3.5) +
  R(70, 4, 14, 24, 7, '#c9ccd6', { t: 'rotate(-35 77 16)' }) + L('M50 140 Q70 150 60 168', '#3b2f2f', 1.8);

const keyboard = () => {
  const legs = (x: number) => line([ip(x, -5, 0), ip(x, 5, 46)], '#9aa6b2', 3) + line([ip(x, 5, 0), ip(x, -5, 46)], '#9aa6b2', 3);
  const blacks = Array.from({ length: 14 }, (_, i) => i).filter((i) => ![2, 6, 9, 13].includes(i))
    .map((i) => onT(52.4, -17 + i * 2.5 + 1.6, -1, -17 + i * 2.5 + 2.8, 1.6, '#2b2630', { s: false })).join('');
  return legs(-14) + legs(14) + blkC(0, 0, 40, 10, 6, '#2b2630', undefined, undefined, 46) +
    onT(52, -18, -1, 18, 4.5, '#ffffff', { sw: 1.4 }) + Array.from({ length: 14 }, (_, i) => line([ip(-17 + i * 2.5 + 1.2, -1, 52), ip(-17 + i * 2.5 + 1.2, 4.5, 52)], '#c9ccd6', 1)).join('') + blacks +
    onT(52, -18, -4.4, 18, -1.6, '#4a4552', { s: false }) + [-14, -10, 12].map((x) => { const [a, b] = ip(x, -3, 52); return E(a, b, 3, 1.8, x > 0 ? '#ff6b8b' : '#7ff0e6', { s: false }); }).join('');
};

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
  const SH = 34;
  const stage = isoBox(4, 4, 70, 70, SH, '#6b4f9c', '#4f3a7a', '#3f2e63') +
    onFloorAt(SH, L('M8 70 H70 V8', '#c9b3ff', 1.6, { op: 0.6 }) + R(10, 10, 58, 58, 0, 'none', { s: '#8a6fc0', sw: 1 })) +
    faceY(74, 4, Array.from({ length: 12 }, (_, i) => C(3 + i * 5.8, -SH / 2, 2.4, ['#ff6b8b', '#7ff0e6', '#ffe066'][i % 3], { sw: 1 })).join('')) +
    faceX(74, 4, Array.from({ length: 12 }, (_, i) => C(3 + i * 5.8, -SH / 2, 2.4, ['#ffe066', '#ff6b8b', '#7ff0e6'][i % 3], { sw: 1 })).join(''));
  const pools = [[22, 24, '#ff6b8b'], [50, 30, '#7ff0e6'], [32, 54, '#ffe066']].map(([x, y, c]) => {
    const [sx, sy] = fp(x as number, y as number, SH);
    return E(sx, sy, 60, 30, c as string, { s: false, op: 0.25 });
  }).join('');
  // beams from individual truss cans down to the pools
  const can = (side: 'l' | 'r', i: number) => side === 'l' ? wl(-40 + ((i + 0.5) * 130) / 7, 17.5) : wr(8 + ((i + 0.5) * 132) / 6, 19.5);
  const lift = (h: number, inner: string) => G(inner, `translate(0 ${-h})`);
  const RH = 16, BH = 34;
  const booth =
    lift(SH, isoBox(10, 10, 30, 24, RH, '#3f2e63', '#2f2350', '#251c40')) +
    lift(SH + RH, isoBox(14, 14, 22, 12, BH, '#2b2630', '#221e27', '#1a171e') +
      faceY(26, 14, R(2, -BH + 6, 18, 10, 2, '#ff6b8b', { s: false, op: 0.85 }) + L('M4 -12 H20', '#7ff0e6', 1.6)) +
      faceX(36, 14, R(2, -BH + 6, 8, 10, 2, '#7ff0e6', { s: false, op: 0.85 })) +
      onFloorAt(BH, C(19, 20, 4, '#4a4552', { sw: 1.4 }) + C(19, 20, 1, '#ff6b8b', { s: false }) + C(31, 20, 4, '#4a4552', { sw: 1.4 }) + C(31, 20, 1, '#7ff0e6', { s: false }) +
        R(23.5, 16, 3, 8, 0.6, '#c9b3ff', { sw: 1 })));
  const steps = stairs(74, 30, 16, 20, SH, 3, '-x', '#6b4f9c', '#4f3a7a', '#3f2e63') + stairs(30, 74, 20, 16, SH, 3, '-y', '#6b4f9c', '#4f3a7a', '#3f2e63');
  const beams = ([['l', 5, 22, 24, '#ff6b8b'], ['r', 0, 50, 30, '#7ff0e6'], ['l', 2, 32, 54, '#ffe066'], ['r', 3, 60, 58, '#c9b3ff']] as const).map(([side, i, x, y, c]) => {
    const [lx, ly] = can(side, i);
    const [sx, sy] = fp(x, y, SH);
    return P(`M${lx - 6} ${ly} L${lx + 6} ${ly} L${sx + 56} ${sy} L${sx - 56} ${sy} Z`, c, { s: false, op: 0.13 });
  }).join('');
  return room({
    mat: '#2d2a3e', left: '#3a3150', right: '#433a5c', floor: '#2b2633',
    leftDecor: left, rightDecor: right,
    floorDecor: tiles('#2b2633', '#302a3a', 15) + scatter(8, 40, (r) => R(80 + r() * 66, 8 + r() * 138, 1.8, 1.2, 0.4, ['#ff6b8b', '#7ff0e6', '#ffe066', '#c9b3ff'][Math.floor(r() * 4)], { s: false })) +
      scatter(9, 30, (r) => R(8 + r() * 70, 80 + r() * 66, 1.8, 1.2, 0.4, ['#ff6b8b', '#7ff0e6', '#ffe066', '#c9b3ff'][Math.floor(r() * 4)], { s: false })),
    front: stage + steps + pools + booth + beams,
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
    obj('rock-drums', 'Drum kit', drumKit(), [-120, -200, 240, 240], 0.95),
    obj('rock-amp', 'Amplifier', amp(), [-120, -200, 240, 240], 0.85),
    obj('rock-mic', 'Mic stand', micStand(), [20, 0, 70, 178], 0.6),
    obj('rock-keys', 'Keyboard', keyboard(), [-120, -200, 240, 240], 0.9),
    obj('rock-disco', 'Disco ball', discoBall(), [4, -2, 114, 106], 0.55),
  ],
};
