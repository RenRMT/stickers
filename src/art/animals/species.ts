// Species, drawn in a 3/4 view facing the viewer's left.
// Head space: the cranium is an ellipse centred (62,48) rx 34 ry 30; snouts/beaks poke out to
// the left past it. Cranium + snout are unioned into one outlined silhouette.

import { C, E, L, P, R, scallop, tube, OUT } from '../svg';

export interface Species {
  fur: string;
  /** limb colour when no sleeves (defaults to fur) */
  limb?: string;
  belly?: string;
  feet?: string;
  /** behind the body (tails) */
  tail?: string;
  /** behind the head (ears, wool, spikes) */
  back?: string;
  /** extra silhouette path(s) merged with the cranium (snouts, eye bumps) */
  skull?: string[];
  /** replaces the cranium silhouette */
  cranium?: string;
  /** patches on the head under the face (muzzle colour, stripes, masks) */
  marks?: string;
  /** nose + mouth; omitted = default round-snout nose & mouth */
  snout?: string;
  /** where 'open' / 'o' mouths go */
  mouthAt?: [number, number];
  /** eye centres: far (left) then near (right) */
  eyes?: [number, number, number, number];
  eyeR?: number;
  /** drawn after the face (bangs, floppy near ear, tufts) */
  top?: string;
  blush?: string;
  /** robot etc: no default eyes/blush */
  noFace?: boolean;
}

/** SVG path for an ellipse, so it can join a silhouette union. */
export const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;

export const CRANIUM = ell(62, 48, 34, 30);
const SN_ROUND = ell(38, 60, 13, 10);
const SN_SHORT = ell(43, 60, 10, 8);
const SN_LONG = 'M54 50 Q36 50 20 60 Q34 71 54 70 Z';

/** One outlined silhouette from several overlapping shapes. */
export function union(paths: string[], fill: string) {
  return paths.map((d) => P(d, fill, { sw: 5 })).join('') + paths.map((d) => P(d, fill, { s: false })).join('');
}

// --- reusable features --------------------------------------------------------------

const roundEars = (fur: string, inner: string, rf = 10, rn = 11.5) =>
  C(45, 21, rf, fur) + E(45.5, 21, rf * 0.38, rf * 0.5, inner, { s: false }) +
  C(81, 20, rn, fur) + C(81, 20, rn * 0.5, inner, { s: false });

const pointEars = (fur: string, inner: string) =>
  P('M36 36 Q33 13 40 6 Q51 12 57 24 Z', fur) + P('M41 28 Q40 16 43 12 Q49 16 52 23 Z', inner, { s: false }) +
  P('M68 22 Q76 5 88 4 Q94 16 92 36 Z', fur) + P('M74 21 Q80 10 87 9 Q90 18 88 28 Z', inner, { s: false });

const shortNose = (c = OUT) => E(34, 58, 3, 2.3, c, { s: false });
const shortMouth = L('M34 60.5 V62.5 M34 62.5 Q36.5 65.5 40 63', OUT, 1.7);
const longNose = E(21.5, 59, 3.6, 3, OUT, { s: false }) + L('M24 64 Q30 67 36 65', OUT, 1.7);

const muzzle = (c: string) => E(36, 61.5, 10.5, 7.5, c, { s: false });
const shortMuzzle = (c: string) => E(42, 61, 8, 6, c, { s: false });

const STRIPE = '#7a3e1d';
const tigerStripes = L('M62 19 v7 M55 21 l2 5 M69 21 l-2 5', STRIPE, 2.6) + L('M96 42 l-8 2 M96.5 51 l-8 0', STRIPE, 2.6);
const catStripes = (c: string) => L('M58 20 l1 6 M64 19 v7 M70 20 l-1 6', c, 2.4) + L('M96 46 l-7 1', c, 2.4);

const bearLike = (fur: string, inner: string, muz: string): Species => ({
  fur,
  back: roundEars(fur, inner),
  skull: [SN_ROUND],
  marks: muzzle(muz),
  belly: muz,
});

const catLike = (fur: string, inner: string, stripes: string): Species => ({
  fur,
  back: pointEars(fur, inner),
  skull: [SN_SHORT],
  marks: catStripes(stripes),
  snout: shortNose('#f08ca0') + shortMouth + L('M38 62 l-9 -2 M38 64 l-9 2', OUT, 1, { op: 0.6 }),
  mouthAt: [37, 64],
  eyes: [43, 48, 61, 49],
  tail: tube('M74 120 Q100 122 96 96', fur, 7),
});

export const SPECIES: Record<string, Species> = {
  bear: bearLike('#e9a55f', '#f7d2a5', '#f8e2c4'),
  brownbear: bearLike('#b57a50', '#e4b98f', '#ecd0ae'),
  polar: bearLike('#fbfbfb', '#dfe8f2', '#eef3f8'),
  tiger: {
    fur: '#f59a4a',
    back: roundEars('#f59a4a', '#fff3e3', 9.5, 10.5),
    skull: [SN_ROUND],
    marks: muzzle('#fff6e8') + tigerStripes,
    tail: tube('M74 118 Q96 120 98 100', '#f59a4a', 8) + L('M90 118 l3 -6 M96 108 l-6 -1', STRIPE, 2.4),
    belly: '#fff6e8',
  },
  bunny: {
    fur: '#fff3d6',
    back:
      E(46, 6, 7, 21, '#fff3d6', { t: 'rotate(-14 46 6)' }) + E(46, 8, 3, 14, '#f7b6b6', { s: false, t: 'rotate(-14 46 8)' }) +
      E(72, 4, 8.5, 23, '#fff3d6', { t: 'rotate(10 72 4)' }) + E(72, 6, 4, 16, '#f7b6b6', { s: false, t: 'rotate(10 72 6)' }),
    skull: [SN_SHORT],
    snout: shortNose('#f08ca0') + shortMouth,
    mouthAt: [37, 64],
    eyes: [43, 48, 61, 49],
    belly: '#ffffff',
  },
  cat: catLike('#fbf6ee', '#f7c0c0', '#d9a066'),
  greycat: { ...catLike('#a9adb8', '#f2c3c9', '#6f7380'), marks: catStripes('#6f7380') + shortMuzzle('#eef0f4'), belly: '#eef0f4' },
  blackcat: { ...catLike('#4a4552', '#c98aa6', '#4a4552'), marks: '', blush: '#e58aa8' },
  sheep: {
    fur: '#fff3e2',
    back: scallop(66, 44, 38, 32, 13, 4, '#ffffff') + E(98, 56, 11, 5.5, '#f0d3b5', { t: 'rotate(30 98 56)' }),
    skull: [SN_SHORT],
    snout: shortNose() + shortMouth,
    mouthAt: [37, 64],
    eyes: [43, 49, 61, 50],
    top: P('M34 34 Q32 20 44 18 Q50 8 62 12 Q74 6 82 16 Q96 20 94 34 Q86 30 80 33 Q72 26 64 31 Q56 26 48 33 Q40 30 34 34 Z', '#ffffff'),
    belly: '#ffffff',
    limb: '#f0d3b5',
  },
  panda: {
    fur: '#ffffff',
    limb: '#433d42',
    back: roundEars('#433d42', '#433d42'),
    skull: [SN_ROUND],
    marks: E(40, 50, 6, 8.5, '#433d42', { s: false, t: 'rotate(20 40 50)' }) + E(58, 51, 7.5, 9.5, '#433d42', { s: false, t: 'rotate(-18 58 51)' }),
    feet: '#433d42',
  },
  fox: {
    fur: '#f0873a',
    back: pointEars('#f0873a', '#fff1e1'),
    skull: [SN_LONG],
    marks: P('M21 61 Q34 70 54 70 Q64 72 74 66 Q70 78 54 78 Q34 76 21 61 Z', '#fff8ee', { s: false }) + E(78, 64, 9, 7, '#fff8ee', { s: false }),
    snout: longNose,
    mouthAt: [32, 66],
    eyes: [43, 48, 61, 49],
    tail: P('M74 120 Q108 126 104 92 Q100 82 92 90 Q96 108 74 110 Z', '#f0873a') + P('M100 86 Q104 92 102 100 Q96 96 92 90 Q96 84 100 86 Z', '#fff8ee', { sw: 2 }),
    belly: '#fff8ee',
    feet: '#4b3a36',
  },
  penguin: {
    fur: '#46536b',
    marks: E(44, 53, 12, 15, '#ffffff', { s: false }) + E(62, 53, 14, 16, '#ffffff', { s: false }),
    snout: P('M36 57 L20 61 L36 66 Z', '#f6a83f', { sw: 2 }),
    mouthAt: [30, 64],
    eyes: [42, 49, 60, 50],
    belly: '#ffffff',
    feet: '#f6a83f',
  },
  frog: {
    fur: '#93d47e',
    skull: [ell(44, 26, 11, 11), ell(70, 22, 12, 12)],
    eyes: [44, 25, 70, 21],
    eyeR: 4,
    snout: L('M30 60 Q46 70 64 62', OUT, 2.2),
    mouthAt: [44, 66],
    belly: '#e8f6c9',
  },
  raccoon: {
    fur: '#b3aba7',
    back: P('M37 36 Q34 14 44 10 Q54 15 57 25 Z', '#b3aba7') + P('M68 22 Q76 6 88 6 Q94 18 92 36 Z', '#b3aba7') + P('M74 21 Q80 12 86 11 Q89 19 88 28 Z', '#5c5352', { s: false }),
    skull: [SN_LONG],
    marks:
      P('M30 52 Q36 40 50 46 Q58 49 66 45 Q80 38 88 48 Q84 60 70 58 Q60 57 52 59 Q38 64 30 52 Z', '#5c5352', { s: false }) +
      P('M21 61 Q34 70 54 70 L56 63 Q38 62 21 61 Z', '#f6f1ee', { s: false }) + L('M62 19 v6', '#5c5352', 3),
    snout: longNose,
    mouthAt: [32, 66],
    eyes: [43, 50, 61, 51],
    tail: tube('M74 120 Q100 122 98 98', '#b3aba7', 9) + L('M88 121 l2 -7 M96 112 l-7 -2', '#5c5352', 4),
    belly: '#e8e2de',
  },
  duck: {
    fur: '#ffe07a',
    snout: P('M38 56 Q22 54 16 60 Q22 67 38 66 Z', '#f8a440', { sw: 2.2 }) + L('M18 61 H36', '#c97a26', 1.5),
    mouthAt: [28, 64],
    eyes: [43, 48, 60, 49],
    top: P('M62 20 Q62 9 69 10 Q65 14 70 19', '#ffe07a', { sw: 2.2 }),
    feet: '#f8a440',
  },
  mouse: {
    fur: '#cfc7cc',
    back: C(42, 22, 13, '#cfc7cc') + E(42.5, 22, 5, 8, '#f5b5c2', { s: false }) + C(86, 22, 16, '#cfc7cc') + C(86, 22, 9.5, '#f5b5c2', { s: false }),
    skull: ['M50 50 Q36 52 26 59 Q36 68 52 68 Z'],
    snout: E(26.5, 58.5, 3, 2.4, '#f08ca0', { sw: 1.4 }) + L('M30 63 Q33 66 37 64', OUT, 1.7) + L('M36 61 l-10 -3 M36 63 l-10 1', OUT, 1, { op: 0.6 }),
    mouthAt: [34, 65],
    eyes: [43, 49, 60, 50],
    belly: '#efeaee',
  },
  dog: {
    fur: '#f6dcb0',
    back: P('M44 22 Q32 26 29 44 Q35 48 42 36 Z', '#b9875a'),
    skull: [SN_ROUND],
    marks: muzzle('#fff6e6'),
    top: P('M74 20 Q94 20 94 50 Q92 62 82 57 Q80 40 70 28 Z', '#b9875a'),
    belly: '#fff6e6',
  },
  koala: {
    fur: '#b9b8c4',
    back: C(42, 26, 15, '#b9b8c4') + C(42, 26, 8, '#f3f0f6', { s: false }) + C(88, 26, 17, '#b9b8c4') + C(88, 26, 10, '#f3f0f6', { s: false }),
    skull: [SN_SHORT],
    snout: E(34, 58, 6, 8, '#4a4247', { s: false }) + L('M38 67 Q41 69 44 67', OUT, 1.7),
    mouthAt: [41, 68],
    eyes: [45, 49, 62, 50],
    belly: '#f3f0f6',
  },
  otter: {
    fur: '#a77955',
    back: C(47, 23, 6, '#a77955') + C(82, 22, 7, '#a77955'),
    skull: [SN_ROUND],
    marks: E(36, 62, 12, 8.5, '#ecd5bd', { s: false }),
    snout: E(27, 57.5, 4.2, 3.2, OUT, { s: false }) + L('M27.5 61 V63 M27.5 63 Q30 66.5 34 63.5', OUT, 1.8) + L('M36 60 l-12 -3 M36 63 l-12 1', OUT, 1, { op: 0.6 }),
    tail: tube('M72 122 Q98 126 100 108', '#a77955', 10),
    belly: '#ecd5bd',
  },
  hedgehog: {
    fur: '#f2dcc0',
    back: scallop(72, 44, 36, 34, 15, 5, '#8c6a55'),
    skull: [SN_LONG],
    snout: longNose,
    mouthAt: [32, 66],
    eyes: [44, 49, 61, 50],
    top: P('M44 30 Q52 16 72 16 Q92 18 98 36 Q86 28 78 32 Q70 24 62 30 Q52 26 44 30 Z', '#8c6a55'),
    belly: '#fff2e0',
  },
  pig: {
    fur: '#ffc4cc',
    back: P('M40 34 Q36 16 44 12 Q52 18 54 26 Z', '#ffc4cc') + P('M72 24 Q80 10 88 12 Q90 22 86 32 Z', '#ffc4cc'),
    skull: [ell(32, 59, 7, 8.5)],
    snout: E(31, 59, 5.2, 7, '#ff9fae', { sw: 1.6 }) + E(29.5, 56.5, 1.3, 1.8, OUT, { s: false }) + E(29.5, 61.5, 1.3, 1.8, OUT, { s: false }) + L('M38 66 Q41 68.5 45 66', OUT, 1.7),
    mouthAt: [42, 68],
    eyes: [44, 49, 61, 50],
    belly: '#ffe0e5',
  },
  elephant: {
    fur: '#b9c3d6',
    back: E(36, 44, 8, 15, '#b9c3d6'),
    skull: [ell(40, 60, 10, 9)],
    snout: tube('M36 62 Q24 66 22 78 Q21 84 26 85', '#b9c3d6', 10) + L('M30 66 l-2 4 M26 72 l-3 2', '#97a3ba', 1.4),
    mouthAt: [42, 70],
    eyes: [45, 49, 61, 50],
    top: E(86, 52, 16, 22, '#b9c3d6') + E(88, 52, 10, 15, '#f3c6d0', { s: false }),
    belly: '#d9e0ec',
  },
  robot: {
    fur: '#f2f5f8',
    limb: '#c8d2db',
    back: L('M66 20 V8', OUT, 2.5) + C(66, 7, 4.5, '#ffcf5a'),
    cranium: 'M48 18 H74 Q96 18 96 40 V56 Q96 76 74 76 H48 Q26 76 26 56 V40 Q26 18 48 18 Z',
    marks: R(28, 30, 50, 32, 13, '#2e3542'),
    noFace: true,
    snout:
      L('M35 48 q4 -6 8 0 M54 48 q4.5 -6 9 0', '#7ff0e6', 3) + L('M45 55 q4 3.5 8 0', '#7ff0e6', 2.5) +
      E(61, 56, 4, 2, '#ff9fc0', { s: false, op: 0.7 }),
    top: R(91, 38, 10, 20, 4, '#8fdcd6'),
    feet: '#9aa6b2',
  },
};
