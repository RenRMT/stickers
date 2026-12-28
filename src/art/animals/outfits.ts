// Clothing: bodies (shirt colour + decoration), hats, face accessories.
// Body silhouette spans roughly x 41..79, y 78..124 in the 120-wide animal canvas.

import { C, E, L, P, R, sparkle, star, sym, tube, OUT, shade } from '../svg';

export const BODY_PATH = 'M43 78 C39 96 39 116 44 124 L76 124 C81 116 81 96 77 78 Z';

export interface Body {
  /** shirt / sleeve colour */
  top: string;
  /** leg colour */
  legs?: string;
  shoes?: string;
  /** behind the body (backpacks, capes, coat tails) */
  back?: string;
  /** on top of the body */
  deco?: string;
  /** collar / scarf, drawn above the body but under the head */
  neck?: string;
  /** replaces the default body silhouette */
  shape?: string;
}

const buttons = (color: string, ys = [92, 102, 112]) => ys.map((y) => C(60, y, 2.2, color, { sw: 1.4 })).join('');
const scarf = (c: string) => tube('M42 80 Q60 90 78 80', c, 8) + R(64, 82, 8, 16, 3, c, { t: 'rotate(-12 68 90)' });

export const BODIES: Record<string, (c?: string) => Body> = {
  tee: (c = '#7fb7dd') => ({ top: c, legs: '#5d6f8f' }),
  safari: () => ({
    top: '#d8c08b', legs: '#b59b66', shoes: '#7a5636',
    deco: R(45, 95, 10, 9, 2, '#c7a96f', { sw: 1.6 }) + R(65, 95, 10, 9, 2, '#c7a96f', { sw: 1.6 }) + L('M60 80 V122', OUT, 1.5),
    back: R(36, 82, 48, 32, 9, '#a2c27a'),
  }),
  space: () => ({
    top: '#f5f7fa', legs: '#f5f7fa', shoes: '#9aa6b2',
    back: R(34, 80, 52, 36, 10, '#cdd6df') + C(37, 86, 3, '#ffb3c6', { sw: 1.4 }),
    deco: R(51, 90, 18, 13, 3, '#a8e0ef', { sw: 1.8 }) + C(56, 96, 1.8, '#ff8fa3', { s: false }) + C(64, 96, 1.8, '#ffd166', { s: false }) + L('M44 114 H76', '#cdd6df', 3),
  }),
  puffer: (c = '#ff8fab') => ({
    top: c, legs: '#5b6aa8', shoes: '#ffffff',
    deco: L('M43 92 Q60 96 77 92 M42 104 Q60 108 78 104 M43 116 Q60 119 77 116', shade(c, -0.2), 2) + L('M60 80 V123', shade(c, -0.3), 1.8),
  }),
  coat: (c = '#d9534f') => ({
    top: c, legs: '#3c3747', shoes: '#2b2630',
    back: P('M46 110 L40 132 L52 126 Z M74 110 L80 132 L68 126 Z', c),
    deco: buttons('#ffd45c') + P('M53 80 L60 88 L67 80', '#ffffff', { sw: 1.8 }) + P('M55 84 L60 87 L65 84 L60 90 Z', OUT, { s: false }),
  }),
  clown: () => ({
    top: '#ffd34d', legs: '#7fc8f8', shoes: '#ff5c7a',
    deco: [[50, 96, '#ff5c7a'], [69, 92, '#5cc9a7'], [62, 108, '#7a8cff'], [49, 114, '#5cc9a7'], [72, 114, '#ff5c7a']]
      .map(([x, y, c]) => C(x as number, y as number, 3.4, c as string, { s: false })).join(''),
    neck: P('M38 80 Q44 74 50 80 Q55 74 60 80 Q65 74 70 80 Q76 74 82 80 Q76 90 70 84 Q65 90 60 84 Q55 90 50 84 Q44 90 38 80 Z', '#ffffff', { sw: 2 }),
  }),
  leotard: (c = '#ff7eb6') => ({
    top: c, legs: c, shoes: '#ffffff',
    deco: star(60, 100, 8, '#ffe066', { sw: 1.6 }) + sparkle(48, 112, 3) + sparkle(72, 88, 3),
  }),
  wetsuit: () => ({
    top: '#2f7389', legs: '#2f7389', shoes: '#f7b24a',
    deco: L('M60 80 V120', '#ffd166', 2.2) + L('M43 100 H48 M72 100 H77', '#7fd3e6', 3),
    back: R(38, 80, 16, 30, 7, '#f7b24a') + R(66, 80, 16, 30, 7, '#f7b24a'),
  }),
  chef: () => ({
    top: '#ffffff', legs: '#4d4d5c', shoes: '#2b2b33',
    deco: [92, 102, 112].map((y) => C(54, y, 1.8, '#c9ccd6', { sw: 1.2 }) + C(66, y, 1.8, '#c9ccd6', { sw: 1.2 })).join(''),
    neck: P('M48 79 L60 90 L72 79 Z', '#ff6b6b', { sw: 2 }),
  }),
  apron: (c = '#ff9fb2') => ({
    top: '#fff3d6', legs: '#6a7bb0',
    deco: P('M47 88 L73 88 L76 123 L44 123 Z', c, { sw: 2 }) + R(53, 102, 14, 9, 3, shade(c, 0.35), { sw: 1.6 }) + L('M47 88 L42 81 M73 88 L78 81', OUT, 2),
  }),
  stripes: (c = '#4f7fbf') => ({
    top: '#ffffff', legs: '#3d3a4a', shoes: '#5c3d2e',
    deco: L('M44 90 H76 M43 101 H77 M43 112 H77', c, 4.5),
  }),
  flannel: (c = '#d9534f') => ({
    top: c, legs: '#5d6f8f', shoes: '#7a5636',
    deco: L('M44 92 H76 M43 108 H77 M51 80 V123 M69 80 V123', shade(c, -0.3), 2.5, { op: 0.6 }) + buttons('#fff2d6', [90, 100, 110]),
  }),
  labcoat: () => ({
    top: '#ffffff', legs: '#5d6f8f',
    shape: 'M43 78 C38 98 37 120 42 130 L78 130 C83 120 82 98 77 78 Z',
    deco: L('M54 80 L60 98 L66 80 M60 98 V128', '#c9ccd6', 2) + R(65, 108, 9, 8, 2, '#eef1f6', { sw: 1.5 }) + L('M68 108 v-5', '#5aa9e6', 2),
  }),
  scrubs: (c = '#5cc9b5') => ({
    top: c, legs: c, shoes: '#ffffff',
    deco: P('M52 80 L60 92 L68 80', 'none', { sw: 2 }) + R(64, 98, 9, 8, 2, shade(c, -0.15), { sw: 1.5 }),
  }),
  leather: () => ({
    top: '#3a3540', legs: '#4c5a7a', shoes: '#2b2630',
    deco: P('M52 80 L60 94 L68 80', '#ffffff', { sw: 1.8 }) + L('M60 94 V122', '#c0c0c8', 2) + C(48, 108, 1.6, '#c0c0c8', { s: false }) + C(72, 108, 1.6, '#c0c0c8', { s: false }),
  }),
  overalls: (c = '#5b8fd6') => ({
    top: '#fff3d6', legs: c, shoes: '#7a5636',
    deco: P('M46 98 L74 98 L77 123 L43 123 Z', c, { sw: 2 }) + L('M49 98 L47 80 M71 98 L73 80', OUT, 2) + L('M49 98 L47 80 M71 98 L73 80', c, 1) +
      C(49, 99, 2, '#ffd45c', { sw: 1.2 }) + C(71, 99, 2, '#ffd45c', { sw: 1.2 }) + R(55, 104, 10, 8, 2, shade(c, -0.15), { sw: 1.5 }),
  }),
  robe: (c = '#7b5aa6') => ({
    top: c, legs: c,
    shape: 'M43 78 C37 98 35 120 38 132 L82 132 C85 120 83 98 77 78 Z',
    deco: star(66, 110, 5, '#ffe066', { sw: 1.4 }) + sparkle(52, 100, 3.5, '#ffe066') + sparkle(54, 122, 2.5, '#ffe066'),
  }),
  cape: () => ({
    top: '#3a3540', legs: '#3a3540',
    back: P('M40 80 Q26 112 32 132 L88 132 Q94 112 80 80 Z', '#d94f5c'),
    neck: P('M38 76 L48 90 L60 82 L72 90 L82 76 Z', '#2b2630', { sw: 2 }),
    deco: P('M54 84 L60 98 L66 84 Z', '#ffffff', { sw: 1.6 }) + C(60, 90, 2, '#d94f5c', { s: false }),
  }),
  pumpkin: () => ({
    top: '#f79a3e', legs: '#3c7d4a',
    shape: 'M40 84 Q30 104 42 122 Q60 132 78 122 Q90 104 80 84 Q60 74 40 84 Z',
    deco: L('M50 84 Q44 104 50 124 M70 84 Q76 104 70 124 M60 80 V128', '#c8661c', 2) + P('M53 100 l4 -5 l4 5 Z M63 100 l4 -5 l4 5 Z', '#5a3a1a', { s: false }) + P('M51 108 Q60 116 69 108 L66 112 L63 109 L60 113 L57 109 L54 112 Z', '#5a3a1a', { s: false }),
  }),
  sweater: (c = '#9ccf8a') => ({
    top: c, legs: '#5d6f8f', shoes: '#7a5636',
    deco: L('M43 100 H77', '#ffffff', 4) + L('M48 100 l3 -3 l3 3 l3 -3 l3 3 l3 -3 l3 3 l3 -3', shade(c, -0.3), 1.6),
  }),
  scout: () => ({
    top: '#8fb76a', legs: '#6c7d4a', shoes: '#7a5636',
    neck: P('M46 79 L60 98 L74 79 Z', '#ffb347', { sw: 2 }) + C(60, 88, 3, '#d98a2a', { sw: 1.4 }),
    deco: R(45, 100, 9, 8, 2, '#79a157', { sw: 1.5 }) + R(66, 100, 9, 8, 2, '#79a157', { sw: 1.5 }) + C(70, 112, 3, '#ffd45c', { sw: 1.2 }),
  }),
  vest: (c = '#c98f55') => ({
    top: '#ffffff', legs: '#6b5a4a', shoes: '#5c3d2e',
    deco: P('M43 80 L55 80 L58 123 L44 123 Z M77 80 L65 80 L62 123 L76 123 Z', c, { sw: 2 }) + R(46, 98, 8, 7, 2, shade(c, -0.15), { sw: 1.4 }),
  }),
  uniform: (c = '#3d5a99') => ({
    top: c, legs: shade(c, -0.25), shoes: '#2b2630',
    deco: buttons('#ffd45c') + L('M43 112 H77', '#2b2630', 3) + R(55, 109, 10, 6, 1.5, '#ffd45c', { sw: 1.4 }) + L('M44 86 l6 2', '#ffd45c', 2),
  }),
  hoodie: (c = '#ffb37a') => ({
    top: c, legs: '#5d6f8f', shoes: '#ffffff',
    back: P('M36 74 Q60 64 84 74 L80 88 Q60 82 40 88 Z', shade(c, -0.12)),
    deco: R(50, 104, 20, 10, 4, shade(c, -0.1), { sw: 1.6 }) + L('M55 82 v8 M65 82 v8', '#ffffff', 1.8),
  }),
  dress: (c = '#ff8fb8') => ({
    top: c, legs: '#fff3d6', shoes: '#ff5c7a',
    shape: 'M45 78 C42 92 36 112 34 122 Q60 130 86 122 C84 112 78 92 75 78 Z',
    deco: L('M37 118 Q60 126 83 118', '#ffffff', 2.5) + sparkle(52, 98, 3) + sparkle(68, 108, 3) + sparkle(56, 114, 2.5),
  }),
  mummy: () => ({
    top: '#f1ead9', legs: '#f1ead9',
    deco: L('M43 88 L77 84 M42 98 L78 102 M42 110 L78 106 M44 120 L76 122', '#c9bea4', 2),
  }),
  bandage: (c = '#ffffff') => ({ top: c, legs: '#5d6f8f', deco: R(48, 96, 10, 10, 2, '#ffffff', { sw: 1.4 }) + L('M53 98 v6 M50 101 h6', '#ff6b6b', 1.6) }),
  none: () => ({ top: '' }),
};

// ---------------------------------------------------------------------------------------
// Hats & head accessories (drawn after the face). Head top is around y = 20.

export const HATS: Record<string, string> = {
  safari:
    E(60, 33, 41, 7.5, '#d9c18a') + P('M31 33 Q30 15 60 13 Q90 15 89 33 Z', '#ead8aa') + L('M33 27 Q60 22 87 27', '#a5814f', 4),
  cap: P('M32 32 Q32 12 62 12 Q92 12 92 32 Z', '#ff6b6b') + P('M64 31 Q42 25 22 33 Q42 38 64 35 Z', '#e04f55') + C(62, 13, 3, '#e04f55', { sw: 1.6 }),
  beret: P('M30 30 Q34 10 62 12 Q88 14 86 28 Q60 22 30 30 Z', '#d9534f') + L('M60 12 l2 -5', OUT, 2.5),
  headset: tube('M40 26 Q60 6 90 40', '#5b6b7a', 4) + R(84, 36, 13, 21, 6, '#5b6b7a') + L('M88 56 Q76 70 44 70', OUT, 2.2) + C(43, 70, 3, '#5b6b7a', { sw: 1.6 }),
  headphones: tube('M38 26 Q60 4 92 38', '#ff7eb6', 5) + R(84, 34, 15, 23, 7, '#ff7eb6'),
  beanie: (() => {
    const c = '#5cc9a7';
    return P('M26 38 Q26 10 60 10 Q94 10 94 38 Z', c) + R(24, 31, 72, 11, 5.5, shade(c, -0.18)) + L('M40 14 v18 M50 11 v21 M60 10 v22 M70 11 v21 M80 14 v18', shade(c, -0.18), 1.6) + C(60, 8, 7, '#ffffff');
  })(),
  beanieRed: P('M26 38 Q26 10 60 10 Q94 10 94 38 Z', '#ff6b6b') + R(24, 31, 72, 11, 5.5, '#e04f55') + C(60, 8, 7, '#ffffff'),
  goggles: tube('M26 32 Q60 22 96 32', '#4f5d75', 4) + R(30, 22, 17, 12, 6, '#8fd3ff') + R(50, 21, 21, 13, 6.5, '#8fd3ff') + L('M33 26 l4 -2 M54 25 l5 -2', '#ffffff', 2),
  tophat: E(60, 25, 30, 6, '#3a3340') + R(42, -4, 36, 29, 4, '#3a3340') + R(42, 14, 36, 7, 0, '#d9534f'),
  party: P('M47 26 L60 -4 L73 26 Z', '#7a8cff') + C(55, 16, 2.2, '#ffe066', { s: false }) + C(64, 8, 2.2, '#ff5c7a', { s: false }) + C(62, 20, 2.2, '#5cc9a7', { s: false }) + C(60, -5, 5, '#ffe066'),
  headband: tube('M30 40 Q58 18 96 34', '#ff7eb6', 5) + star(84, 26, 6, '#ffe066', { sw: 1.4 }),
  chef: R(38, 20, 44, 12, 3, '#ffffff') + P('M40 22 Q28 8 42 4 Q48 -8 60 -2 Q72 -8 78 4 Q92 8 80 22 Z', '#ffffff'),
  tricorn: P('M40 24 Q60 -4 80 24 Z', '#3a3340') + P('M20 30 Q40 14 60 22 Q80 14 100 30 Q80 26 60 34 Q40 26 20 30 Z', '#3a3340') + C(60, 16, 4, '#ffffff', { sw: 1.4 }) + L('M24 29 Q42 18 60 25 Q78 18 96 29', '#ffd45c', 1.6),
  bandana: P('M26 34 Q28 12 60 12 Q92 12 94 34 Q60 26 26 34 Z', '#d94f5c') + P('M92 30 L104 26 L100 38 Z', '#d94f5c') + C(46, 22, 2, '#ffffff', { s: false }) + C(64, 18, 2, '#ffffff', { s: false }) + C(78, 24, 2, '#ffffff', { s: false }),
  captain: P('M34 30 Q34 14 62 14 Q90 14 90 30 Z', '#ffffff') + R(34, 24, 56, 8, 3, '#2f3b55') + P('M62 31 Q40 33 24 38 Q40 41 64 35 Z', '#2f3b55') + C(54, 22, 3.5, '#ffd45c', { sw: 1.4 }),
  conductor: P('M34 30 Q34 14 62 14 Q90 14 90 30 Z', '#3d5a99') + R(34, 24, 56, 8, 3, '#2b3d6b') + P('M62 31 Q40 33 24 38 Q40 41 64 35 Z', '#2b2630') + R(48, 17, 10, 6, 1.5, '#ffd45c', { sw: 1.4 }),
  straw: E(60, 29, 45, 9, '#f3d27a') + P('M36 29 Q38 10 60 10 Q82 10 84 29 Z', '#f3d27a') + L('M37 24 Q60 18 83 24', '#e85d75', 4.5) + L('M30 32 l4 -2 M86 32 l4 -2', '#d9b45c', 1.5),
  witch: E(60, 28, 42, 8, '#6b4a9c') + P('M38 28 Q48 4 66 -10 Q66 6 82 28 Z', '#6b4a9c') + L('M41 23 Q60 18 80 23', '#ffd45c', 4) + star(72, 6, 4, '#ffe066', { sw: 1.2 }),
  scout: E(60, 32, 42, 7, '#a2884f') + P('M36 32 Q36 14 50 12 L60 18 L70 12 Q84 14 84 32 Z', '#b89a5c') + L('M37 27 Q60 22 83 27', '#6c5530', 3.5),
  nurse: P('M42 26 Q42 14 62 14 Q82 14 82 26 Z', '#ffffff') + L('M58 16 v8 M54 20 h8', '#ff6b6b', 2.4),
  mirror: tube('M30 34 Q60 16 96 34', '#e4e7ee', 3) + C(46, 24, 8, '#cfe9f7') + C(46, 24, 3.5, '#ffffff', { s: false }),
  crown: P('M40 25 L42 6 L51 15 L60 3 L69 15 L78 6 L80 25 Z', '#ffd45c') + C(60, 18, 3, '#ff5c7a', { sw: 1.4 }) + C(48, 19, 2, '#5cc9a7', { s: false }) + C(72, 19, 2, '#5cc9a7', { s: false }),
  flower: C(78, 24, 6, '#ff8fb8') + C(85, 20, 6, '#ff8fb8') + C(86, 28, 6, '#ff8fb8') + C(79, 32, 6, '#ff8fb8') + C(82, 26, 4, '#ffe066'),
  bow: P('M60 22 L46 12 Q40 22 46 32 Z M60 22 L74 12 Q80 22 74 32 Z', '#ff6b8b') + C(60, 22, 4.5, '#ff6b8b'),
  spiky: P('M28 36 L30 18 L38 26 L42 8 L50 22 L58 4 L64 20 L74 6 L76 22 L86 12 L88 28 L92 36 Q60 26 28 36 Z', '#4a4552'),
  ears: sym(E(36, 14, 6, 12, '#4a4552', { t: 'rotate(-20 36 14)' })) + tube('M30 30 Q60 10 90 30', '#4a4552', 3),
  hood: P('M22 58 Q14 6 60 4 Q106 6 98 58 Q90 30 60 26 Q30 30 22 58 Z', '#4a4552'),
  helmetHard: P('M28 34 Q28 10 60 10 Q92 10 92 34 Z', '#ffd45c') + R(24, 30, 72, 7, 3.5, '#f2b93b') + L('M60 10 V30', '#f2b93b', 3),
  diver: '', // handled as face accessory
};

// Face accessories (drawn after face, before hat)
export const FACE: Record<string, string> = {
  sunglasses: R(33, 44, 14, 11, 5, '#2b2630') + R(51, 44, 18, 12, 5, '#2b2630') + L('M47 48 h4 M69 48 L88 44', OUT, 2.2) + L('M54 47 l5 -1', '#ffffff', 1.8, { op: 0.8 }),
  glasses: E(40, 49, 5.5, 7, 'none', { sw: 2 }) + C(58, 50, 7.5, 'none', { sw: 2 }) + L('M45.5 49 h5 M65.5 49 L88 45', OUT, 2),
  mask: R(28, 40, 42, 20, 10, '#bfeaff', { fo: 0.55 }) + tube('M70 48 H96', '#4f5d75', 3) + tube('M96 52 V22', '#f7b24a', 4),
  goggles: R(32, 42, 14, 15, 7, '#ffe066', { fo: 0.6 }) + R(50, 42, 20, 16, 8, '#ffe066', { fo: 0.6 }) + L('M46 50 h4 M70 49 L90 46', OUT, 2.4),
  monocle: C(58, 50, 8, '#e6f6ff', { fo: 0.4, sw: 2 }) + L('M64 56 Q68 68 64 76', '#ffd45c', 1.5),
  eyepatch: E(58, 50, 7, 6, OUT, { s: false }) + L('M30 40 L96 58', OUT, 2),
  bandage: R(66, 24, 16, 7, 2, '#ffffff', { sw: 1.6, t: 'rotate(-20 74 28)' }),
  cone: '', // handled as neck
  scarf: '', // handled as neck
  whiskers: L('M44 63 l-10 -2 M44 66 l-10 2 M76 63 l10 -2 M76 66 l10 2', OUT, 1.2),
};

export const NECK: Record<string, string> = {
  scarf: scarf('#ff6b6b'),
  scarfBlue: scarf('#5b8fd6'),
  bowtie: P('M60 82 L50 76 L50 88 Z M60 82 L70 76 L70 88 Z', '#ff5c7a', { sw: 2 }) + C(60, 82, 2.8, '#ff5c7a', { sw: 1.6 }),
  cone: P('M22 84 Q60 66 98 84 L86 64 Q60 54 34 64 Z', '#e7f4ff', { fo: 0.85 }),
  stethoscope: L('M48 80 Q46 98 56 102 Q60 104 64 102 Q74 98 72 80', '#5b6b7a', 2.2) + C(60, 106, 3.5, '#c9ccd6', { sw: 1.6 }),
  medal: L('M54 80 L60 94 L66 80', '#5b8fd6', 3) + C(60, 98, 5, '#ffd45c', { sw: 1.6 }),
  lei: [44, 50, 56, 62, 68, 74].map((x, i) => C(x, 82 + Math.sin(i / 1.6) * 3, 4, i % 2 ? '#ff8fb8' : '#ffe066', { sw: 1.4 })).join(''),
  camera: L('M46 80 L56 96 M74 80 L64 96', OUT, 2) + R(52, 93, 16, 11, 3, '#4f5d75') + C(60, 98.5, 3.5, '#bfeaff', { sw: 1.4 }),
  lanyard: L('M48 80 L58 100 M72 80 L62 100', '#5cc9a7', 2.5) + R(54, 98, 12, 14, 2, '#ffffff', { sw: 1.6 }) + R(57, 101, 6, 4, 1, '#ff9fb2', { s: false }),
};

export const HELMET =
  C(60, 50, 43, '#c4ecff', { fo: 0.32, sw: 2.6 }) + L('M30 34 Q36 18 52 12', '#ffffff', 4, { op: 0.9 }) + L('M86 70 Q90 64 92 56', '#ffffff', 3, { op: 0.7 }) +
  P('M34 78 Q60 90 86 78 L84 86 Q60 96 36 86 Z', '#e8eef3', { sw: 2.2 });
