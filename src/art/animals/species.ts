// Species, drawn in a 3/4 view facing the viewer's left. Everybody shares one round head; the
// turn comes from the nose, muzzle and mouth. Species differ in ears, muzzle, markings and tail;
// the parts they share are in features.ts. Head space: x 22..100, y 16..79, eye line at y 52.

import {
  duckBill, frogMouth, mouth, muzzle, nose, owlBeak, pads, penguinBeak, pointEars, roundEars, sideEars, smallNose, whiskers, type EyesAt, type MouthAt, type MouthKind,
} from './features';
import { C, E, G, INK, L, NOSTRIL, OUT, P, R, scallop, sym, tube } from './pen';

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
  /** drawn over the mouth, with the whiskers */
  nose?: string;
  mouthAt?: MouthAt;
  /** replaces the "w" of a closed mouth */
  smile?: string;
  /** nose and mouth in one, for bills, snouts and other mouths that open their own way */
  snout?: (mouth?: MouthKind) => string;
  /** glasses and the like are placed on these too */
  eyes?: EyesAt;
  /** size of open eyes */
  eyeSize?: number;
  pointedEyes?: boolean;
  iris?: string;
  eyeRing?: string;
  /** colour of closed and smiling eyes, for dark fur */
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

// --- families -----------------------------------------------------------------------------

const bearLike = (fur: string, ear: string, tuft: string, muz: string, shadow: string): Species => ({
  fur,
  back: roundEars(fur, ear, tuft),
  marks: muzzle(muz, shadow),
  nose: nose(),
  mouthAt: [44, 64.9, 1, 60],
  belly: muz,
});

const catLike = (fur: string, inner: string, marks: string, whisker?: string): Species => ({
  fur,
  back: pointEars(fur, inner),
  marks,
  nose: smallNose() + whiskers(whisker),
  mouthAt: [46.5, 64.9, 1, 61.3],
  pointedEyes: true,
  eyes: [35.8, 52.6, 66, 53],
  blushAt: [26.5, 62.5, 80, 62.5],
  tail: tube('M76 118 Q102 122 99 98 Q98 90 104 88', fur, 9),
});
const catStripes = (c: string) => L('M61 17 V26 M53 18.5 L55.5 25 M69 18.5 L66.5 25 M101 46 L93 47.6 M101.5 53.5 L94.5 54', c, 2.8);

/** Pale fur around the eyes. */
const paleEyes = (c: string) => E(34.5, 50.7, 5.9, 6.8, c, { s: false }) + E(66.5, 51.1, 6.4, 7.2, c, { s: false });

const STRIPE = '#a25f39';
const WOOL = '#fffaf0';
/** Woolly fringe: outlined curls, then the same curls again to hide the lines between them. */
const curls: Array<[number, number, number]> = [[33, 30, 9], [45, 24, 10], [60, 22, 11], [76, 24, 10], [89, 31, 9]];

const SPINES = '#a07c66';
/** Edge of the hedgehog's spines against its face. */
const SPINE_EDGE = 'L88.5 60.5 L87 50.5 L81.5 47 L79 38.5 L71.5 35.5 L66.5 28.5 L59 27.5 L54 21.8 L44.5 19.6';

const beaverTeeth = (x: number, y: number, k: number) =>
  G(
    P('M-4.1 .2 L4 -.1 L4.5 4.9 C4.7 6.1 4 6.7 2.6 6.8 L-1.9 7 C-2.9 7 -3.5 6.4 -3.6 5.2 Z', '#fff4dc', { s: INK, sw: 1.7 }) + L('M-.5 .4 L.2 6.4', INK, 1.4),
    `translate(${x} ${y}) scale(${k})`,
  );

export const SPECIES: Record<string, Species> = {
  bear: bearLike('#dfa468', '#b97f50', '#f6d6b0', '#fbe8cf', '#cb925d'),
  brownbear: bearLike('#b1805c', '#885c41', '#e2bb99', '#efd8bd', '#a67553'),
  polar: bearLike('#fdfaf5', '#dcd6d4', '#fffdf9', '#f3efec', '#e3d7ce'),
  tiger: {
    fur: '#f0a35c',
    back: roundEars('#f0a35c', '#c7844d', '#fff1de', [35, 25, 11], [87, 25, 12]),
    marks:
      E(36, 43, 5, 2.8, '#fff6e8', { s: false }) + E(66, 43.4, 5.6, 3, '#fff6e8', { s: false }) +
      L('M61 17 V27 M51 18.5 L53.5 25.5 M71 18.5 L68.5 25.5 M100 47 L92 48.5 M101 55 L94 55 M22 47 L28 48.5 M21 55 L26.5 55', STRIPE, 3) +
      pads('#fff6e8', '#df9756', '#c08a5c', 42.5, 66.2, true),
    nose: smallNose(47, 60.2, 1.2, '#d98a80') + whiskers(),
    mouthAt: [46.8, 65.6, 1.04, 61.8],
    pointedEyes: true,
    eyes: [35.4, 52, 66.2, 52.4],
    eyeSize: 1.02,
    tail: tube('M76 118 Q102 122 100 100', '#f0a35c', 9.5) + L('M91 121 l2 -7 M103 108 l-7 -2', STRIPE, 3),
    belly: '#fff6e8',
  },
  bunny: {
    fur: '#fff4de',
    back:
      G(E(44, 5, 9, 22, '#fff4de') + E(44.4, 8, 4.5, 14.5, '#f7c3bf', { s: false }), 'rotate(-12 44 5)') +
      G(E(77, 4, 9.5, 23, '#fff4de') + E(77.4, 7, 4.8, 15.2, '#f7c3bf', { s: false }), 'rotate(13 77 4)'),
    marks: pads('#fffdf8', '#ecdcc6', '#d9bfa4', 40.5, 65.2),
    nose: smallNose(44.2, 59.2),
    mouthAt: [43.9, 64.2, 0.92, 60.4],
    tail: C(82, 114, 8, '#ffffff'),
    belly: '#ffffff',
  },
  cat: catLike(
    '#fdf6ea', '#f7c3bf',
    P('M66 14 Q69 32 84 36 Q96 38 104 30 L100 12 Z', '#eabf90', { s: false }) + catStripes('#ddae7c') + pads('#fffdf8', '#ebded0', '#c9a98f'),
  ),
  greycat: { ...catLike('#b4b4be', '#f2ccca', catStripes('#83828e') + pads('#f3f1ef', '#aca5aa', '#a9a6ae'), '#6f6a72'), belly: '#f3f1ef' },
  blackcat: { ...catLike('#6a5f69', '#d49fae', pads('#857983', '#6c5c61', '#5b505a'), '#a3969f'), blush: '#e99aa6', lids: '#fff6ea' },
  sheep: {
    fur: '#fde6cf',
    limb: '#f3cfb1',
    head: 'wool',
    back:
      sym(G(P('M28 49.6 C20 45.6 8 46.6 4.6 53 C9 59.6 21 59.6 28 56.6 Z', '#f3cfb1') + E(16, 53.2, 6, 2.8, '#f7c3bf', { s: false }), 'rotate(-24 17 53)'), 61) +
      scallop(61, 45, 39, 33, 13, 4, WOOL),
    marks: muzzle('#fef2e3', '#e3c7af', 0.8, 0.9),
    nose: L('M40.8 58.7 C42 59.6 43.1 60.7 44 62 C44.9 60.6 46.3 59.5 48.3 58.5 M44 62 V65', '#d5838b', 2),
    mouthAt: [44, 65.4, 0.92],
    eyes: [36.6, 52, 66.6, 52.4],
    blushAt: [30.6, 63.6, 78, 63.4],
    top:
      curls.map(([x, y, r]) => C(x, y, r, WOOL)).join('') + curls.map(([x, y, r]) => C(x, y - 2, r - 0.4, WOOL, { s: false })).join('') +
      L('M43 23 q4 -4 7 0 M66 20 q4 -4 8 1', '#e6d3bd', 2),
    belly: '#ffffff',
  },
  panda: {
    fur: '#fffdf8',
    limb: '#655558',
    back: roundEars('#655558', '#7d6b6d', '', [35, 25, 12], [87, 25, 13]),
    marks:
      E(35, 52.5, 8.4, 10.4, '#655558', { s: false, t: 'rotate(26 35 52.5)' }) + E(67, 52.8, 9.4, 11, '#655558', { s: false, t: 'rotate(-26 67 52.8)' }) +
      muzzle('#f1e8dc', '#e4d9d0', 0.98),
    nose: nose(45.3, 57.2),
    mouthAt: [44, 65.2, 0.98, 60.5],
    eyeSize: 0.98,
    lids: '#fff6ea',
    feet: '#655558',
  },
  fox: {
    fur: '#ec9352',
    back: pointEars('#ec9352', '#fff1e1', '#7a5243'),
    marks:
      P('M16 53 Q31 49 41 55 Q46 57.6 48 55 Q50 53.6 52.4 55 Q55 57.6 60 55 Q76 48 106 53 L104 84 L18 84 Z', '#fff7ea', { s: false }) + muzzle('#fffdf6', '#ecdfd0', 0.85, 0.92),
    nose: nose(46.3, 58.9, 0.85),
    mouthAt: [45.6, 65.7, 0.92, 61],
    pointedEyes: true,
    eyes: [35.4, 52, 66.2, 52.4],
    tail:
      P('M74 120 C92 130 112 118 110 98 C109 88 102 82 97 85 C93 88 96 96 92 102 C88 108 80 110 74 108 Z', '#ec9352') +
      P('M110 98 C109 88 102 82 97 85 C94 87 95 92 94.5 97 Q99 94 102 99 Q106 95 110 98 Z', '#fff7ea', { sw: 2 }),
    belly: '#fff7ea',
    feet: '#7a5243',
  },
  penguin: {
    fur: '#66758f',
    marks: P('M50 38 Q41 30 31 38 Q20 50 27 66 Q36 80 58 80 Q84 80 86 60 Q87 42 74 36 Q60 31 50 38 Z', '#fffaf2', { s: false }),
    snout: penguinBeak,
    belly: '#fffaf2',
    feet: '#ecb26b',
  },
  frog: {
    fur: '#a3cf8b',
    skull: [disc(37, 27, 13), disc(82, 26, 14)],
    marks:
      P('M12 62.5 Q30 59 50 61.5 Q74 59 110 62.5 V84 H12 Z', '#e6f2cb', { s: false }) +
      E(60, 24.5, 3, 2.6, '#86b872', { s: false }) + E(67, 28.5, 2, 1.7, '#86b872', { s: false }) + E(53.4, 30, 1.8, 1.5, '#86b872', { s: false }) +
      E(35.4, 48, 6.2, 6.8, '#cce2b9', { s: false }) + E(67.4, 48.4, 6.8, 7.2, '#cce2b9', { s: false }),
    eyes: [35.4, 48.6, 67.4, 49],
    eyeSize: 1.1,
    snout: frogMouth,
    blushAt: [29, 66.4, 82, 66],
    belly: '#e6f2cb',
  },
  raccoon: {
    fur: '#bcb0a8',
    back: pointEars('#bcb0a8', '#f3e7dc', '#75655f'),
    marks:
      P('M18 46 Q30 36 45 43 L50 50 L56 43 Q78 34 104 47 L104 62 Q84 72 66 65 Q56 62 50 58 Q44 63 36 65 Q24 68 18 62 Z', '#75655f', { s: false }) +
      L('M18 41 Q31 33 45 40 L50 47 L56 40 Q78 30 104 43', '#e9ddd2', 5.5) + muzzle('#f8f1e9', '#af9c90', 0.92) + L('M60 18 Q56 26 51 34', '#75655f', 4),
    nose: nose(45.1, 57.8, 0.96),
    mouthAt: [44, 65.4, 0.92, 60.7],
    eyeSize: 0.96,
    eyeRing: '#e9ddd2',
    lids: '#fff6ea',
    tail: tube('M76 118 Q104 122 102 96', '#bcb0a8', 12) + L('M88 113 L86 125 M99.5 106 L108 111 M96 96 L108 96', '#75655f', 4.5),
    belly: '#eee5dc',
  },
  duck: {
    fur: '#ffe08a',
    marks: L('M82 70 q2.6 3.2 5.2 0 M88 65 q2.6 3.2 5.2 0 M75 74 q2.6 3.2 5.2 0', '#e9c566', 1.8),
    snout: duckBill,
    eyes: [32.5, 49.5, 69.5, 50],
    blushAt: [25.4, 63.5, 79, 62.5],
    tail: P('M76 122 Q92 122 96 108 Q86 106 78 110 Z', '#ffe08a'),
    top:
      P('M58 17.5 Q57 8 66 5.5 Q66 9.5 68.5 11 Q72 4.5 80 5.5 Q77 9 78.5 12.5 Q83 10.5 87 13.5 Q81 16 78.5 21.5 Q68 16 58 17.5 Z', '#ffe08a', { sw: 2.2 }) +
      P('M58.5 20 Q68 16.5 77 21.5 L76 25 L58 24 Z', '#ffe08a', { s: false }),
    feet: '#ebab67',
  },
  mouse: {
    fur: '#cdc2c0',
    back:
      C(29, 24, 16, '#cdc2c0') + C(29.5, 25, 10.4, '#f5c2c2', { s: false }) + C(92, 23, 17.5, '#cdc2c0') + C(91.5, 24, 11.4, '#f5c2c2', { s: false }) +
      L('M36 34 Q31 31 30 25 M85 34 Q90 31 91.4 25', '#e1d8d4', 2),
    marks: muzzle('#ece4e0', '#bcaaa3', 0.84, 0.9),
    nose: smallNose(44.3, 59.4, 1.06) + whiskers(),
    mouthAt: [44, 65.2, 0.8, 61],
    tail: tube('M76 120 Q96 128 102 114 Q106 104 112 110', '#f0b9b6', 3.5),
    belly: '#ece4e0',
  },
  dog: {
    fur: '#f6dcb4',
    marks: P('M54 14 Q50 44 58 60 Q74 70 86 58 L104 40 L96 14 Z', '#daad81', { s: false }) + muzzle('#fff6e6', '#ddbf9a', 1.05),
    nose: nose(46, 57.8, 1.09),
    mouthAt: [44.7, 65.8, 1.07, 61.1],
    tail: tube('M78 116 Q92 114 94 102', '#f6dcb4', 8),
    top:
      P('M37 21 C25 19 14 32 14 47 C14 58 23 60 27 51 C30 42 31 32 40 25 Z', '#bc8c65') +
      P('M83 20 C97 18 109 32 109 48 C109 60 99 62 95 52 C92 42 91 32 80 25 Z', '#bc8c65'),
    belly: '#fff6e6',
  },
  koala: {
    fur: '#bdb7c0',
    back:
      scallop(25, 33, 13, 13, 9, 2.6, '#bdb7c0') + C(26, 34, 9, '#f8ebe8', { s: false }) + scallop(97, 32, 14, 14, 9, 2.8, '#bdb7c0') + C(96, 33, 10, '#f8ebe8', { s: false }) +
      P('M35 42 Q24 43 17 40 Q21 38 16.5 35 Q22 34 20 29 Q27 31 29 27 Q33 33 35 42 Z M87 41 Q98 42 105 39 Q101 37 105.5 34 Q100 33 102 28 Q95 30 93 26 Q89 32 87 41 Z', '#fffaf6', { s: false }),
    marks: E(46.3, 72.5, 10.3, 5, '#efe9ec', { s: false }),
    nose:
      P('M42.1 51.5 C43.1 48.4 48.9 48.1 49 51.2 C50.1 56.4 52 59.4 50.7 62.6 C49.2 65.8 40.7 66.1 39.8 63 C39.3 59.9 40.4 56.7 42.1 51.5 Z', '#5f5157', { s: false }) +
      E(43.6, 53.5, 1.65, 1.45, '#ffffff', { s: false, op: 0.45 }) + L('M41.3 62.5 C42 61.4 42.7 61.5 43.1 62.8 M47.9 62.3 C46.8 61.2 46 61.4 45.5 62.8', NOSTRIL, 1.25, { op: 0.6 }),
    mouthAt: [44.7, 69.8, 0.9],
    eyes: [34, 51.6, 67.6, 52],
    belly: '#f6f0f0',
  },
  otter: {
    fur: '#ab8060',
    back: roundEars('#ab8060', '#8d6548', '#d9b698', [29, 31, 7.5], [93, 30, 8]),
    marks: P('M20 62 Q33 53 50 55 Q70 52 87 62 Q86 84 58 84 Q30 84 20 62 Z', '#f0dcc4', { s: false }) + pads('#fdf3e4', '#dfc8af', '#b79072', 41.4, 65.8),
    nose: nose(46.6, 58.3, 1.22, 1.05) + whiskers('#7d6455'),
    mouthAt: [45.2, 65.8, 0.97, 61.1],
    tail: tube('M74 120 Q98 126 103 108', '#ab8060', 12),
    belly: '#f0dcc4',
  },
  hedgehog: {
    fur: '#f8e4ca',
    marks: muzzle('#fcf1e1', '#dfc5ab', 0.86, 0.92),
    nose: nose(45.1, 58.4, 0.93),
    mouthAt: [44, 65.6, 0.83, 61.4],
    // the spines run from the crown down the back, behind the head and body
    tail:
      P(
        'M45 17 Q46.2 13 52.6 9.5 L54.3 13.8 Q56.4 9.5 63.8 7.4 L64 12.4 Q66.9 8.6 74.8 8 L73.7 13.3 Q77.6 9.8 85.9 11.2 L83 16.5 Q87.9 14.3 95.5 18.3 L90.8 22.4 Q96.1 21.4 102.6 27.1 ' +
          'L96.9 30 Q102.3 30.7 106.7 38.2 L100.5 39.2 Q105.4 41.2 107.8 49.4 L101.5 48.9 Q105.7 52.3 105.5 60.9 L99.7 58.6 Q103.3 62.4 102.2 70.9 L96.6 67.8 Q99.7 71.7 97.8 80 ' +
          'L93 76.9 Q97.3 78.7 99.9 86.8 L93.9 86.7 Q98.5 89 100.3 97.1 L94.6 96.5 Q98.5 99.2 99.4 107.1 L94 106.2 Q96.3 110.3 93.9 117.4 L89.7 115 Q90.8 118.9 87.6 125.2 L84 123 L62 122 L60 60 Z',
        SPINES, { sw: 2.6 },
      ) + L('M91.5 80 l3.6 2.2 M93 111 l-3 3.4', '#7f5f4d', 2.4),
    top:
      P(`M44.5 19.6 L47 13.6 C52 12 56 12.4 61 12.4 C85 12.4 99 28 102.8 47 C104.6 57 102 65 96.5 71 L94 68.4 ${SPINE_EDGE} Z`, SPINES, { s: false }) + L(`M94 68.4 ${SPINE_EDGE}`) +
      L('M62 17.5 l5.6 1.8 M74 18.5 l5 3 M85 25 l4 4.2 M80.5 32 l4.4 3.6 M93.5 36 l2.8 5 M87.5 42.5 l3.6 4.6 M94.5 52 l1.2 5.4', '#7f5f4d', 2.4) +
      C(33, 27.5, 5.8, '#f8e4ca') + C(33.3, 28.3, 2.7, '#f3bfae', { s: false }) + C(75.5, 28.5, 6.6, '#f8e4ca') + C(75.2, 29.3, 3.2, '#f3bfae', { s: false }),
    belly: '#fff2e0',
  },
  pig: {
    fur: '#fac9c8',
    marks: L('M37.6 47.2 q8 -3.2 17 -.4', '#e8b7b3', 1.8),
    snout: (kind) =>
      (kind === 'open' || kind === 'o' ? mouth(kind, [45.4, 71.4, kind === 'o' ? 1 : 0.86]) : '') +
      G(
        (kind === 'open' || kind === 'o' ? '' : L('M34.6 68.6 Q38 73.6 43 71.6 Q50 75.4 58 69.4', INK, 1.9)) +
          P('M42 52 C49 51 56.4 53.4 58 59.4 C59.2 65 53.6 69 43 69.8 Z', '#da9491', { sw: 2.2 }) + E(42.4, 60.9, 9, 8.9, '#f2a6a9', { s: false }) +
          L('M42.4 52 C47.4 52 51.4 54.8 51.4 60.9 C51.4 67 47.4 69.8 42.4 69.8', '#b9686c', 1.5) + L('M42.6 52 C37.6 52 33.2 54.8 33.4 60.9 C33.6 67 37.6 69.8 42.6 69.8', OUT, 2.2) +
          L('M36.6 56.6 Q41.8 53 47.4 56.4', '#f8ccc9', 1.7) + E(39.2, 61.6, 1.35, 2.5, '#a5605f', { s: false }) + E(45.6, 61.6, 1.7, 2.7, '#a5605f', { s: false }),
        'translate(45.6 63.6) scale(0.93) translate(-44 -62)',
      ),
    eyes: [34, 51.4, 68, 52],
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
    mouthAt: [57.6, 69.6, 0.9],
    smile: L('M52 70.4 Q57 73.8 63.4 68.4', INK, 1.9),
    // the trunk's top end is covered with fur so it grows out of the face
    nose:
      tube('M47.4 55 C47.4 66 44 75.5 36.6 75.5 C31.4 75.5 28.8 72.4 29 67.6', '#b9c0d0', 10) +
      P('M36.6 43 H58.8 V56.6 Q56.6 59.4 54 57 L42.4 56.6 Q39 58.6 36.6 55.6 Z', '#b9c0d0', { s: false }) +
      L('M42.6 56.4 q4.6 2.2 9.4 .4 M41.6 61.6 q4.6 3 9.6 1.8 M39 67.4 q3 3.2 7.6 3.4', '#98a0b4', 1.7) + L('M27.2 66.8 q1.7 -1.2 3.4 0', OUT, 1.6),
    eyes: [33, 51.5, 68, 51.8],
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
    eyes: [39.5, 50, 65, 50],
    // its smile is always on; an open mouth comes below it
    snout: (kind) =>
      (kind === 'open' || kind === 'o' ? mouth(kind, [49, 63.9, 0.81]) : '') +
      L('M35 52 q4.5 -7 9 0 M60 52 q5 -7 10 0', '#a7efe2', 3.4) + L('M47.5 58 q4 4 8 0', '#a7efe2', 2.8) +
      E(35, 60, 4, 2.2, '#f6aab4', { s: false, op: 0.7 }) + E(73, 60, 4.4, 2.4, '#f6aab4', { s: false, op: 0.7 }),
    feet: '#a9adb2',
  },

  beaver: {
    fur: '#a27656',
    back: roundEars('#a27656', '#805840', '#d9b698', [31, 28, 8.5], [91, 27, 9]),
    marks: muzzle('#ecd3b6', '#9a6d4e', 1.02),
    // the front teeth hang under a closed mouth, and in an open one
    snout: (kind) =>
      (kind === 'open' ? mouth(kind, [44.7, 65.7]) + beaverTeeth(45.4, 64.8, 0.62)
        : kind === 'o' ? mouth(kind, [44.7, 65.7, 1.15]) + beaverTeeth(45.3, 64.8, 0.45)
        : beaverTeeth(45.4, 67, 1) + mouth(kind, [44.7, 65.7, 1, 61.5])) + nose(45.8, 57.9, 1.17, 1.05),
    tail:
      P('M78 124 C84 112 90 94 101 90 C112 87 119 97 115 108 C110 121 92 130 78 128 Z', '#7a5647') +
      L('M91 109 L104 121 M97 99 L112 112 M109 94 L93 122 M116 102 L102 120', OUT, 1.8),
    belly: '#ecd3b6',
  },
  cow: {
    fur: '#fffaf1',
    back:
      P('M34 25 C27 20 26 11 30 7 C33 10 37 14 44 18 Z M88 25 C95 20 96 11 92 7 C89 10 85 14 78 18 Z', '#ecd3a6') +
      sideEars('#fffaf1', '#8a6a5c', '#f7c3bf', 37, 14),
    marks: P('M62 12 Q55 30 58 44 Q62 63 78 62 Q90 58 106 60 V12 Z M18 40 Q28 36 29 26 L18 20 Z', '#8a6a5c', { s: false }),
    snout: (kind) =>
      P('M28.6 65.4 C28.2 58.4 34 55 42.6 54.8 C52 54.4 62.4 56.4 65 62.6 C67 69.4 57 74.8 44.6 74.8 C35 74.8 29 72 28.6 65.4 Z', '#f8cfc8', { sw: 2.2 }) +
      P('M53 57 C60 58.6 62.6 61.4 62.4 65 C61.6 69.4 56.6 72 51.4 72.8 C56.6 68.6 58 62 53 57 Z', '#e4bab0', { s: false, op: 0.55 }) +
      L('M36.4 63.6 q-1 -3.8 1.8 -3.7 M50.4 63.4 q1.8 -4.2 -2.4 -3.9', '#a5605f', 2.2) + mouth(kind, [43, 66.4, 0.86], L('M34.6 68.2 Q38 71.8 42 68.8 Q47 72 53.4 67.6', INK, 1.9)),
    eyes: [34, 49.6, 68, 50],
    tail: tube('M78 114 Q96 118 101 104', '#fffaf1', 4.5) + P('M97 106 C92 98 97 90 104 88 C110 94 110 103 104 108 Z', '#8a6a5c'),
    belly: '#fbe3dc',
    feet: '#7a5b4f',
  },
  deer: {
    fur: '#d09c70',
    back:
      tube('M41 24 Q34 12 36 1 M36.5 11 Q29 9 27 3', '#a98060', 4.6) + tube('M80 23 Q88 11 86 0 M86 10 Q94 8 96 2', '#a98060', 4.6) +
      sideEars('#d09c70', '#d09c70', '#fbe3cd', 34, 24),
    marks:
      [[61, 25, 2.6], [70, 29, 2.2], [52.5, 29.5, 2], [62, 34, 1.8]].map(([x, y, r]) => C(x, y, r, '#fff1de', { s: false })).join('') +
      paleEyes('#e5c6aa') + muzzle('#fff1de', '#bf8c63', 0.86, 0.95),
    nose: nose(45.3, 57.8, 1.02),
    mouthAt: [44, 65.6, 0.86, 60.9],
    tail:
      P('M76 122 C88 127 104 120 107 104 C96 101 82 106 76 114 Z', '#d09c70') + P('M86 121 C96 118 102 112 103.5 106.5 C96 107 88 112 86 121 Z', '#fff7ea', { s: false }),
    belly: '#fff1de',
    feet: '#6d4c40',
  },
  giraffe: {
    fur: '#f8d993',
    back:
      tube('M46 22 L43 6', '#f8d993', 5) + C(42.5, 4, 5, '#9b6c4e') + tube('M75 21 L79 5', '#f8d993', 5) + C(79.5, 3, 5.4, '#9b6c4e') +
      sideEars('#f8d993', '#f8d993', '#fbe3cd', 34, 20),
    marks:
      P('M54 13 H69 L71 24 Q63 30 54 26 Z M76 14 L96 24 L89 34 Q78 35 75 27 Z M47 15 L49 26 Q42 34 33 31 L28 20 Z M106 38 L91 42 Q89 52 97 57 L106 56 Z M18 38 L28 41 Q30 49 24 53 L16 52 Z', '#cc9969', { s: false }) +
      muzzle('#fff0d8', '#dfbc7f', 1.12, 1.02, 1),
    nose: L('M38.8 60.6 C39 62.2 39.5 62.8 40.3 62.5 M49.3 60.2 C48.9 61.8 48 62.5 46.6 62.3', '#9b6c4e', 2),
    mouthAt: [43.4, 67.4, 1.1],
    tail: tube('M78 114 Q95 119 101 106', '#f8d993', 4.5) + P('M97 107 C93 99 98 92 104 90 C110 95 110 104 104 109 Z', '#9b6c4e'),
    belly: '#fff0d8',
    feet: '#9b6c4e',
  },
  hamster: {
    fur: '#efbd84',
    head: 'hamster',
    back: roundEars('#efbd84', '#f7c3bf', '', [34, 21, 8], [87, 20, 8.6]),
    marks:
      P('M56 12 Q54 32 50 45 Q40 52 30 56 Q22 58 12 54 V84 H112 V54 Q96 60 78 57 Q62 53 60 45 Q63 30 67 12 Z', '#fffaf0', { s: false }) + pads('#fffefa', '#efe5d9', '', 41.7, 65),
    nose: smallNose(44.3, 59.4, 0.86) + L('M39 64 l-7 -.8 M39.4 67 l-6 1.2 M62 64 l12 -1.4 M62 67 l11 1.2', '#b79b80', 1.4),
    mouthAt: [44, 64.2, 0.78, 60.6],
    blushAt: [25, 63, 81, 63],
    tail: C(84, 118, 6, '#f7c3bf'),
    belly: '#fffaf0',
    feet: '#f5b9b2',
  },
  lion: {
    fur: '#f6cb86',
    head: 'lion',
    back: scallop(61, 47, 42, 36, 13, 4.6, '#bd835a') + roundEars('#f6cb86', '#d1a46c', '#fdeacb', [31, 19, 8.5], [91, 18, 9]),
    marks: pads('#fff3dc', '#e2b678', '#c99a68', 42.5, 66.3, true),
    nose: smallNose(47, 60.1, 1.23, '#8a5241', '#6b3b2d'),
    mouthAt: [46.7, 65.9, 1, 62.3],
    pointedEyes: true,
    eyes: [37, 52.4, 66.2, 52.6],
    blushAt: [30.4, 63.4, 79.4, 63.4],
    top: P('M44 27 Q42 17 51 17 Q53 11 61 13 Q69 10 72 17 Q81 17 79 27 Q73 25 70 31 Q65 27 61 33 Q56 27 52 31 Q49 26 44 27 Z', '#bd835a', { sw: 2.2 }),
    tail: tube('M76 119 Q100 124 104 109', '#f6cb86', 5.5) + P('M99 112 C93 103 98 93 107 90 C115 96 115 108 108 114 Z', '#bd835a'),
    belly: '#fff3dc',
  },
  monkey: {
    fur: '#a87b60',
    back:
      C(18, 48, 11, '#a87b60') + C(19, 48.5, 6.4, '#f6d3b3', { s: false }) + C(104, 47, 12, '#a87b60') + C(103, 47.5, 7, '#f6d3b3', { s: false }) +
      L('M21 45 q-4 1 -3.4 5 M101 44 q4.4 1 3.8 5.4', '#d7b192', 1.7),
    marks:
      P('M50 43 C42 34 27 38 26 51 C25 58 28 61 30 65 C33 75 42 77 53 77 C68 77 76 73 79 64 C82 60 82 54 80 49 C76 37 59 34 50 43 Z', '#f9dcc0', { s: false }) +
      E(47, 66.4, 14.3, 8.4, '#fcead6', { s: false }),
    nose: L('M41.7 60.1 C42 61.2 42.5 61.4 43.3 60.8 M47.7 59.9 C47.2 61 46.5 61.3 45.6 60.8', '#8a5a48', 1.8),
    mouthAt: [45.2, 66.6],
    smile: L('M38.4 66.3 C42.5 70.4 47.6 70.1 54.1 65.5', INK, 2),
    eyes: [36, 52, 66, 52.4],
    blushAt: [29.5, 62, 77, 62],
    top:
      P('M54 19 Q49 11 56 7 Q57 11 60 12 Q61 4 69 5 Q66 9 68 13 Q72 11 75 14 Q71 16 70 20 Q62 16 54 19 Z', '#a87b60', { sw: 2.2 }) +
      P('M55 21 Q62 17 69 21 L69 24 L55 24 Z', '#a87b60', { s: false }),
    tail: tube('M76 118 Q100 126 104 106 Q106 90 95 91 Q88 93 92 100', '#a87b60', 5.5),
    belly: '#f9dcc0',
    feet: '#f6d3b3',
  },
  owl: {
    fur: '#b8926f',
    back: sym(P('M29 38 C20 32 12 25 9 14 C15 15 18 16 20 18 C20 14 21 12 23 9 C31 12 43 15 50 21 Z', '#8c6a50'), 61),
    marks:
      P('M61 10 L50 44 L36 30 L20 34 L20 8 Z M61 10 L50 44 L70 28 L104 36 L104 8 Z', '#a37c5b', { s: false }) +
      C(34.5, 53, 14.5, '#fff3de', { s: false }) + C(67.5, 53.5, 16.5, '#fff3de', { s: false }) + E(50, 65, 16, 8, '#fff3de', { s: false }) +
      L(
        'M30.7 63.4 L29.9 65.7 M26.7 60.8 L25 62.5 M24.1 56.8 L21.8 57.6 M23.5 52 L21.1 51.8 M25 47.5 L22.8 46.3 M28.2 44 L26.8 42 M32.6 42.1 L32.2 39.7 ' +
          'M69.7 41.2 L70.2 38.4 M74.7 43.2 L76.3 40.9 M78.4 47.2 L80.8 45.8 M80 52.4 L82.8 52.2 M79.3 57.8 L81.9 58.7 M76.4 62.4 L78.4 64.4 M71.8 65.3 L72.7 67.9',
        '#dcc09a', 1.7,
      ),
    snout: owlBeak,
    eyes: [35.4, 52.6, 67, 53],
    iris: '#d9a03c',
    blushAt: [29, 67, 77, 67.4],
    tail: P('M84 88 C100 92 104 108 94 120 L80 122 Z', '#8c6a50') + P('M76 124 C86 126 97 121 100 112 C91 108 82 108 77 113 Z', '#8c6a50'),
    belly: '#fbead0',
    feet: '#eeb872',
  },
  redpanda: {
    fur: '#cf7a50',
    limb: '#6f5048',
    back: pointEars('#fff5e6', '#cf7a50'),
    marks:
      E(34, 41.5, 5.4, 3.4, '#fff5e6', { s: false, t: 'rotate(-14 34 41.5)' }) + E(69, 41, 6.2, 3.8, '#fff5e6', { s: false, t: 'rotate(14 69 41)' }) +
      P('M16 56 Q26 54 30 62 Q33 72 40 80 L18 82 Z M106 56 Q86 54 78 62 Q74 74 66 81 L104 82 Z', '#fff5e6', { s: false }) +
      L('M33 58 Q29 66 31 74 M69 58 Q73 66 71 74', '#b16945', 2.6, { op: 0.6 }) + muzzle('#fff5e6', '#be704a', 0.88),
    nose: nose(45.1, 58, 0.93),
    mouthAt: [44, 65.2, 0.92, 60.5],
    blushAt: [25, 65, 82, 65],
    tail: tube('M76 118 Q105 123 104 94', '#cf7a50', 13) + L('M89.5 115 L89 124.5 M98.5 110 L106 116 M99.5 100 L108.5 101.5', '#f2c9a0', 4.4),
    belly: '#6f5048',
  },
  sloth: {
    fur: '#bfa78f',
    marks:
      P('M50 38 C38 32 23 40 23 55 C23 71 37 77 54 77 C74 77 86 70 86 55 C86 39 64 31 50 38 Z', '#f8e9d3', { s: false }) +
      P('M41 50 C36 45 26 50 21 62 C28 65 38 62 42 56 Z M61 50 C67 44 80 50 88 62 C80 66 66 63 60 56 Z', '#7d6455', { s: false }) +
      P('M59.2 61.8 C59.2 66.7 53.4 70.9 46.3 71 C40 71.1 34.9 67.2 34.9 62.2 C35.9 57.3 42.4 53.1 48.7 53 C55.3 52.9 59.8 56.8 59.2 61.8 Z', '#e6d3bc', { s: false }),
    nose: nose(46, 58.3, 1.06),
    mouthAt: [45, 66.4, 0.95],
    smile: L('M37.9 66.2 C42.4 70.4 48.3 70.1 55.6 65.4 M44.7 62.1 L44.9 68.3', INK, 1.9),
    eyeSize: 0.96,
    lids: '#fff6ea',
    blushAt: [27, 68, 80, 68],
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
    marks: paleEyes('#eecfb8') + muzzle('#fff3e0', '#c38158', 0.95, 1.02) + L('M56 18 Q55 25 53 31 M66 18 Q66 25 65 31', '#a46845', 3),
    nose: nose(44.9, 58.4, 0.87),
    mouthAt: [44, 65.2, 0.86, 60.5],
    tail:
      P('M74 128 C90 137 110 131 114 114 C117 101 111 92 113 84 C115 78 122 78 122 70 C122 57 105 54 98 63 C90 73 95 86 94 96 C93 106 84 110 74 112 Z', '#d58f62') +
      L('M88 123 Q104 121 104 104 Q103 90 103 80 Q103 70 111 70', '#f2c59f', 4.5),
    belly: '#fff3e0',
  },
  turtle: {
    fur: '#9fd0bb',
    marks:
      C(60, 25, 3.6, '#7fb8a1', { s: false }) + C(70, 28.5, 2.6, '#7fb8a1', { s: false }) + C(52, 30, 2.4, '#7fb8a1', { s: false }) + muzzle('#d6ecdb', '#98b59f', 1.12, 0.96, 2),
    nose: L('M41.5 57.1 C41.8 58 42.3 58.3 43 57.9 M47.9 56.9 C47.4 57.8 46.7 58.1 45.9 57.7', '#4f8a76', 1.7),
    mouthAt: [44.3, 65],
    smile: L('M35.9 65.9 C37.9 67.9 40.6 67.6 44.3 65 C49.3 67.2 54.8 67.2 60.7 64.7', INK, 2.1),
    // the domed shell is on its back only, with a cream rim against the body
    tail:
      P('M78 120 Q92 133 101 127 Q97 118 86 113 Z', '#9fd0bb') + P('M62 75 C84 66 105 79 107.5 98 C109.5 114 99 126 82 126 Z', '#c69269') +
      L('M89 74.5 L95 85 L101.5 83.6 M95 85 L99.6 99.5 L106 100.4 M99.6 99.5 L95.6 113 L99.4 117.4 M95.6 113 L92 114.6', '#966a4b', 2.4) +
      P('M62 75 C80 73 91 83 93 98 C94.5 111 90 121 82 127.5 L62 127 Z', '#f6e0b2'),
    belly: '#f8e9c8',
  },
};
