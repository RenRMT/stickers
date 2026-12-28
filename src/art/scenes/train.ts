import { char, obj } from '../animals/base';
import { faceY, isoBox, onFloorAt, room } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, scatter, windowFrame, type Box } from '../objects/common';
import { C, E, L, P, R, rng } from '../svg';
import { blk, blkC, cyl, ip, line, onL, onR, poly, ringX, rodX, wheelY } from '../objects/isoprop';
import type { SceneDef } from '../types';

const engine = () => {
  const bz = 44, br = 6;
  return blkC(0, 0, 72, 16, 8, '#3a3540', undefined, undefined, 8) +
    blk(-36, -10, 22, 20, 56, '#d94f5c', '#c4434f', '#a83a45', 16) + onL(10, -32, -18, 42, 64, '#bfe6ff', { sw: 2 }) + line([ip(-25, 10, 42), ip(-25, 10, 64)], '#ffffff', 2.4) +
    blk(-38, -12, 26, 24, 5, '#5b6b7a', undefined, undefined, 72) +
    rodX(-14, 32, 0, bz, br, '#3d7ac0', '#2f5f99') + [-2, 12, 24].map((x) => line(ringX(x, 0, bz, br + 0.1, -Math.PI / 2, Math.PI / 2), '#2f5f99', 2.4)).join('') +
    poly(ringX(32.2, 0, bz, br * 0.8), '#3a3540') + C(...ip(33, 0, bz + 4), 6, '#ffd45c') + C(...ip(33, 0, bz + 4), 3, '#fff1b8', { sw: 1.4 }) +
    cyl(24, 0, 2.6, bz + br * 4.6 - 4, 22, '#3a3540') + cyl(24, 0, 3.8, bz + br * 4.6 + 18, 5, '#3a3540') + cyl(8, 0, 2.6, bz + br * 4.6 - 4, 9, '#ffd45c') +
    poly([ip(36, -8, 14), ip(36, 8, 14), ip(44, 8, 0), ip(44, -8, 0)], '#5b6b7a') +
    wheelY(8, -24, 6, '#d94f5c', '#ffd45c') + wheelY(8, -4, 7, '#d94f5c', '#ffd45c') + wheelY(8, 16, 7, '#d94f5c', '#ffd45c') +
    line([ip(-24, 8.4, 28), ip(16, 8.4, 32)], '#c9ccd6', 4) +
    E(...ip(24, 0, 106), 14, 9, '#ffffff', { sw: 2 }) + E(...ip(16, -4, 122), 11, 7, '#ffffff', { sw: 2 }) + E(...ip(8, -8, 134), 7, 4.5, '#ffffff', { sw: 2 });
};

const carriage = () =>
  blkC(0, 0, 76, 16, 8, '#3a3540', undefined, undefined, 6) +
  blkC(0, 0, 74, 18, 52, '#5cc9a7', '#4fb595', '#3e9c80', 14) + onL(9, -37, 37, 26, 28.5, '#3e9c80', { s: false }) +
  [-31, -17, -3, 11, 25].map((x) => onL(9, x, x + 9, 34, 56, '#fff1b8', { sw: 2 })).join('') + onR(37, -5, 5, 18, 58, '#4fb595', { sw: 1.6 }) +
  blkC(0, 0, 78, 22, 5, '#5b6b7a', undefined, undefined, 66) +
  wheelY(8, -26, 5.2, '#5b6b7a') + wheelY(8, 26, 5.2, '#5b6b7a');

const stationBench = () =>
  blkC(-22, 0, 3, 10, 28, '#3a3540') + blkC(22, 0, 3, 10, 28, '#3a3540') +
  blkC(0, -4.5, 50, 2, 28, '#3d7ac0', '#346db0', '#2f5f99', 33) + onL(-3.5, -25, 25, 44, 45.5, '#2f5f99', { s: false }) + onL(-3.5, -25, 25, 52, 53.5, '#2f5f99', { s: false }) +
  blkC(0, 0, 50, 10, 5, '#3d7ac0', '#346db0', '#2f5f99', 28);

const clockPost = () =>
  R(54, 60, 12, 160, 4, '#3a3540') + E(60, 222, 24, 7, '#3a3540') +
  C(60, 40, 36, '#3a3540') + C(60, 40, 28, '#fff8ee', { sw: 2 }) + L('M60 40 V22 M60 40 L72 46', '#3b2f2f', 3.5) + C(60, 40, 3, '#d94f5c', { s: false }) +
  [0, 90, 180, 270].map((a) => C(60 + Math.cos((a * Math.PI) / 180) * 22, 40 + Math.sin((a * Math.PI) / 180) * 22, 2, '#3b2f2f', { s: false })).join('');

const luggageCart = () =>
  wheelY(-11, -16, 3.4, '#3a3540') + wheelY(-11, 16, 3.4, '#3a3540') +
  blkC(0, 0, 46, 22, 5, '#9aa6b2', undefined, undefined, 12) +
  blkC(-10, -2, 18, 14, 30, '#c98f55', '#b5743f', '#a5713f', 17) + onL(5, -19, -1, 30, 32, '#8b5a3c', { s: false }) +
  blkC(-10, -2, 12, 9, 16, '#5cc9a7', '#4fb595', '#3e9c80', 47) +
  blkC(9, 1, 14, 10, 40, '#ff8fb8', '#f07aa8', '#e86b98', 17) + onL(6, 6, 7.5, 17, 57, '#e86b98', { s: false }) + onL(6, 10.5, 12, 17, 57, '#e86b98', { s: false }) +
  wheelY(11, -16, 3.4, '#3a3540') + wheelY(11, 16, 3.4, '#3a3540') +
  line([ip(23, -9, 17), ip(30, -9, 72)], '#9aa6b2', 4) + line([ip(23, 9, 17), ip(30, 9, 72)], '#9aa6b2', 4) + line([ip(30, -10, 72), ip(30, 10, 72)], '#3a3540', 5);

function trainBg() {
  const r = rng(77);
  const bricks = (base: string, line: string, box: Box) => {
    const [x0, , x1] = box;
    let s = fill(base, box);
    for (let y = 4; y < 100; y += 6) for (let x = x0 + ((y / 6) % 2 ? 0 : 5); x < x1; x += 10) if (r() > 0.75) s += R(x, y, 9, 5, 0.6, line, { s: false, op: 0.5 });
    return s;
  };
  const left = bricks('#f3e3c3', '#e6cfa3', LEFT) +
    P('M28 80 L28 40 Q28 18 50 18 L64 18 Q86 18 86 40 L86 80 Z', '#bfe6ff', { sw: 2 }) +
    P('M28 70 Q46 58 62 66 Q76 72 86 64 L86 80 L28 80 Z', '#9ccf8a', { s: false }) + C(40, 62, 6, '#7cc96a', { s: false }) + C(70, 58, 5, '#5aa86f', { s: false }) +
    L('M57 18 V80 M28 48 H86', '#ffffff', 3) + P('M28 80 L28 40 Q28 18 50 18 L64 18 Q86 18 86 40 L86 80 Z', 'none', { s: '#3d7ac0', sw: 5 }) +
    R(-50, 84, 150, 16, 0, '#3d7ac0', { s: false }) + L('M-50 84 H100', '#2f5f99', 2) +
    C(57, 8, 6, '#fff8ee', { s: '#3a3540', sw: 3 }) + L('M57 8 V4.5 M57 8 l2.5 1.5', '#3b2f2f', 1.4);
  const right = bricks('#d6e6f2', '#c0d4e4', RIGHT) + R(104, 20, 30, 40, 2, '#ffffff', { sw: 2 }) + R(108, 24, 22, 14, 1, '#7fd3e6', { s: false }) + P('M108 52 L119 40 L130 52 Z', '#9ccf8a', { s: false }) + C(124, 30, 3, '#ffd45c', { s: false }) + R(10, 14, 48, 30, 2, '#2b2630', { sw: 2 }) +
    [20, 26, 32, 38].map((y) => L(`M14 ${y} h12 M30 ${y} h8 M42 ${y} h12`, '#ffd45c', 1.6)).join('') +
    R(66, 40, 24, 30, 2, '#c98f55', { sw: 2 }) + windowFrame(69, 44, 18, 14, '#ffffff', '#fff1b8', false) + R(64, 68, 28, 5, 1.5, '#8b5a3c', { sw: 1.4 }) +
    R(0, 84, 150, 16, 0, '#3d7ac0', { s: false }) + L('M0 84 H150', '#2f5f99', 2) +
    R(14, 52, 40, 12, 2, '#3d7ac0', { s: '#ffffff', sw: 2.4 }) + R(14, 52, 40, 12, 2, 'none', { sw: 1.2 }) + C(22, 58, 3.4, '#ffffff', { s: false }) + L('M22 56 V60', '#3d7ac0', 1.6) + L('M30 56 H48 M30 60 H44', '#ffffff', 1.8);
  // raised platform at the back, track bed in front of it (track runs along x, out of a tunnel)
  const PD = 76, PH = 30;
  const R1 = 98, R2 = 124;
  const tunnel = (() => {
    const x0 = 100 - 136, x1 = 100 - 86; // spans floor y 86..136 where it meets the left wall
    const m = (x0 + x1) / 2, w = x1 - x0;
    return P(`M${x0 - 5} 100 L${x0 - 5} 58 Q${x0 - 5} 34 ${m} 34 Q${x1 + 5} 34 ${x1 + 5} 58 L${x1 + 5} 100 Z`, '#b9a48a', { sw: 2 }) +
      [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const t = Math.PI * (1 - i / 6);
        return L(`M${m + Math.cos(t) * (w / 2)} ${58 - Math.sin(t) * 22} L${m + Math.cos(t) * (w / 2 + 5)} ${58 - Math.sin(t) * 26}`, '#8e7a63', 1.3);
      }).join('') +
      P(`M${x0} 100 L${x0} 58 Q${x0} 38 ${m} 38 Q${x1} 38 ${x1} 58 L${x1} 100 Z`, '#2b2630', { sw: 2 }) +
      P(`M${x0 + 4} 100 L${x0 + 4} 62 Q${x0 + 4} 46 ${m} 46 Q${x1 - 4} 46 ${x1 - 4} 62 L${x1 - 4} 100 Z`, '#1f1a22', { s: false });
  })();
  const sleepers = Array.from({ length: 19 }, (_, i) => R(i * 8 + 1, R1 - 6, 4.5, R2 - R1 + 12, 0.8, '#7a5a40', { sw: 1.2 })).join('');
  const rail = (y: number) => R(-2, y - 1.2, 154, 2.4, 0, '#c9ccd6', { sw: 1.6 }) + L(`M-2 ${y - 0.4} H152`, '#ffffff', 1, { op: 0.7 });
  const pebbles = scatter(5, 90, (rr) => C(rr() * 150, PD + 2 + rr() * (148 - PD), 0.5 + rr() * 0.6, rr() > 0.5 ? '#8e8478' : '#b7ada0', { s: false }));
  const floor = fill('#a69c8f', FLOOR) + pebbles + sleepers + rail(R1) + rail(R2);
  const top = fill('#cfd3d8', [0, 0, 150, PD]) + Array.from({ length: 13 }, (_, i) => L(`M${i * 11 + 11} 0 V${PD - 7}`, '#bfc4ca', 1.2)).join('') +
    L(`M0 ${PD - 7} H150`, '#bfc4ca', 1.2) + R(0, PD - 6, 150, 3.5, 0, '#ffd45c', { s: false }) + R(0, PD - 2.5, 150, 2.5, 0, '#e4e7ee', { s: false });
  const edge = faceY(PD, 0, R(0, -PH, 150, PH, 0, '#b9bec6', { s: false }) + R(0, -PH, 150, 6, 0, '#e4e7ee', { s: false }) + L(`M0 ${-PH + 6} H150`, '#9aa1aa', 1.2) +
    Array.from({ length: 10 }, (_, i) => L(`M${i * 15 + 7} ${-PH + 7} V0`, '#a3a9b2', 1.1)).join(''));
  const front = isoBox(0, 0, 150, PD, PH, '#cfd3d8', '#b9bec6', '#a3a9b2') + onFloorAt(PH, top) + edge;
  return room({ mat: '#e0a24a', left: '#f3e3c3', right: '#d6e6f2', floor: '#cfd3d8', leftDecor: left + tunnel, rightDecor: right, floorDecor: floor, front });
}

export const train: SceneDef = {
  id: 'train',
  name: 'Train Station',
  mat: '#e0a24a',
  background: trainBg,
  stickers: [
    char('tr-bear-conductor', 'Bear conductor', { sp: 'bear', body: 'uniform', hat: 'conductor', held: 'flag' }),
    char('tr-bunny-case', 'Bunny traveller', { sp: 'bunny', body: ['dress', '#7fb7dd'], hat: 'bow', held: 'suitcase' }),
    char('tr-cat-ticket', 'Cat with ticket', { sp: 'greycat', body: ['sweater', '#ff9fb2'], held: 'ticket' }),
    char('tr-dog-paper', 'Dog reading the news', { sp: 'dog', body: ['vest', '#5b6b7a'], face: 'glasses', held: 'newspaper' }),
    char('tr-sheep-coffee', 'Sheep with coffee', { sp: 'sheep', body: ['hoodie', '#5cc9a7'], held: 'coffee' }),
    char('tr-tiger-wave', 'Tiger backpacker', { sp: 'tiger', body: 'safari', hat: 'cap', pose: 'wave', legs: 'walk', mouth: 'open' }),
    char('tr-duck-balloon', 'Duck with balloon', { sp: 'duck', body: ['tee', '#ff8fb8'], held: 'balloon' }),
    char('tr-panda-map', 'Panda tourist', { sp: 'panda', body: ['hoodie', '#ffd45c'], neck: 'camera', held: 'map' }),
    char('tr-mouse-umbrella', 'Mouse with umbrella', { sp: 'mouse', body: ['coat', '#5cc9a7'], held: 'umbrella' }),
    char('tr-pig-gift', 'Pig with a gift', { sp: 'pig', body: ['sweater', '#c9b3ff'], held: 'gift', eyes: 'happy' }),
    obj('tr-engine', 'Steam engine', engine(), [-120, -200, 240, 240], 1.0),
    obj('tr-carriage', 'Carriage', carriage(), [-120, -200, 240, 240], 1.0),
    obj('tr-bench', 'Station bench', stationBench(), [-120, -200, 240, 240], 0.9),
    obj('tr-clock', 'Station clock', clockPost(), [20, 0, 80, 232], 0.6),
    obj('tr-cart', 'Luggage cart', luggageCart(), [-120, -200, 240, 240], 0.9),
  ],
};
