import { char, obj } from '../animals/base';
import { room, sprites } from '../iso';
import { LEFT, RIGHT, bush, fill, pottedPlant, windowFrame, type Box } from '../objects/common';
import { C, E, L, P, R, rng } from '../svg';
import type { SceneDef } from '../types';

const engine = () =>
  R(150, 20, 64, 90, 8, '#d94f5c') + R(158, 30, 48, 30, 4, '#bfe6ff') + L('M182 30 V60', '#ffffff', 3) + R(144, 12, 76, 12, 4, '#3a3540') +
  R(40, 50, 112, 60, 28, '#3d7ac0') + L('M70 52 V108 M100 52 V108 M130 52 V108', '#2f5f99', 2) +
  R(56, 14, 22, 38, 4, '#3a3540') + R(50, 8, 34, 10, 4, '#3a3540') + C(40, 80, 20, '#ffd45c') + C(40, 80, 10, '#fff1b8', { sw: 1.6 }) +
  R(30, 110, 190, 12, 4, '#3a3540') + [76, 128, 178].map((x) => C(x, 124, 18, '#d94f5c') + C(x, 124, 6, '#ffd45c')).join('') + C(42, 128, 10, '#d94f5c') +
  L('M76 124 H178', '#c9ccd6', 5) + P('M14 122 L34 106 L34 122 Z', '#5b6b7a') +
  E(64, -2, 16, 10, '#ffffff', { sw: 2 }) + E(86, -14, 12, 8, '#ffffff', { sw: 2 }) + E(104, -22, 8, 5, '#ffffff', { sw: 2 });

const carriage = () =>
  R(10, 20, 200, 90, 12, '#5cc9a7') + R(4, 12, 212, 14, 6, '#3a3540') + [24, 72, 120, 168].map((x) => R(x, 36, 34, 30, 4, '#fff1b8')).join('') +
  L('M10 80 H210', '#3e9c80', 3) + R(10, 110, 200, 10, 4, '#3a3540') + [46, 174].map((x) => C(x, 124, 15, '#5b6b7a') + C(x, 124, 5, '#c9ccd6')).join('') +
  C(41, 52, 4, '#ff9d9d', { s: false, op: 0.7 });

const stationBench = () =>
  R(14, 10, 152, 34, 6, '#3d7ac0') + L('M20 22 H160 M20 34 H160', '#2f5f99', 2) + R(10, 50, 160, 12, 5, '#3d7ac0') +
  L('M24 44 V96 M156 44 V96', '#3a3540', 6) + L('M24 62 L36 96 M156 62 L144 96', '#3a3540', 4);

const clockPost = () =>
  R(54, 60, 12, 160, 4, '#3a3540') + E(60, 222, 24, 7, '#3a3540') +
  C(60, 40, 36, '#3a3540') + C(60, 40, 28, '#fff8ee', { sw: 2 }) + L('M60 40 V22 M60 40 L72 46', '#3b2f2f', 3.5) + C(60, 40, 3, '#d94f5c', { s: false }) +
  [0, 90, 180, 270].map((a) => C(60 + Math.cos((a * Math.PI) / 180) * 22, 40 + Math.sin((a * Math.PI) / 180) * 22, 2, '#3b2f2f', { s: false })).join('');

const luggageCart = () =>
  R(10, 90, 150, 12, 4, '#9aa6b2') + C(30, 112, 12, '#3a3540') + C(140, 112, 12, '#3a3540') + L('M160 96 L176 40', '#9aa6b2', 6) + L('M168 40 H186', '#3a3540', 6) +
  R(20, 46, 60, 44, 6, '#c98f55') + L('M20 64 H80', '#8b5a3c', 2) + R(42, 38, 16, 8, 3, 'none') +
  R(84, 30, 52, 60, 6, '#ff8fb8') + L('M96 30 V90 M124 30 V90', '#e86b98', 3) + R(100, 22, 20, 8, 3, 'none') +
  R(36, 14, 40, 32, 5, '#5cc9a7') + C(56, 30, 6, '#ffd45c', { sw: 1.4 });

function trainBg() {
  const r = rng(77);
  const bricks = (base: string, line: string, box: Box) => {
    const [x0, , x1] = box;
    let s = fill(base, box);
    for (let y = 4; y < 100; y += 6) for (let x = x0 + ((y / 6) % 2 ? 0 : 5); x < x1; x += 10) if (r() > 0.75) s += R(x, y, 9, 5, 0.6, line, { s: false, op: 0.5 });
    return s;
  };
  const arch = (x: number, w: number) =>
    P(`M${x} 80 L${x} 40 Q${x} 18 ${x + w * 0.35} 18 L${x + w * 0.65} 18 Q${x + w} 18 ${x + w} 40 L${x + w} 80 Z`, '#bfe6ff', { sw: 2 }) +
    P(`M${x} 70 Q${x + w * 0.4} 58 ${x + w * 0.65} 66 Q${x + w * 0.85} 72 ${x + w} 64 L${x + w} 80 L${x} 80 Z`, '#9ccf8a', { s: false }) +
    L(`M${x + w / 2} 18 V80 M${x} 48 H${x + w}`, '#ffffff', 3) +
    P(`M${x} 80 L${x} 40 Q${x} 18 ${x + w * 0.35} 18 L${x + w * 0.65} 18 Q${x + w} 18 ${x + w} 40 L${x + w} 80 Z`, 'none', { s: '#3d7ac0', sw: 5 });
  const left = bricks('#f3e3c3', '#e6cfa3', LEFT) + arch(-42, 40) +
    P('M14 80 L14 40 Q14 18 40 18 L60 18 Q86 18 86 40 L86 80 Z', '#bfe6ff', { sw: 2 }) +
    P('M14 70 Q40 58 60 66 Q76 72 86 64 L86 80 L14 80 Z', '#9ccf8a', { s: false }) + C(30, 60, 6, '#7cc96a', { s: false }) + C(70, 58, 5, '#5aa86f', { s: false }) +
    L('M50 18 V80 M14 48 H86', '#ffffff', 3) + P('M14 80 L14 40 Q14 18 40 18 L60 18 Q86 18 86 40 L86 80 Z', 'none', { s: '#3d7ac0', sw: 5 }) +
    R(-50, 84, 150, 16, 0, '#3d7ac0', { s: false }) + L('M-50 84 H100', '#2f5f99', 2) +
    C(50, 8, 6, '#fff8ee', { s: '#3a3540', sw: 3 }) + L('M50 8 V4.5 M50 8 l2.5 1.5', '#3b2f2f', 1.4);
  const right = bricks('#d6e6f2', '#c0d4e4', RIGHT) + R(104, 20, 30, 40, 2, '#ffffff', { sw: 2 }) + R(108, 24, 22, 14, 1, '#7fd3e6', { s: false }) + P('M108 52 L119 40 L130 52 Z', '#9ccf8a', { s: false }) + C(124, 30, 3, '#ffd45c', { s: false }) + R(10, 14, 48, 30, 2, '#2b2630', { sw: 2 }) +
    [20, 26, 32, 38].map((y) => L(`M14 ${y} h12 M30 ${y} h8 M42 ${y} h12`, '#ffd45c', 1.6)).join('') +
    R(66, 40, 24, 30, 2, '#c98f55', { sw: 2 }) + windowFrame(69, 44, 18, 14, '#ffffff', '#fff1b8', false) + R(64, 68, 28, 5, 1.5, '#8b5a3c', { sw: 1.4 }) +
    R(0, 84, 150, 16, 0, '#3d7ac0', { s: false }) + L('M0 84 H150', '#2f5f99', 2);
  const floor = fill('#cfd3d8', [0, 0, 150, 150]) + Array.from({ length: 13 }, (_, i) => L(`M${i * 11 + 11} 0 V118`, '#bfc4ca', 1.2)).join('') +
    R(0, 118, 150, 4, 0, '#ffd45c', { s: false }) + R(0, 124, 150, 26, 0, '#8b7a6a', { s: false }) +
    Array.from({ length: 19 }, (_, i) => R(i * 8, 130, 4, 18, 0, '#6b5a4a', { s: false })).join('') + L('M0 134 H150 M0 144 H150', '#9aa6b2', 2.4);
  const front = sprites([
    { x: 8, y: 14, svg: pottedPlant('#3d7ac0', '#7cc96a', 80) },
    { x: 72, y: 8, svg: bush(20, '#7cc96a') },
  ]);
  return room({ mat: '#e0a24a', left: '#f3e3c3', right: '#d6e6f2', floor: '#cfd3d8', leftDecor: left, rightDecor: right, floorDecor: floor, front });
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
    obj('tr-engine', 'Steam engine', engine(), [10, -32, 214, 172], 1.0),
    obj('tr-carriage', 'Carriage', carriage(), [0, 8, 220, 134], 0.95),
    obj('tr-bench', 'Station bench', stationBench(), [6, 6, 168, 92], 0.6),
    obj('tr-clock', 'Station clock', clockPost(), [20, 0, 80, 232], 0.6),
    obj('tr-cart', 'Luggage cart', luggageCart(), [6, 10, 184, 116], 0.65),
  ],
};
