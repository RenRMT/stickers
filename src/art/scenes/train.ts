import { char, obj } from '../animals/base';
import { faceY, isoBox, onFloorAt, room } from '../iso';
import { FLOOR, LEFT, RIGHT, fill, scatter, windowFrame, type Box } from '../objects/common';
import { C, L, P, R, rng } from '../svg';
import * as prop from '../objects/props/train';
import type { SceneDef } from '../types';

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
  return room({ left: '#f3e3c3', right: '#d6e6f2', floor: '#cfd3d8', leftDecor: left + tunnel, rightDecor: right, floorDecor: floor, front });
}

export const train: SceneDef = {
  id: 'train',
  name: 'Train Station',
  mat: '#e0a24a',
  background: trainBg,
  stickers: [
    char('tr-bear-conductor', 'Bear conductor', { sp: 'bear', body: 'uniform', hat: 'conductor', held: 'flag' }),
    char('tr-bunny-case', 'Bunny traveller', { sp: 'bunny', body: ['dress', '#86b7d7'], hat: 'bow', held: 'suitcase' }),
    char('tr-cat-ticket', 'Cat with ticket', { sp: 'greycat', body: ['sweater', '#fba4b2'], held: 'ticket' }),
    char('tr-dog-paper', 'Dog reading the news', { sp: 'dog', body: ['vest', '#85808a'], face: 'glasses', held: 'newspaper' }),
    char('tr-sheep-coffee', 'Sheep with coffee', { sp: 'sheep', body: ['hoodie', '#6bc5a5'], held: 'coffee' }),
    char('tr-tiger-wave', 'Tiger backpacker', { sp: 'tiger', body: 'safari', hat: 'cap', pose: 'wave', legs: 'walk', mouth: 'open' }),
    char('tr-duck-balloon', 'Duck with balloon', { sp: 'duck', body: ['tee', '#f797b6'], held: 'balloon' }),
    char('tr-panda-map', 'Panda tourist', { sp: 'panda', body: ['hoodie', '#fbd677'], neck: 'camera', held: 'map' }),
    char('tr-mouse-umbrella', 'Mouse with umbrella', { sp: 'mouse', body: ['coat', '#6bc5a5'], held: 'umbrella' }),
    char('tr-pig-gift', 'Pig with a gift', { sp: 'pig', body: ['sweater', '#cab4fd'], held: 'gift', eyes: 'happy' }),
    obj('tr-engine', 'Steam engine', prop.steamEngine(), [-205, -198, 416, 322], 1.0),
    obj('tr-carriage', 'Carriage', prop.carriage(), [-205, -192, 410, 298], 1.0),
    obj('tr-bench', 'Station bench', prop.stationBench(), [-125, -137, 253, 209], 0.9),
    obj('tr-clock', 'Station clock', prop.stationClock(), [16, -11, 88, 248], 0.6),
    obj('tr-cart', 'Luggage cart', prop.luggageCart(), [-141, -121, 306, 193], 0.9),
  ],
};
