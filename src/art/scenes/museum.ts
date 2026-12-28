import { char, obj } from '../animals/base';
import { faceX, fp, isoBox, onFloor, pit, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, tiles, windowFrame } from '../objects/common';
import { C, E, G, L, P, R, sparkle, star, tube } from '../svg';
import { blkC, cyl, disc, ip, line, onT, stand } from '../objects/isoprop';
import type { SceneDef } from '../types';

const BONE = '#fff8e6';

const skeleton = () =>
  blkC(0, 0, 44, 14, 12, '#8b5a3c', '#7a4c30', '#6e4428') + G(R(110, 120, 8, 30, 2, '#9aa6b2') +
  tube('M70 116 Q30 126 8 100', BONE, 9) + [20, 34, 48].map((x) => L(`M${x} ${110 - (x - 8) * 0.25} l-2 -6`, '#3b2f2f', 1.5)).join('') +
  tube('M84 116 L80 150 M120 116 L126 150', BONE, 8) + E(76, 152, 10, 4, BONE) + E(130, 152, 10, 4, BONE) +
  tube('M70 110 Q110 92 140 100', BONE, 8) +
  [80, 92, 104, 116, 128].map((x) => tube(`M${x} ${106 - (x - 80) * 0.1} Q${x + 4} 124 ${x} 132`, BONE, 4)).join('') +
  tube('M140 100 Q156 76 160 54', BONE, 8) + tube('M150 90 l12 8 M146 82 l12 4', BONE, 4) +
  P('M146 48 Q150 26 176 26 Q200 28 202 44 L200 56 Q186 62 170 58 L166 66 Q152 64 146 48 Z', BONE) +
  C(176, 38, 5, '#3b2f2f', { s: false }) + L('M170 52 L198 50 M176 50 v4 M184 50 v4 M192 50 v4', '#3b2f2f', 1.6) +
  E(186, 40, 3, 2, '#ff9d9d', { s: false, op: 0.6 }), 'translate(-105 -162)');

const displayCase = () =>
  blkC(0, 0, 24, 24, 34, '#c98f55', '#b5743f', '#a5713f') + disc(0, 0, 34, 7, '#d9534f') +
  E(...ip(0, 0, 54), 14, 18, '#c8f0e0') + C(...ip(-2, 0, 60), 4, '#7fd3b0', { s: false }) + C(...ip(2, 1, 48), 5, '#7fd3b0', { s: false }) +
  blkC(0, 0, 22, 22, 46, '#e6f6ff', '#d6eef8', '#c6e4f2', 34, { fo: 0.35 }) +
  onT(80, -11, -11, 11, 11, 'none', { s: '#c98f55', sw: 4 }) +
  line([ip(-10, 11, 44), ip(-6, 11, 70)], '#ffffff', 3) + sparkle(48, -120, 6, '#ffe066');

const vase = () =>
  blkC(0, 0, 18, 18, 56, '#f6ead3', '#e6d3b3', '#d9c29b') + blkC(0, 0, 21, 21, 6, '#e6d3b3', undefined, undefined, 50) +
  stand(0, 0, 56, G(P('M44 74 Q30 50 46 34 L44 20 L76 20 L74 34 Q90 50 76 74 Z', '#5b8fd6') + L('M40 50 H80', '#ffd45c', 3) +
    P('M48 60 l6 -6 l6 6 l6 -6 l6 6', 'none', { s: '#ffffff', sw: 1.8 }) + E(60, 20, 16, 6, '#3f6fb6'), 'translate(-60 -74)'));

const ropeBarrier = () => {
  const post = (x: number) => disc(x, 0, 0, 4.4, '#ffd45c') + cyl(x, 0, 1.3, 0, 54, '#ffd45c') + C(...ip(x, 0, 58), 6, '#ffd45c');
  const [a, b] = ip(-18, 0, 50), [c, d] = ip(18, 0, 50);
  const rope = `M${a} ${b} Q${(a + c) / 2} ${(b + d) / 2 + 40} ${c} ${d}`;
  return post(-18) + P(rope, 'none', { sw: 11 }) + P(rope, 'none', { s: '#d9534f', sw: 7 }) + post(18);
};

const bench = () =>
  blkC(-20, 0, 3, 9, 30, '#5b6b7a') + blkC(20, 0, 3, 9, 30, '#5b6b7a') + blkC(0, 0, 46, 11, 6, '#c98f55', '#b5743f', '#a5713f', 30) +
  line([ip(-22, 0, 36), ip(22, 0, 36)], '#a5713f', 1.4);

const eggDome = () =>
  E(0, -4, 26, 8, '#c98f55') + E(0, -24, 14, 18, '#c8f0e0') + C(-5, -30, 3.4, '#7fd3b0', { s: false }) + C(5, -20, 4, '#7fd3b0', { s: false }) +
    P('M-24 -4 Q-26 -58 0 -60 Q26 -58 24 -4 Z', '#e6f6ff', { fo: 0.45 }) + L('M-16 -14 Q-17 -42 -4 -50', '#ffffff', 3);
const ammonite = () =>
  blkC(0, 0, 8, 5, 6, '#8b5a3c') + C(0, -26, 20, '#e6d3b3') +
    P('M0 -26 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -12 -12 a16 16 0 1 1 16 16', 'none', { s: '#a5713f', sw: 2 });
const bucket = () =>
  P('M-10 -18 L10 -18 L8 0 L-8 0 Z', '#ffd45c') + E(0, -18, 10, 3.4, '#c9a46a', { sw: 1.6 }) + L('M-9 -18 Q0 -34 9 -18', '#5b6b7a', 1.8) +
  L('M14 -2 L28 -26', '#c98f55', 3) + R(24, -34, 8, 10, 2, '#ffe3d0', { sw: 1.4, t: 'rotate(30 28 -29)' });

function museumBg() {
  const left = fill('#f6ead3', LEFT) + R(-50, 84, 150, 16, 0, '#e6d3b3', { s: false }) + L('M-50 84 H100', '#c9a46a', 2) + L('M-50 10 H100', '#e6d3b3', 3) +
    picture(-40, 22, 30, 36, R(-40, 22, 30, 36, 0, '#ffe3d0', { s: false }) + P('M-40 58 L-31 36 L-25 34 L-19 36 L-10 58 Z', '#a5713f', { s: false }) + P('M-29 35 L-25 44 L-21 35 Z', '#ff9f43', { s: false }) + C(-27, 29, 3, '#c9b3ff', { s: false, op: 0.8 }) + C(-22, 26, 2.2, '#c9b3ff', { s: false, op: 0.7 }) + P('M-40 58 Q-30 52 -20 56 Q-14 58 -10 54 L-10 58 Z', '#7cc96a', { s: false }), '#c98f55') +
    picture(10, 24, 24, 30, P('M12 50 L20 34 L26 42 L30 36 L34 50 Z', '#7cc96a', { s: false }) + C(28, 30, 3, '#ffd45c', { s: false }), '#c98f55') +
    picture(44, 18, 44, 40, R(44, 18, 44, 40, 0, '#bfe8dc', { s: false }) + P('M50 52 Q56 40 64 44 Q64 30 72 26 L78 28 Q72 34 72 46 Q80 46 82 52 Z', '#6fcfb5', { sw: 1.2 }) + C(75, 29, 0.8, '#3b2f2f', { s: false }), '#ffd45c');
  const right = fill('#e6d3b3', RIGHT) + R(0, 84, 150, 16, 0, '#d9c29b', { s: false }) + L('M0 84 H150', '#c9a46a', 2) + L('M0 10 H150', '#d9c29b', 3) +
    windowFrame(102, 22, 34, 40, '#ffffff', '#bfe6ff') + R(100, 62, 38, 4, 1.5, '#c98f55', { sw: 1.4 }) +
    P('M58 100 L58 52 Q72 34 86 52 L86 100 Z', '#a5713f', { sw: 2 }) + P('M62 100 L62 54 Q72 40 82 54 L82 100 Z', '#f6ead3', { sw: 1.2 }) +
    R(10, 26, 36, 30, 2, '#8b5a3c', { sw: 2 }) + R(12, 28, 32, 26, 1, '#c9b49a', { s: false }) +
    L('M16 46 Q22 36 30 40 Q36 44 40 34', BONE, 2.6) + C(40, 33, 2, BONE, { sw: 1 }) + star(28, 16, 3, '#ffd45c', { sw: 1 });
  // red carpet leads in from the doorway
  const foot = (x: number, y: number, a: number) =>
    G(E(0, 0, 2.4, 3, '#d9c7aa', { s: false }) + [-2, 0, 2].map((dx) => E(dx * 1.1, -4 + Math.abs(dx) * 0.4, 0.9, 1.8, '#d9c7aa', { s: false, t: `rotate(${dx * 12} ${dx * 1.1} ${-4 + Math.abs(dx) * 0.4})` })).join(''), `translate(${x} ${y}) rotate(${a})`);
  const floor = tiles('#efe6d8', '#e6d9c6', 12.5) + R(61, 0, 22, 150, 0, '#d9534f', { s: false, op: 0.85 }) + L('M63 0 V150 M81 0 V150', '#ffd45c', 1.4) +
    [[116, 146], [124, 136]].map(([x, y], i) => foot(x, y, 180 + (i % 2 ? 10 : -10))).join('');
  const plinth = (x: number, y: number, h = 56) => isoBox(x - 1.5, y - 1.5, 23, 23, 6, '#d9c29b', '#c9a46a', '#b8935a') + isoBox(x, y, 20, 20, h, '#f6ead3', '#e6d3b3', '#d9c29b');
  // excavation pit with a fossil half-uncovered, strata on the walls and a ladder down
  const PX = 94, PY = 50, PW = 50, PDp = 62, DEPTH = 70;
  const strata = (len: number) =>
    [[12, '#d9b88a'], [28, '#c9a46a'], [44, '#b8935a'], [58, '#a5814f']].map(([y, c]) => R(0, y as number, len, 12, 0, c as string, { s: false })).join('') +
    L(`M0 12 H${len} M0 28 H${len} M0 44 H${len} M0 58 H${len}`, '#8e6f45', 1, { op: 0.6 });
  const fossil = G(
    tube('M8 36 Q4 42 6 52', BONE, 2.6) + tube('M8 36 Q16 30 26 30 Q34 30 40 26', BONE, 3.4) +
    [14, 18, 22, 26, 30].map((u) => tube(`M${u} 30.5 q-3 -4 -2 -8 M${u} 30.5 q-3 4 -2 8`, BONE, 2)).join('') +
    tube('M12 33 l-2 6 M30 30 l2 6', BONE, 2.2) +
    P('M39 27 Q38 20 44 19 Q50 20 50 25 Q48 29 39 27 Z', BONE, { sw: 1.4 }) + C(45, 23, 1, '#3b2f2f', { s: false }) +
    [[6, 10], [20, 12], [12, 22], [38, 44], [26, 48]].map(([x, y]) => C(x, y, 1.4, '#c9a46a', { s: false })).join('') +
    [[36, 50], [42, 42]].map(([x, y], i) => foot(x, y, 200 + i * 10)).join(''),
    `translate(${PX} ${PY})`);
  const digPit = pit('mus-pit', PX, PY, PW, PDp, DEPTH, {
    bottom: '#e9c79a', wall: '#d9b88a',
    floorDecor: fossil,
    wallY: strata(PW) + C(34, 36, 2.6, BONE, { sw: 1 }),
    wallX: strata(PDp),
  });
  const ladder = faceX(PX + 0.6, PY, L(`M8 ${DEPTH} L12 -34 M16 ${DEPTH} L20 -34`, '#8b5a3c', 3) +
    Array.from({ length: 9 }, (_, i) => { const t = (i + 0.5) / 9; const y = DEPTH - t * (DEPTH + 34); return L(`M${8 + 4 * t} ${y} H${16 + 4 * t}`, '#8b5a3c', 2.2); }).join(''));
  const stake = (x: number, y: number) => { const [sx, sy] = fp(x, y); return { p: [sx, sy - 30] as [number, number], svg: R(sx - 2.5, sy - 34, 5, 34, 1.5, '#c98f55', { sw: 1.4 }) }; };
  const ring = [stake(PX - 3, PY - 3), stake(PX + PW + 3, PY - 3), stake(PX + PW + 3, PY + PDp + 3), stake(PX - 3, PY + PDp + 3)];
  const rope = (a: number, b: number) => { const [p, q] = [ring[a].p, ring[b].p]; return L(`M${p[0]} ${p[1]} Q${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2 + 10} ${q[0]} ${q[1]}`, '#d9534f', 2.4); };
  const dig = ring[0].svg + ring[1].svg + rope(0, 1) + rope(0, 3) + digPit + ladder + ring[3].svg + ring[2].svg + rope(1, 2) + rope(3, 2) +
    onFloor(L(`M${PX} ${PY + 18} H${PX + PW} M${PX} ${PY + 36} H${PX + PW} M${PX + 15} ${PY} V${PY + PDp} M${PX + 30} ${PY} V${PY + PDp}`, '#fff8ee', 1, { op: 0.8 }));
  const front = dig + plinth(6, 22) + plinth(6, 98);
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
    obj('mus-skeleton', 'Dino skeleton', skeleton(), [-120, -200, 240, 240], 1.0),
    obj('mus-case', 'Egg display', displayCase(), [-120, -200, 240, 240], 0.9),
    obj('mus-vase', 'Ancient vase', vase(), [-120, -200, 240, 240], 0.8),
    obj('mus-rope', 'Rope barrier', ropeBarrier(), [-120, -200, 240, 240], 0.9),
    obj('mus-eggdome', 'Dino egg', eggDome(), [-26, -62, 52, 70], 0.9),
    obj('mus-ammonite', 'Ammonite fossil', ammonite(), [-22, -48, 44, 50], 0.9),
    obj('mus-bucket', 'Dig bucket and brush', bucket(), [-12, -38, 46, 40], 1.1),
    obj('mus-bench', 'Bench', bench(), [-120, -200, 240, 240], 0.9),
  ],
};
