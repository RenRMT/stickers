// Prop stickers of the player's own room.

import { blk, blkC, disc, ip, onL, poly, stand } from '../isoprop';
import { shade, star } from '../../svg';
import { C, CREAM, E, G, L, OUT, P, R, clip, dots, eye, tube } from './parts';

const WOOD = '#d8a877';
const NO = { s: false } as const;

/** Bed with the headboard at the back left. */
export const bed = () => {
  const stars = [[2, -6], [9, 5], [15, -7], [4, 8], [17, 3]].map(([x, y]) => {
    const [sx, sy] = ip(x, y, 36);
    return G(star(0, 0, 7, '#fff3c4', NO), `translate(${sx} ${sy}) scale(1 0.62)`);
  }).join('');
  return blk(-24, -13, 3, 26, 74, WOOD) + blk(-21, -13, 42, 26, 12, WOOD, undefined, undefined, 4) +
    blk(-21, -12.4, 42, 24.8, 14, '#fffaf2', '#efe6dc', '#e2d8cd', 16) +
    blk(-19.5, -9.5, 9, 19, 7, '#ffffff', '#eee8f6', '#e3dcef', 30) +
    blk(-7, -13.4, 28.2, 26.8, 18, '#a9b8f2', '#96a5e2', '#8593d2', 18) + blk(-10, -13.4, 4, 26.8, 19, '#fff3dc', '#f3e3c6', '#e7d5b5', 18) +
    stars + blk(21, -13, 2.6, 26, 42, WOOD);
};

export const bedsideLamp = () =>
  blkC(0, 0, 17, 17, 40, WOOD) + onL(8.5, -6.5, 6.5, 8, 32, shade(WOOD, 0.12), { sw: 1.8 }) + stand(0, 8.5, 20, C(0, 0, 3, '#fde17f', { sw: 1.6 })) +
  stand(0, 0, 40, E(0, 0, 17, 8, '#f797b6') + R(-3.5, -26, 7, 26, 2, '#fbd677') +
    P('M-17 -62 L17 -62 L29 -24 Q0 -13 -29 -24 Z', '#fff1b8') + E(0, -62, 17, 6, '#fffbe6') + L('M-24 -31 Q0 -21 24 -31', '#f5cf72', 3));

export const teddy = () =>
  dots([[34, 24, 14], [86, 24, 14]], '#c98f63') + dots([[34, 25, 7], [86, 25, 7]], '#f2cfa8', NO) +
  E(60, 98, 33, 34, '#c98f63') + E(60, 101, 20, 22, '#f2cfa8', NO) +
  E(28, 88, 11, 18, '#c98f63', { t: 'rotate(32 28 88)' }) + E(92, 88, 11, 18, '#c98f63', { t: 'rotate(-32 92 88)' }) +
  C(34, 124, 15, '#c98f63') + C(86, 124, 15, '#c98f63') + C(34, 125, 8, '#f2cfa8', NO) + C(86, 125, 8, '#f2cfa8', NO) +
  E(60, 44, 39, 34, '#c98f63') + E(60, 55, 17, 13, '#f2cfa8', NO) + eye(43, 44, 1.15) + eye(77, 44, 1.15) +
  E(60, 50, 5, 3.6, OUT, NO) + L('M60 53 V57 M53 58 Q56.5 62 60 57 Q63.5 62 67 58', OUT, 2.4) +
  dots([[34, 56, 5], [86, 56, 5]], '#ee958e', { s: false, op: 0.5 }) +
  P('M60 78 L44 69 Q40 78 44 88 Z M60 78 L76 69 Q80 78 76 88 Z', '#cb5d56') + C(60, 78, 5, '#ee7773');

export const bookshelf = () => {
  const Y = 5, colours = ['#ee7773', '#86b7d7', '#fbd677', '#9ccf8a', '#cab4fd', '#f9b886', '#f797b6'];
  const shelf = (z: number, seed: number) => {
    let s = onL(Y, -15.5, 15.5, z, z + 40, shade(WOOD, -0.38), { sw: 1.6 });
    for (let x = -14.5, i = seed; x < 12 - (seed % 3) * 4; i++) {
      const w = 3 + ((i * 5) % 3) * 0.7, h = 25 + ((i * 7) % 4) * 3;
      s += onL(Y, x, x + w, z + 1, z + h, colours[i % 7], { sw: 1.8 }) + onL(Y, x, x + w, z + h - 9, z + h - 6, '#fff3dc', NO);
      x += w;
    }
    return s;
  };
  return blk(-18, -5, 36, 10, 148, WOOD) + shelf(8, 1) + shelf(54, 5) + shelf(100, 3) +
    stand(11, Y, 56, C(0, -10, 10, '#7fc6e0') + P('M-7 -14 Q0 -20 3 -12 Q-2 -6 -7 -10 Z', '#9ccf8a', NO) + L('M-6 1 H6', OUT, 3)) +
    stand(9, 0, 148, dots([[-8, -8, 8], [8, -8, 8], [0, -15, 8]], '#9ccf8a') + P('M-10 -8 H10 L7 8 H-7 Z', '#ee7773'));
};

export const beanbag = () =>
  P('M4 74 C-2 48 18 38 28 20 C36 4 74 0 84 18 C94 38 122 46 118 76 C115 102 8 104 4 74 Z', '#ffad8f', { sw: 3 }) +
  P('M28 40 C44 60 82 58 94 36 C108 50 110 68 90 74 C64 82 34 80 20 68 C12 60 20 48 28 40 Z', '#ffc4a8', NO) +
  L('M31 22 C44 32 70 32 82 19 M14 80 C40 92 84 92 108 79 M58 30 C54 44 54 54 59 66', '#e08a6c', 2.6) + C(57, 12, 5, '#fbd677');

export const toyChest = () => {
  const z = 38, x = 16, y = 10;
  return poly([ip(-x, -y, z), ip(x, -y, z), ip(x, -y - 5, z + 40), ip(-x, -y - 5, z + 40)], '#8fd0b8') +
    poly([ip(-x, -y, z), ip(x, -y, z), ip(x, y, z), ip(-x, y, z)], '#7a5a44') +
    stand(-6, -4, z, C(0, -10, 17, '#ee7773') + P('M-16 -14 Q0 -4 16 -14 Q17 -8 15 -3 Q0 6 -15 -3 Q-17 -8 -16 -14 Z', '#fff8ec', { sw: 1.8 })) +
    stand(8, -4, z, star(0, -16, 18, '#fbd677', { s: OUT, sw: 2.5 })) + stand(0, 3, z, R(-10, -14, 20, 20, 4, '#86b7d7')) +
    poly([ip(-x, y, 0), ip(x, y, 0), ip(x, y, z), ip(-x, y, z)], '#7cc4aa') + poly([ip(x, -y, 0), ip(x, y, 0), ip(x, y, z), ip(x, -y, z)], '#66ad94') +
    stand(0, y, 19, G(star(0, 0, 13, '#fff3c4', { s: OUT, sw: 2 }), 'skewY(30)'));
};

export const desk = () =>
  blk(-20, -10, 3, 20, 48, WOOD) + blk(9, -10, 11, 20, 48, WOOD) +
  [8, 28].map((z) => onL(10, 10.5, 18.5, z, z + 15, shade(WOOD, 0.14), { sw: 1.8 }) + stand(14.5, 10, z + 7, C(0, 0, 2.4, '#fde17f', { sw: 1.4 }))).join('') +
  blk(-22, -11, 44, 22, 6, shade(WOOD, 0.1), undefined, undefined, 48) +
  poly([ip(-9, -5, 54), ip(6, -5, 54), ip(6, 7, 54), ip(-9, 7, 54)], '#ffffff', { sw: 1.8 }) +
  G(E(-4, 0, 11, 7, '#fbd677', NO) + L('M-16 7 Q-2 13 12 5', '#9ccf8a', 3), `translate(${ip(-1, 1, 54).join(' ')})`) +
  stand(14, -5, 54, L('M-5 -8 L-9 -32', '#ee7773', 5) + L('M0 -8 L1 -37', '#86b7d7', 5) + L('M5 -8 L10 -30', '#9ccf8a', 5) + P('M-11 -18 H11 L9 3 Q0 7 -9 3 Z', '#cab4fd'));

export const rug = () =>
  disc(0, 0, 0, 24, '#f7a8bd', { sw: 3 }) + disc(0, 0, 0, 19, '#fff3dc', NO) + disc(0, 0, 0, 14.5, '#fbd677', NO) + disc(0, 0, 0, 10, '#9fd8c4', NO) +
  G(star(0, 0, 24, '#ffffff', NO), 'scale(1 0.58)');

export const buildingBlocks = () => {
  const cube = (x: number, y: number, z: number, c: string, mark: string) => blkC(x, y, 13, 13, 42, c, undefined, undefined, z) + stand(x, y + 6.5, z + 21, G(mark, 'skewY(30)'));
  return cube(8, -8, 0, '#86b7d7', C(0, 0, 9, '#fff8ec', NO)) + cube(-8, 8, 0, '#fbd677', R(-8, -8, 16, 16, 3, '#fff8ec', NO)) +
    cube(9, 9, 0, '#9ccf8a', P('M0 -10 L10 8 H-10 Z', '#fff8ec', NO)) + cube(1, 1, 42, '#ee7773', star(0, 0, 11, '#fff8ec', NO));
};

export const cactus = () =>
  L('M38 78 H22 Q14 78 14 66 V54', OUT, 23) + L('M38 78 H22 Q14 78 14 66 V54', '#8fcb94', 17) +
  L('M80 66 H94 Q102 66 102 56 V44', OUT, 23) + L('M80 66 H94 Q102 66 102 56 V44', '#8fcb94', 17) +
  R(34, 10, 50, 100, 25, '#9ccf8a', { sw: 3 }) + L('M44 26 V36 M59 20 V28 M74 26 V36 M44 84 V92 M74 84 V92', '#6fae72', 2.6) +
  eye(49, 56, 1) + eye(69, 56, 1) + L('M54 65 Q59 70 64 65', OUT, 2.6) + dots([[42, 65, 4.5], [76, 65, 4.5]], '#ee958e', { s: false, op: 0.55 }) +
  dots([[52, 10, 7], [66, 10, 7], [59, 3, 7], [59, 14, 7]], '#f797b6', { sw: 2 }) + C(59, 9, 4.5, '#fde17f', { sw: 1.6 }) +
  P('M28 104 H90 L83 142 Q59 150 35 142 Z', '#e8906b', { sw: 3 }) + R(24, 96, 70, 15, 5, '#f3a681', { sw: 3 });

// --- found in the star loft ---

/** Star with rounded points. */
const plump = (x: number, y: number, r: number, c: string) => star(x, y, r, c, { s: c, sw: r * 0.4 });

/** Box with soft corners: one outline around it, and pale lines for the edges inside. `id` must be unique in the whole app. */
function padded(id: string, x: number, y: number, w: number, d: number, z: number, h: number, c: string, sw: number, round = 9) {
  const z1 = z + h, near = ip(x + w, y + d, z1);
  const pts = [ip(x, y + d, z), ip(x + w, y + d, z), ip(x + w, y, z), ip(x + w, y, z1), ip(x, y, z1), ip(x, y + d, z1)];
  const shape = pts.map((p, i) => {
    const cut = (q: number[]) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(round, l * 0.45) / l; return `${(p[0] + (q[0] - p[0]) * k).toFixed(1)} ${(p[1] + (q[1] - p[1]) * k).toFixed(1)}`; };
    return `${i ? 'L' : 'M'}${cut(pts[(i + 5) % 6])} Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${cut(pts[(i + 1) % 6])}`;
  }).join(' ') + ' Z';
  const to = (i: number) => `M${near.join(' ')} L${pts[i].join(' ')}`;
  return clip(id, P(shape, '#000'), blk(x, y, w, d, h, c, shade(c, -0.08), shade(c, -0.18), z, NO) + L(`${to(1)} ${to(3)} ${to(5)}`, shade(c, 0.35), 2)) + P(shape, 'none', { sw });
}

export const telescope = () => {
  const o = { sw: 3.6 };
  return tube('M60 96 V160 M58 96 L26 168 M62 96 L94 168', '#dcb58b', 8, 3.6) + tube('M44 134 H76', '#c89c71', 5, 3.2) +
    G(R(-62, -11, 20, 22, 7, '#8a6a5c', o) + R(-48, -16, 58, 32, 10, '#8fb0d6', o) + R(0, -22, 58, 44, 12, '#a9c5e2', o) + R(-8, -20, 13, 40, 6, '#f3cd7a', o) +
      R(50, -27, 15, 54, 7, '#f3cd7a', o) + plump(29, 2, 9, '#fff3dc') + L('M12 -13 H40', '#dcebf6', 4) + L('M-38 9 H-16', '#7596bf', 2.6), 'translate(60 72) rotate(-32)') +
    C(60, 94, 10, '#f3cd7a', o);
};

export const playTent = () => {
  const o = { sw: 3 }, body = 'M-15 -188 Q0 -194 15 -188 C34 -118 64 -50 97 -4 Q101 5 92 10 Q0 42 -92 10 Q-101 5 -97 -4 C-64 -50 -34 -118 -15 -188 Z';
  const door = 'M0 -132 C-12 -86 -28 -30 -44 22 Q0 31 44 22 C28 -30 12 -86 0 -132 Z';
  const scallops = 'M-100 -20 Q-92 -6 -82 -12 Q-74 4 -62 -4 Q-52 10 -40 2 Q-20 12 0 4 Q20 12 40 2 Q52 10 62 -4 Q74 4 82 -12 Q92 -6 100 -20 L100 40 H-100 Z';
  return tube('M-9 -184 L-24 -214 M9 -184 L24 -214 M0 -186 V-220', '#dcb58b', 8, 3) +
    clip('prop-room-tent', P(body, '#000'), P(body, '#b9c3f0', NO) + P('M15 -190 C36 -118 66 -50 100 -4 L98 30 L46 40 C32 -40 20 -110 6 -190 Z', '#a5b0e3', NO) +
      plump(-40, -48, 7, '#fff3c4') + plump(-66, -26, 5.5, '#fff3c4') + plump(-19, -112, 5, '#fff3c4') + plump(56, -30, 7, '#fff3c4') + plump(28, -98, 5, '#fff3c4') +
      P(scallops, CREAM, { s: '#8592cc', sw: 2.4 })) + P(body, 'none', o) +
    P(door, '#8d7b98', o) + E(0, 17, 36, 9, '#f7afc2', { sw: 2.4 }) + E(0, 13, 24, 5, '#fbd0dc', NO) +
    // flaps tied to the sides
    P('M0 -134 C-10 -92 -20 -56 -34 -30 Q-50 -10 -58 18 Q-49 26 -39 23 C-34 0 -28 -18 -25 -30 C-14 -62 -4 -92 0 -134 Z', CREAM, o) +
    P('M0 -134 C10 -92 20 -56 34 -30 Q50 -10 58 18 Q49 26 39 23 C34 0 28 -18 25 -30 C14 -62 4 -92 0 -134 Z', '#f3e6d6', o) +
    tube('M-36 -27 L-25 -24 M36 -27 L25 -24', '#f7afc2', 6, 2.4) +
    P('M-19 -182 Q0 -174 19 -182 L22 -170 Q0 -161 -22 -170 Z', '#f7afc2', o);
};

export const starCushions = () => {
  const o = { sw: 3.6 };
  return P('M12 98 Q8 84 22 84 Q60 78 98 84 Q112 84 108 98 Q112 112 108 124 Q112 138 96 136 Q60 142 24 136 Q8 138 12 124 Q8 112 12 98 Z', '#a9b8f2', o) +
    L('M24 126 Q60 132 96 126', '#8593d2', 2.6, { op: 0.9 }) + L('M22 94 Q28 91 36 91', '#d3dbfa', 4) +
    E(60, 80, 46, 19, '#f7afc2', o) + L('M20 84 Q60 104 100 84', '#d98aa0', 2.6) + L('M26 74 Q30 68 38 66', '#fcd9e2', 4) +
    P('M60 5 Q66 5 70 16 L74 25 L89 26 Q101 27 99 34 Q98 38 90 44 L82 51 L86 64 Q88 75 81 77 Q77 78 69 72 L60 67 L51 72 Q43 78 39 77 Q32 75 34 64 L38 51 L30 44 Q22 38 21 34 Q19 27 31 26 L46 25 L50 16 Q54 5 60 5 Z', '#fddb8b', o) +
    L('M60 17 L55 29 M29 33 L41 36 M91 33 L79 36 M43 66 L48 56 M77 66 L72 56', '#d9ab55', 2.6) + C(60, 43, 4.5, '#f4b978', { sw: 2.6 });
};

export const toyRocket = () => {
  const o = { sw: 3.6 };
  return P('M42 122 Q46 142 60 154 Q74 142 78 122 Z', '#f4a45e', o) + P('M51 122 Q53 134 60 142 Q67 134 69 122 Z', '#ffdc8a', NO) +
    P('M32 82 Q6 92 8 126 Q9 134 17 128 Q28 118 42 118 Z M88 82 Q114 92 112 126 Q111 134 103 128 Q92 118 78 118 Z', '#8fc4b0', o) +
    clip('prop-room-rocket', P('M60 6 C84 24 94 52 91 82 Q89 108 79 122 H41 Q31 108 29 82 C26 52 36 24 60 6 Z', '#000'),
      R(20, 0, 80, 130, 0, '#fff3dc', NO) + P('M74 0 H100 V130 H66 Q86 70 74 0 Z', '#f0dfc3', NO) + P('M20 0 H100 V42 Q60 54 20 42 Z', '#f2a3ae', NO) + P('M20 106 Q60 116 100 106 V130 H20 Z', '#f2a3ae', NO)) +
    P('M60 6 C84 24 94 52 91 82 Q89 108 79 122 H41 Q31 108 29 82 C26 52 36 24 60 6 Z', 'none', o) +
    C(60, 72, 16, '#a9dbe6', o) + L('M51 70 Q53 62 60 61', '#ffffff', 4) + L('M45 26 Q49 20 54 16', '#fbd0d3', 4) + R(54, 97, 12, 27, 6, '#8fc4b0', o);
};

export const toyPlanet = () => {
  const o = { sw: 3.8 }, tilt = 'translate(60 62) rotate(-24)';
  const ring = tube('M-58 0 A58 17 0 0 0 58 0 A58 17 0 0 0 -58 0 Z', '#fddb8b', 8, 3.8);
  return G(ring, tilt) + tube('M60 104 V130', '#c89c71', 9, 3.8) + P('M30 146 Q30 128 60 128 Q90 128 90 146 Q60 154 30 146 Z', '#dcb58b', o) + L('M42 140 Q50 135 60 135', '#f0d3ae', 3.4) +
    clip('prop-room-planet', C(60, 62, 42, '#000'), C(60, 62, 42, '#c9b3e6', NO) + P('M10 34 Q50 52 110 20 V34 Q56 66 10 50 Z', '#dccbf1', NO) + P('M14 88 Q60 104 108 66 V112 H14 Z', '#b39ad6', NO) + C(74, 86, 6, '#a48aca', NO) + C(42, 46, 4.5, '#b39ad6', NO)) +
    C(60, 62, 42, 'none', o) + G(clip('prop-room-ring', R(-70, 0, 140, 40, 0, '#000'), ring), tilt) + L('M34 36 Q40 28 50 25', '#f1e8fa', 4.2);
};

export const deskChair = () => {
  const leg = (x: number, y: number) => tube(`M${ip(x, y, 34).map((v) => v.toFixed(1)).join(' ')} L${ip(x, y, 2).map((v) => v.toFixed(1)).join(' ')}`, WOOD, 9, 2.8);
  return leg(-7, -6) + leg(7, -6) + padded('prop-room-chair-back', -9, -9, 18, 3, 38, 68, WOOD, 2.8, 12) +
    stand(0, -6, 78, G(plump(0, 0, 11, '#fff3c4'), 'skewY(30) scale(0.87 1)')) +
    leg(-7, 7) + leg(7, 7) + padded('prop-room-chair-seat', -9, -6, 18, 15, 32, 9, WOOD, 2.8, 8) + padded('prop-room-chair-cushion', -8, -5, 16, 13, 41, 10, '#f7afc2', 2.8, 11);
};

/** Bonus: a moon that glows in the dark. */
export const moonLight = () =>
  star(98, 30, 12, '#fddb8b', { s: OUT, sw: 2.4 }) + star(104, 66, 8, '#fddb8b', { s: OUT, sw: 2 }) +
  P('M76 14 C36 4 8 32 10 66 C12 104 52 122 86 100 C58 98 44 80 46 56 C47 38 58 22 76 14 Z', '#ffe9a3', { sw: 3 }) +
  L('M22 60 Q26 65 31 61', OUT, 2.8) + L('M26 77 Q33 82 38 76', OUT, 2.6) + C(20, 72, 5, '#ee958e', { s: false, op: 0.55 }) +
  P('M14 44 C18 14 48 2 82 16 L98 -8 Q104 0 100 10 C84 32 40 26 14 44 Z', '#a9b8f2', { sw: 3 }) + L('M14 45 C32 31 58 28 77 25', '#fff8ec', 8) + C(99, -8, 8, '#fff8ec', { sw: 2.6 }) + E(56, 122, 34, 9, '#cab4fd', { sw: 3 });
