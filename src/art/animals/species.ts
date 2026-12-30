// Species, drawn in a 3/4 view facing the viewer's left. Everybody shares one round head; the
// turn comes from the nose and mouth sitting left of centre. Species differ in ears, muzzle,
// markings and tail. Head space: x 22..100, y 16..79, eye line at y 53.

import { C, E, INK, L, OUT, P, R, scallop, sym, tube } from './pen';

export interface Species {
  fur: string;
  /** limb colour when no sleeves (defaults to fur) */
  limb?: string;
  belly?: string;
  feet?: string;
  /** behind the body (tails) */
  tail?: string;
  /** behind the head (ears, wool, spines) */
  back?: string;
  /** extra silhouette path(s) merged with the head (the frog's bumps) */
  skull?: string[];
  /** replaces the round head */
  head?: keyof typeof HEADS;
  /** patches clipped to the head, under the face (muzzle colour, stripes, masks) */
  marks?: string;
  /** nose, beak or trunk, drawn over the mouth */
  nose: string;
  /** centre of the mouth, just under the nose */
  mouthAt?: [number, number];
  /** the nose drawing already shows a closed mouth (beaks, the frog's smile) */
  noMouth?: boolean;
  /** eye centres: far (left) then near (right) */
  eyes?: [number, number, number, number];
  /** size of open eyes */
  eyeSize?: number;
  /** drawn under the mouth (the beaver's front teeth) */
  teeth?: string;
  /** the nose is part of a big snout: draw the mouth on top of it */
  mouthOver?: boolean;
  /** colour of closed and smiling eyes, for species with dark eye patches */
  lids?: string;
  /** blush centres: far then near */
  blushAt?: [number, number, number, number];
  blush?: string;
  /** drawn after the face (fringes, floppy ears, tufts) */
  top?: string;
  /** robot: no default eyes or blush */
  noFace?: boolean;
}

/** Head silhouettes. Each has a matching clip path in defs.ts. */
export const HEADS = {
  round: 'M61 16 C83 16 95 30 99 48 C103 68 86 79 61 79 C36 79 19 68 23 48 C27 30 39 16 61 16 Z',
  wool: 'M61 24 C80 24 91 36 93 51 C95 68 81 77 61 77 C41 77 27 68 29 51 C31 36 42 24 61 24 Z',
  /** wide cheeks */
  hamster: 'M61 16 C80 16 92 28 97 42 C108 56 101 79 61 79 C21 79 14 56 25 42 C30 28 42 16 61 16 Z',
  /** smaller, so the mane shows all around */
  lion: 'M61 23 C81 23 91 35 94 50 C97 68 82 78 61 78 C40 78 25 68 28 50 C31 35 41 23 61 23 Z',
  robot: 'M45 18 H77 Q100 18 100 41 V56 Q100 79 77 79 H45 Q22 79 22 56 V41 Q22 18 45 18 Z',
};

/** SVG path for a circle, so it can join a silhouette union. */
const disc = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;

/** One outlined silhouette from several overlapping shapes. */
export function union(paths: string[], fill: string) {
  return paths.map((d) => P(d, fill, { sw: 5 })).join('') + paths.map((d) => P(d, fill, { s: false })).join('');
}

// --- reusable features --------------------------------------------------------------

const roundEars = (fur: string, inner: string, rf = 11.5, rn = rf + 1) =>
  C(35, 25, rf, fur) + C(35.5, 26, rf * 0.55, inner, { s: false }) +
  C(87, 25, rn, fur) + C(86.5, 26, rn * 0.55, inner, { s: false });

const pointEars = (fur: string, inner: string, tips?: string) =>
  sym(
    P('M27 40 C25 26 26 12 31 9 C36 7 47 16 52 24 Z', fur) + P('M32 30 C30 22 31 17 33.5 16 C36 15.5 41 20 44 24 Z', inner, { s: false }) +
      (tips ? P('M28 21 C28 14 29 10 31 9 C34 8 38 11 42 14 Q35 21 28 21 Z', tips, { sw: 2 }) : ''),
    61,
  );

const nose = (rx = 3.8, ry = 2.8, c = INK) =>
  E(50, 59, rx, ry, c, { s: false }) + E(49, 58.1, rx * 0.35, ry * 0.3, '#ffffff', { s: false, op: 0.75 });
const PINK = '#ea949d';
const pinkNose = nose(3, 2.2, PINK);

const muzzle = (c: string, rx = 13, ry = 9) => E(50, 63.5, rx, ry, c, { s: false });
const whiskers = L('M33 62.5 l-6.5 -1 M33.5 66.5 l-6 1 M80 62.5 l12 -1.5 M80 67 l11 1.5', INK, 1.4, { op: 0.45 });
const catStripes = (c: string) => L('M61 17 V25 M53 18.5 L55 24 M69 18.5 L67 24 M100 48 L94 49 M100 55 L95 55', c, 2.8);

const bearLike = (fur: string, inner: string, muz: string): Species => ({
  fur,
  back: roundEars(fur, inner),
  marks: muzzle(muz),
  nose: nose(),
  belly: muz,
});

const catLike = (fur: string, inner: string, marks: string): Species => ({
  fur,
  back: pointEars(fur, inner),
  marks,
  nose: pinkNose + whiskers,
  tail: tube('M76 118 Q102 122 99 98 Q98 90 104 88', fur, 9),
});

/** Long ears standing out sideways (hoofed animals). */
const sideEars = (far: string, near: string, inner: string, y: number, tilt: number, rx = 12, ry = 7) =>
  E(17, y, rx, ry, far, { t: `rotate(${tilt} 17 ${y})` }) + E(18, y + 0.5, rx - 5, ry - 3.3, inner, { s: false, t: `rotate(${tilt} 18 ${y + 0.5})` }) +
  E(106, y - 1, rx + 0.5, ry + 0.4, near, { t: `rotate(${-tilt} 106 ${y - 1})` }) + E(105, y - 0.5, rx - 4.6, ry - 3.1, inner, { s: false, t: `rotate(${-tilt} 105 ${y - 0.5})` });

// --- the hedgehog's ring of short spines ---------------------------------------------
const SPINES =
  'M105.8 49.5 L112 58.1 L101.6 61.8 L103.9 72.2 L92.4 72 L90.5 82.7 L79.5 78.7 L73.6 88.3 L64.7 81 L55.6 88.2 L49.9 78.5 L38.9 82.4 ' +
  'L37.1 71.7 L25.7 71.7 L28.2 61.4 L17.8 57.5 L24.1 49 L16.2 41.7 L25.7 36.2 L21.3 26.5 L32.5 24.7 L32.3 14 L43.7 16.1 L47.6 5.8 ' +
  'L57.8 11.5 L65.4 3 L72.8 11.6 L83 6 L86.8 16.4 L98.3 14.4 L97.9 25.1 L109 27.1 L104.5 36.7 L113.8 42.4 Z';

const STRIPE = '#a25f39';
const WOOL = '#fffaf0';
/** Woolly fringe: outlined curls, then the same curls again to hide the lines between them. */
const curls: Array<[number, number, number]> = [[33, 30, 9], [45, 24, 10], [60, 22, 11], [76, 24, 10], [89, 31, 9]];

export const SPECIES: Record<string, Species> = {
  bear: bearLike('#dfa468', '#f6d6b0', '#fbe8cf'),
  brownbear: bearLike('#b1805c', '#e2bb99', '#efd8bd'),
  polar: bearLike('#fdfaf5', '#e6e3e4', '#f3efec'),
  tiger: {
    fur: '#f0a35c',
    back: roundEars('#f0a35c', '#fff1de', 11),
    marks:
      L('M61 17 V27 M51 18.5 L53.5 25.5 M71 18.5 L68.5 25.5 M100 47 L92 48.5 M101 55 L94 55 M22 47 L28 48.5 M21 55 L26.5 55', STRIPE, 3) +
      muzzle('#fff6e8', 15, 10),
    nose: nose(),
    tail: tube('M76 118 Q102 122 100 100', '#f0a35c', 9.5) + L('M91 121 l2 -7 M103 108 l-7 -2', STRIPE, 3),
    belly: '#fff6e8',
  },
  bunny: {
    fur: '#fff4de',
    back:
      E(44, 5, 9, 22, '#fff4de', { t: 'rotate(-12 44 5)' }) + E(44.5, 8, 4.4, 14.5, '#f7c3bf', { s: false, t: 'rotate(-12 44.5 8)' }) +
      E(77, 4, 9.5, 23, '#fff4de', { t: 'rotate(13 77 4)' }) + E(76.5, 7, 4.8, 15.5, '#f7c3bf', { s: false, t: 'rotate(13 76.5 7)' }),
    nose: pinkNose,
    tail: C(82, 114, 8, '#ffffff'),
    belly: '#ffffff',
  },
  cat: catLike('#fdf6ea', '#f7c3bf', P('M66 14 Q69 32 84 36 Q96 38 104 30 L100 12 Z', '#eabf90', { s: false }) + catStripes('#ddae7c')),
  greycat: { ...catLike('#b4b4be', '#f2ccca', catStripes('#83828e') + muzzle('#f3f1ef')), belly: '#f3f1ef' },
  blackcat: { ...catLike('#6a5f69', '#d49fae', muzzle('#7c707a')), blush: '#e99aa6' },
  sheep: {
    fur: '#fde6cf',
    limb: '#f3cfb1',
    head: 'wool',
    back:
      E(17, 53, 11, 6, '#f3cfb1', { t: 'rotate(-24 17 53)' }) + E(105, 53, 11, 6, '#f3cfb1', { t: 'rotate(24 105 53)' }) +
      scallop(61, 45, 39, 33, 13, 4, WOOL),
    nose: pinkNose,
    eyes: [37, 53, 66, 53],
    blushAt: [34, 62.5, 75, 62.5],
    top:
      curls.map(([x, y, r]) => C(x, y, r, WOOL)).join('') + curls.map(([x, y, r]) => C(x, y - 2, r - 0.4, WOOL, { s: false })).join('') +
      L('M43 23 q4 -4 7 0 M66 20 q4 -4 8 1', '#e6d3bd', 2),
    belly: '#ffffff',
  },
  panda: {
    fur: '#fffdf8',
    limb: '#655558',
    back: roundEars('#655558', '#7d6b6d', 12),
    marks:
      E(36, 53.5, 8.5, 10.5, '#655558', { s: false, t: 'rotate(24 36 53.5)' }) + E(66.5, 53.5, 9.5, 11, '#655558', { s: false, t: 'rotate(-24 66.5 53.5)' }),
    nose: nose(),
    lids: '#fff6ea',
    blushAt: [28, 66, 79, 66],
    feet: '#655558',
  },
  fox: {
    fur: '#ec9352',
    back: pointEars('#ec9352', '#fff1e1', '#7a5243'),
    marks: P('M18 55 Q31 49 41 57 Q47 62 50 57 Q53 62 60 57 Q76 48 104 55 L104 84 L18 84 Z', '#fff7ea', { s: false }),
    nose: nose(3.6, 2.6),
    tail:
      P('M74 120 C92 130 112 118 110 98 C109 88 102 82 97 85 C93 88 96 96 92 102 C88 108 80 110 74 108 Z', '#ec9352') +
      P('M110 98 C109 88 102 82 97 85 C94 87 95 92 94.5 97 Q99 94 102 99 Q106 95 110 98 Z', '#fff7ea', { sw: 2 }),
    belly: '#fff7ea',
    feet: '#7a5243',
  },
  penguin: {
    fur: '#66758f',
    marks: P('M50 38 Q41 30 31 38 Q20 50 27 66 Q36 80 58 80 Q84 80 86 60 Q87 42 74 36 Q60 31 50 38 Z', '#fffaf2', { s: false }),
    nose: P('M42 60 Q50 54 58 60 Q55 67.5 50 67.5 Q45 67.5 42 60 Z', '#ecb26b', { sw: 2.2 }),
    noMouth: true,
    mouthAt: [50, 68],
    belly: '#fffaf2',
    feet: '#ecb26b',
  },
  frog: {
    fur: '#a3cf8b',
    skull: [disc(37, 27, 13), disc(82, 26, 14)],
    marks:
      P('M12 63 Q30 58 50 61 Q74 58 110 63 V84 H12 Z', '#e6f2cb', { s: false }) +
      C(59, 25, 3, '#86b872', { s: false }) + C(66, 29, 2, '#86b872', { s: false }) + C(53, 30.5, 1.8, '#86b872', { s: false }),
    eyes: [36, 50, 67, 50.5],
    eyeSize: 1.06,
    nose:
      C(47, 55.5, 1.1, '#5f8f4e', { s: false }) + C(54, 55.5, 1.1, '#5f8f4e', { s: false }) +
      L('M29 59.5 Q34 67.5 50 66.5 Q70 67.5 77 59.5', INK, 2.4),
    noMouth: true,
    mouthAt: [50, 66],
    blushAt: [27.5, 66, 80, 66],
    belly: '#e6f2cb',
  },
  raccoon: {
    fur: '#bcb0a8',
    back: pointEars('#bcb0a8', '#f3e7dc', '#75655f'),
    marks:
      P('M18 46 Q30 36 45 43 L50 50 L56 43 Q78 34 104 47 L104 62 Q84 72 66 65 Q56 62 50 58 Q44 63 36 65 Q24 68 18 62 Z', '#75655f', { s: false }) +
      L('M18 41 Q31 33 45 40 L50 47 L56 40 Q78 30 104 43', '#e9ddd2', 5.5) + muzzle('#f8f1e9', 13.5, 10) + L('M60 18 Q56 26 51 34', '#75655f', 4),
    nose: nose(),
    lids: '#fff6ea',
    blushAt: [28, 69, 78, 69],
    tail: tube('M76 118 Q104 122 102 96', '#bcb0a8', 12) + L('M88 113 L86 125 M99.5 106 L108 111 M96 96 L108 96', '#75655f', 4.5),
    belly: '#eee5dc',
  },
  duck: {
    fur: '#ffe08a',
    nose:
      P('M37 61 Q43 54.5 50 55.5 Q58 54.5 63 61 Q60 68.5 50 68.5 Q40 68.5 37 61 Z', '#ebab67', { sw: 2.2 }) + L('M40 62 Q50 65.5 60 62', '#c1814a', 1.8) +
      C(47.5, 58.5, 0.8, '#c1814a', { s: false }) + C(52.5, 58.5, 0.8, '#c1814a', { s: false }),
    noMouth: true,
    mouthAt: [50, 69],
    eyes: [33, 52, 69, 52.5],
    blushAt: [28, 62, 76, 62.5],
    tail: P('M76 122 Q92 122 96 108 Q86 106 78 110 Z', '#ffe08a'),
    top:
      P('M54 18 Q50 8 57 7 Q58 11 60 13 Q60 3 68 4 Q66 9 67 13 Q71 8 75 11 Q71 15 70 19 Q62 15 54 18 Z', '#ffe08a', { sw: 2.2 }) +
      P('M55 20 Q62 16 69 20 L69 23 L55 23 Z', '#ffe08a', { s: false }),
    feet: '#ebab67',
  },
  mouse: {
    fur: '#cdc2c0',
    back:
      C(29, 24, 16, '#cdc2c0') + C(29.5, 25, 10, '#f5c2c2', { s: false }) + C(92, 23, 17.5, '#cdc2c0') + C(91.5, 24, 11, '#f5c2c2', { s: false }),
    marks: muzzle('#ece4e0', 11, 8),
    nose: nose(3.4, 2.6, PINK) + whiskers,
    tail: tube('M76 120 Q96 128 102 114 Q106 104 112 110', '#f0b9b6', 3.5),
    belly: '#ece4e0',
  },
  dog: {
    fur: '#f6dcb4',
    marks: P('M54 14 Q50 44 58 60 Q74 70 86 58 L104 40 L96 14 Z', '#daad81', { s: false }) + muzzle('#fff6e6', 14, 9.5),
    nose: nose(4.4, 3.1),
    tail: tube('M78 116 Q92 114 94 102', '#f6dcb4', 8),
    top:
      P('M37 21 C25 19 14 32 14 47 C14 58 23 60 27 51 C30 42 31 32 40 25 Z', '#bc8c65') +
      P('M83 20 C97 18 109 32 109 48 C109 60 99 62 95 52 C92 42 91 32 80 25 Z', '#bc8c65'),
    belly: '#fff6e6',
  },
  koala: {
    fur: '#bdb7c0',
    back:
      scallop(25, 33, 13, 13, 9, 2.6, '#bdb7c0') + C(26, 34, 9, '#f8ebe8', { s: false }) +
      scallop(97, 32, 14, 14, 9, 2.8, '#bdb7c0') + C(96, 33, 10, '#f8ebe8', { s: false }),
    nose: E(50, 57.5, 5.6, 7.6, '#5f5157', { s: false }) + E(48.5, 53.5, 1.8, 1.4, '#ffffff', { s: false, op: 0.5 }),
    mouthAt: [50, 68],
    eyes: [35, 53, 67, 53.5],
    belly: '#f6f0f0',
  },
  otter: {
    fur: '#ab8060',
    back: C(29, 31, 7.5, '#ab8060') + C(29, 32, 3.5, '#d9b698', { s: false }) + C(93, 30, 8, '#ab8060') + C(93, 31, 4, '#d9b698', { s: false }),
    marks: P('M20 62 Q33 53 50 56 Q70 52 87 62 Q86 84 58 84 Q30 84 20 62 Z', '#f0dcc4', { s: false }),
    nose: nose(4.6, 3) + whiskers,
    tail: tube('M74 120 Q98 126 103 108', '#ab8060', 12),
    belly: '#f0dcc4',
  },
  hedgehog: {
    fur: '#f8e4ca',
    back: P(SPINES, '#a07c66', { sw: 3.4 }),
    nose: nose(),
    top:
      P('M24 44 C23 24 40 11 61 11 C83 11 100 24 99 46 L91 37 L85 43 L78 32 L70 39 L62 28 L54 38 L46 30 L40 40 L33 34 Z', '#a07c66') +
      L('M44 20 l-3 6 M59 16.5 l-1.5 6 M74 18.5 l2 6 M87 27 l3 5 M33 29 l-2.5 3', '#7f5f4d', 2.4) +
      C(25, 41, 6.5, '#f8e4ca') + C(25.5, 41.5, 3, '#f3bfae', { s: false }) + C(97.5, 41, 7, '#f8e4ca') + C(97, 41.5, 3.4, '#f3bfae', { s: false }),
    belly: '#fff2e0',
  },
  pig: {
    fur: '#fac9c8',
    nose:
      E(50, 61, 9, 6.8, '#f2a6a9', { sw: 2.2 }) + E(47, 61, 1.4, 2.2, '#a5605f', { s: false }) + E(53, 61, 1.4, 2.2, '#a5605f', { s: false }),
    mouthAt: [50, 70],
    eyes: [35, 52, 67, 52.5],
    blushAt: [28, 63, 77, 63],
    tail: L('M80 114 q9 2 9 -5 q-1 -6 -6 -3 q-4 5 5 7 q7 1 9 -5', '#f2a6a9', 3.6),
    top: sym(P('M28 32 C23 21 25 11 31 11 C39 11 47 18 48 23 Q41 34 28 32 Z', '#f2a6a9'), 61),
    belly: '#fde2de',
  },
  elephant: {
    fur: '#b9c0d0',
    back: sym(
      P('M36 26 C22 16 4 28 5 48 C6 66 20 74 32 66 Z', '#b9c0d0') + P('M31 34 C21 28 11 36 12 49 C13 60 21 65 29 60 Z', '#f3cdd0', { s: false }),
      61,
    ),
    // the trunk's top end is covered with fur so it grows out of the face
    nose:
      tube('M50 58 Q51 71 43 75 Q34 78 33 70', '#b9c0d0', 10) +
      P('M40.5 48 H59.5 V59 Q58 61 55 60 H45 Q42 61 40.5 59 Z', '#b9c0d0', { s: false }) + L('M46.5 62 h7 M46.5 67 l6 1.5', '#98a0b4', 1.6),
    mouthAt: [60, 69],
    eyes: [34, 53, 67, 53],
    belly: '#dbe0ea',
  },
  robot: {
    fur: '#f5f1ec',
    limb: '#cfd2d4',
    head: 'robot',
    back:
      L('M61 20 V6', OUT, 2.8) + C(61, 4, 5, '#fcd58b') + R(14, 42, 12, 20, 5, '#9fd3c9') + R(96, 42, 12, 20, 5, '#9fd3c9'),
    marks: R(28, 34, 58, 36, 16, '#4c4650'),
    noFace: true,
    nose:
      L('M35 52 q4.5 -7 9 0 M60 52 q5 -7 10 0', '#a7efe2', 3.4) + L('M47.5 58 q4 4 8 0', '#a7efe2', 2.8) +
      E(35, 60, 4, 2.2, '#f6aab4', { s: false, op: 0.7 }) + E(73, 60, 4.4, 2.4, '#f6aab4', { s: false, op: 0.7 }),
    noMouth: true,
    feet: '#a9adb2',
  },

  // --- Not used by any sticker yet, so they cannot be unlocked in "My sticker" either. ---
  beaver: {
    fur: '#a27656',
    back: C(31, 28, 8.5, '#a27656') + C(31.5, 29, 4.2, '#d9b698', { s: false }) + C(91, 27, 9, '#a27656') + C(90.5, 28, 4.6, '#d9b698', { s: false }),
    marks: muzzle('#ecd3b6', 15, 10),
    nose: nose(4.8, 3.2),
    teeth:
      P('M45.6 66 H54.4 V71.5 Q54.4 73.5 52.4 73.5 H47.6 Q45.6 73.5 45.6 71.5 Z', '#fffaf0', { s: INK, sw: 1.7 }) + L('M50 66.5 V73', INK, 1.4),
    mouthAt: [50, 64.5],
    tail:
      P('M78 124 C84 112 90 94 101 90 C112 87 119 97 115 108 C110 121 92 130 78 128 Z', '#7a5647') +
      L('M91 109 L104 121 M97 99 L112 112 M109 94 L93 122 M116 102 L102 120', OUT, 1.8),
    belly: '#ecd3b6',
  },
  cow: {
    fur: '#fffaf1',
    back:
      P('M34 25 C27 20 26 11 30 7 C33 10 37 14 44 18 Z M88 25 C95 20 96 11 92 7 C89 10 85 14 78 18 Z', '#ecd3a6') +
      sideEars('#fffaf1', '#8a6a5c', '#f7c3bf', 37, 18),
    marks: P('M62 12 Q55 30 58 44 Q62 63 78 62 Q90 58 106 60 V12 Z M18 40 Q28 36 29 26 L18 20 Z', '#8a6a5c', { s: false }),
    nose:
      E(50, 64.5, 15, 9.6, '#f8cfc8', { sw: 2.2 }) + E(44.5, 61, 1.7, 2.2, '#a5605f', { s: false }) + E(55.5, 61, 1.7, 2.2, '#a5605f', { s: false }),
    mouthAt: [50, 67],
    mouthOver: true,
    eyes: [35, 50, 68, 50.5],
    blushAt: [27, 62, 79, 63],
    tail: tube('M78 114 Q96 118 101 104', '#fffaf1', 4.5) + P('M97 106 C92 98 97 90 104 88 C110 94 110 103 104 108 Z', '#8a6a5c'),
    belly: '#fbe3dc',
    feet: '#7a5b4f',
  },
  deer: {
    fur: '#d09c70',
    back:
      tube('M41 24 Q34 12 36 1 M36.5 11 Q29 9 27 3', '#a98060', 4.6) + tube('M80 23 Q88 11 86 0 M86 10 Q94 8 96 2', '#a98060', 4.6) +
      sideEars('#d09c70', '#d09c70', '#fbe3cd', 34, 24, 13, 7.4),
    marks:
      muzzle('#fff1de', 13.5, 9.5) +
      [[61, 25, 2.6], [70, 29, 2.2], [52.5, 29.5, 2], [62, 34, 1.8]].map(([x, y, r]) => C(x, y, r, '#fff1de', { s: false })).join(''),
    nose: nose(3.8, 2.7),
    tail:
      P('M76 122 C88 127 104 120 107 104 C96 101 82 106 76 114 Z', '#d09c70') + P('M86 121 C96 118 102 112 103.5 106.5 C96 107 88 112 86 121 Z', '#fff7ea', { s: false }),
    belly: '#fff1de',
    feet: '#6d4c40',
  },
  giraffe: {
    fur: '#f8d993',
    back:
      tube('M46 22 L43 6', '#f8d993', 5) + C(42.5, 4, 5, '#9b6c4e') + tube('M75 21 L79 5', '#f8d993', 5) + C(79.5, 3, 5.4, '#9b6c4e') +
      sideEars('#f8d993', '#f8d993', '#fbe3cd', 34, 20, 12, 6.6),
    marks:
      P('M54 13 H69 L71 24 Q63 30 54 26 Z M76 14 L96 24 L89 34 Q78 35 75 27 Z M47 15 L49 26 Q42 34 33 31 L28 20 Z M106 38 L91 42 Q89 52 97 57 L106 56 Z M18 38 L28 41 Q30 49 24 53 L16 52 Z', '#cc9969', { s: false }) +
      E(50, 66, 17, 11.5, '#fff0d8', { s: false }),
    nose: E(45.5, 61, 1.5, 1.9, '#9b6c4e', { s: false }) + E(54.5, 61, 1.5, 1.9, '#9b6c4e', { s: false }),
    mouthAt: [50, 66],
    tail: tube('M78 114 Q95 119 101 106', '#f8d993', 4.5) + P('M97 107 C93 99 98 92 104 90 C110 95 110 104 104 109 Z', '#9b6c4e'),
    belly: '#fff0d8',
    feet: '#9b6c4e',
  },
  hamster: {
    fur: '#efbd84',
    head: 'hamster',
    back: C(34, 21, 8, '#efbd84') + C(34.5, 22, 4, '#f7c3bf', { s: false }) + C(87, 20, 8.6, '#efbd84') + C(86.5, 21, 4.4, '#f7c3bf', { s: false }),
    marks: P('M56 12 Q54 32 50 45 Q40 52 30 56 Q22 58 12 54 V84 H112 V54 Q96 60 78 57 Q62 53 60 45 Q63 30 67 12 Z', '#fffaf0', { s: false }),
    nose: nose(2.8, 2.1, PINK),
    blushAt: [26, 65, 81, 65.5],
    tail: C(84, 118, 6, '#f7c3bf'),
    belly: '#fffaf0',
    feet: '#f5b9b2',
  },
  lion: {
    fur: '#f6cb86',
    head: 'lion',
    back:
      scallop(61, 47, 42, 36, 13, 4.6, '#bd835a') + C(31, 19, 8.5, '#f6cb86') + C(31.5, 20, 4.4, '#fdeacb', { s: false }) +
      C(91, 18, 9, '#f6cb86') + C(90.5, 19, 4.8, '#fdeacb', { s: false }),
    marks: muzzle('#fff3dc', 14.5, 9.8),
    nose: nose(4.4, 3, '#8a5241'),
    eyes: [37, 53, 66, 53.5],
    blushAt: [33.5, 63, 77, 63.5],
    top: P('M44 27 Q42 17 51 17 Q53 11 61 13 Q69 10 72 17 Q81 17 79 27 Q73 25 70 31 Q65 27 61 33 Q56 27 52 31 Q49 26 44 27 Z', '#bd835a', { sw: 2.2 }),
    tail: tube('M76 119 Q100 124 104 109', '#f6cb86', 5.5) + P('M99 112 C93 103 98 93 107 90 C115 96 115 108 108 114 Z', '#bd835a'),
    belly: '#fff3dc',
  },
  monkey: {
    fur: '#a87b60',
    back: C(18, 48, 11, '#a87b60') + C(19, 48.5, 6.4, '#f6d3b3', { s: false }) + C(104, 47, 12, '#a87b60') + C(103, 47.5, 7, '#f6d3b3', { s: false }),
    marks: P('M50 43 C42 34 27 38 26 51 C25 58 28 61 30 65 C33 75 42 77 53 77 C68 77 76 73 79 64 C82 60 82 54 80 49 C76 37 59 34 50 43 Z', '#f9dcc0', { s: false }),
    nose: E(48, 59.5, 1.2, 1.5, '#8a5a48', { s: false }) + E(52.6, 59.5, 1.2, 1.5, '#8a5a48', { s: false }),
    mouthAt: [50, 65],
    eyes: [37, 53, 66, 53.5],
    blushAt: [32, 64, 73, 64.5],
    top:
      P('M54 19 Q49 11 56 7 Q57 11 60 12 Q61 4 69 5 Q66 9 68 13 Q72 11 75 14 Q71 16 70 20 Q62 16 54 19 Z', '#a87b60', { sw: 2.2 }) +
      P('M55 21 Q62 17 69 21 L69 24 L55 24 Z', '#a87b60', { s: false }),
    tail: tube('M76 118 Q100 126 104 106 Q106 90 95 91 Q88 93 92 100', '#a87b60', 5.5),
    belly: '#f9dcc0',
    feet: '#f6d3b3',
  },
  owl: {
    fur: '#b8926f',
    back:
      P('M29 38 C20 32 12 25 9 14 C15 15 18 16 20 18 C20 14 21 12 23 9 C31 12 43 15 50 21 Z', '#8c6a50') +
      P('M93 38 C102 32 110 25 113 14 C107 15 104 16 102 18 C102 14 101 12 99 9 C91 12 79 15 72 21 Z', '#8c6a50'),
    marks:
      P('M61 10 L50 44 L36 30 L20 34 L20 8 Z M61 10 L50 44 L70 28 L104 36 L104 8 Z', '#a37c5b', { s: false }) +
      C(34.5, 53, 14.5, '#fff3de', { s: false }) + C(67.5, 53.5, 16.5, '#fff3de', { s: false }) + E(50, 65, 16, 8, '#fff3de', { s: false }),
    nose: P('M45 57 Q50 53.5 55 57 Q54.5 64.5 50 67.5 Q45.5 64.5 45 57 Z', '#eeb872', { sw: 2.2 }),
    noMouth: true,
    mouthAt: [50, 68],
    eyes: [35.5, 53, 67, 53.5],
    eyeSize: 1.36,
    blushAt: [26, 66, 80, 66.5],
    tail: P('M84 88 C100 92 104 108 94 120 L80 122 Z', '#8c6a50') + P('M76 124 C86 126 97 121 100 112 C91 108 82 108 77 113 Z', '#8c6a50'),
    belly: '#fbead0',
    feet: '#eeb872',
  },
  redpanda: {
    fur: '#cf7a50',
    limb: '#6f5048',
    back: sym(
      P('M25 40 C18 26 18 12 25 9 C34 8 46 15 51 23 Z', '#fff5e6') + P('M29 30 C25 22 25 16 28 15 C33 15 39 19 43 24 Z', '#cf7a50', { s: false }),
      61,
    ),
    marks:
      E(34, 41.5, 5.4, 3.4, '#fff5e6', { s: false, t: 'rotate(-14 34 41.5)' }) + E(69, 41, 6.2, 3.8, '#fff5e6', { s: false, t: 'rotate(14 69 41)' }) +
      P('M16 56 Q26 54 30 62 Q33 72 40 80 L18 82 Z M106 56 Q86 54 78 62 Q74 74 66 81 L104 82 Z', '#fff5e6', { s: false }) + muzzle('#fff5e6', 13, 9.5),
    nose: nose(3.8, 2.7),
    blushAt: [26, 65, 81, 65.5],
    tail: tube('M76 118 Q105 123 104 94', '#cf7a50', 13) + L('M89.5 115 L89 124.5 M98.5 110 L106 116 M99.5 100 L108.5 101.5', '#f2c9a0', 4.4),
    belly: '#6f5048',
  },
  sloth: {
    fur: '#bfa78f',
    marks:
      P('M50 38 C38 32 23 40 23 55 C23 71 37 77 54 77 C74 77 86 70 86 55 C86 39 64 31 50 38 Z', '#f8e9d3', { s: false }) +
      P('M41 50 C36 45 26 50 21 62 C28 65 38 62 42 56 Z M61 50 C67 44 80 50 88 62 C80 66 66 63 60 56 Z', '#7d6455', { s: false }),
    nose: nose(4.4, 3),
    lids: '#fff6ea',
    blushAt: [31, 68, 74, 68.5],
    top: P('M43 22 Q42 13 50 11 Q53 5 60 9 Q68 4 72 11 Q80 13 79 22 Q75 23 72 29 Q68 25 64 32 Q59 26 55 30 Q50 23 43 22 Z', '#a58d76', { sw: 2.2 }),
    belly: '#f8e9d3',
    feet: '#a58d76',
  },
  squirrel: {
    fur: '#d58f62',
    back: sym(
      P('M30 35 C24 25 25 14 30 8 Q31 3 34 -1 Q36 4 37 8 C43 11 47 17 49 23 Z', '#d58f62') + P('M33.5 28 C30.5 21 31 16 33 13.5 C37 14.5 40 18 42 23 Z', '#fbe0c8', { s: false }),
      61,
    ),
    marks: P('M50 51 Q44 57 36 58 Q31 72 44 77 Q56 80 68 76 Q74 66 65 58 Q56 57 50 51 Z', '#fff3e0', { s: false }) + L('M56 18 Q55 25 53 31 M66 18 Q66 25 65 31', '#a46845', 3),
    nose: nose(3.4, 2.5),
    tail:
      P('M74 128 C90 137 110 131 114 114 C117 101 111 92 113 84 C115 78 122 78 122 70 C122 57 105 54 98 63 C90 73 95 86 94 96 C93 106 84 110 74 112 Z', '#d58f62') +
      L('M88 123 Q104 121 104 104 Q103 90 103 80 Q103 70 111 70', '#f2c59f', 4.5),
    belly: '#fff3e0',
  },
  turtle: {
    fur: '#9fd0bb',
    marks:
      C(60, 25, 3.6, '#7fb8a1', { s: false }) + C(70, 28.5, 2.6, '#7fb8a1', { s: false }) + C(52, 30, 2.4, '#7fb8a1', { s: false }) + E(50, 67, 20, 11, '#d6ecdb', { s: false }),
    nose: C(47, 57.5, 1.1, '#4f8a76', { s: false }) + C(53.4, 57.5, 1.1, '#4f8a76', { s: false }),
    // the shell on its back shows on both sides of the body
    tail:
      P('M80 126 Q98 132 104 123 Q96 116 84 117 Z', '#9fd0bb') + E(68, 101, 44, 27, '#f6e0b2') + E(68, 99, 38, 22, '#c69269', { sw: 2 }) +
      L('M89 84 L94 98 L88 116 M94 98 L105 98 M30 96 L38 98', '#966a4b', 2.4),
    belly: '#f8e9c8',
  },
};
