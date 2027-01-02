// Clothing: bodies (shirt colour + decoration), hats, face accessories.
// The body is a pear, roughly x 35..86, y 74..128 in the 120-wide animal canvas. Decoration is
// clipped to it, so hems and stripes can simply run past the sides.

import { WHISKERS, type EyesAt } from './features';
import { C, CREAM, E, L, P, R, sparkle, star, sym, tube, G, OUT, shade } from './pen';
import { clip, outline } from '../objects/props/parts';

export const BODY_PATH = 'M46 74 C38 88 33 106 37 119 Q39 128 48 128 L73 128 Q82 128 84 119 C87 106 82 88 74 74 Z';

export interface Body {
  /** shirt / sleeve colour */
  top: string;
  /** false: bare arms */
  sleeves?: false;
  /** leg colour */
  legs?: string;
  shoes?: string;
  /** behind the body (backpacks, capes) */
  back?: string;
  /** a long cape, behind the tail as well */
  cape?: string;
  /** on top of the body */
  deco?: string;
  /** collar / scarf, drawn above the body but under the head */
  neck?: string;
  /** replaces the default body silhouette (not shaded or clipped) */
  shape?: string;
}

/** For clothes drawn right on the character: undoes the turn that base.ts gives to decoration (DECO_T). */
const inPlace = (svg: string) => G(svg, 'translate(60 0) scale(1.08696 1) translate(-57 0)');

const DENIM = '#5d6f8f';
const BOOTS = '#7a5636';
const BLACK = '#5f545c';
const BRASS = '#fddb96';

const buttons = (color: string, ys = [92, 103, 114]) => ys.map((y) => C(60, y, 2.2, color, { sw: 1.4 })).join('');
/** ribbed knit hem along the bottom of the body */
const hem = (c: string) =>
  P('M28 119 Q60 126 94 119 V134 H28 Z', shade(c, -0.1), { sw: 1.8 }) +
  L('M42 124 v5 M49 125 v5 M56 125.5 v5 M63 125.5 v5 M70 125 v5 M77 124 v5', shade(c, -0.25), 1.5);
const chestPocket = (c: string) => R(57, 97, 12, 10, 3, shade(c, 0.3), { sw: 1.6 }) + L('M57 100.5 h12', shade(c, -0.19), 1.4);
const stitches = (c: string) => {
  const row = (x0: number, y: number) => Array.from({ length: 7 }, (_, i) => `M${x0 + i * 8} ${y} l2 2.6 l2 -2.6`).join(' ');
  return L(`${row(36, 90)} ${row(40, 112)}`, shade(c, -0.17), 1.5);
};
const heart = (x: number, y: number, k: number, c: string) =>
  P(`M${x} ${y + 4 * k} q${-7 * k} ${-5 * k} ${-4 * k} ${-8.4 * k} q${2.4 * k} ${-2 * k} ${4 * k} ${0.8 * k} q${1.6 * k} ${-2.8 * k} ${4 * k} ${-0.8 * k} q${3 * k} ${3.4 * k} ${-4 * k} ${8.4 * k} Z`, c, { s: false });
const scarf = (c: string) => tube('M42 80 Q60 92 78 80', c, 8) + R(64, 83, 9, 17, 3.5, c, { t: 'rotate(-12 68 90)' });

/** coloured shirt with white hoops */
const hoops = L('M26 88 Q60 93 96 88 M26 100 Q60 105 96 100 M26 112 Q60 117 96 112', CREAM, 5);
/** trimmed top with stars all over */
const starry = (trim: string) =>
  L('M30 112 Q60 121 92 112', trim, 4) + L('M50 78 Q60 88 71 78', trim, 5) +
  [[48, 100], [66, 96], [76, 105], [56, 108]].map(([x, y]) => star(x, y, 4.4, trim, { s: false })).join('');
const longCape = (c: string) =>
  P('M44 78 C30 92 24 112 20 128 Q30 134 42 128 L78 128 Q92 134 102 126 C96 110 90 92 76 78 Z', c) +
  P('M76 78 C90 92 96 110 102 126 Q92 134 84 130 C84 110 82 92 72 80 Z', shade(c, -0.14), { s: false }) +
  P('M44 78 C30 92 24 112 20 128 Q30 134 42 128 L78 128 Q92 134 102 126 C96 110 90 92 76 78 Z', 'none');
const cardigan = (c: string): Body => ({
  top: c, legs: '#8a6a55', shoes: BOOTS,
  deco:
    P('M50 72 Q60 96 60 132 M72 72 Q61 96 60 132', CREAM, { sw: 2 }) + P('M51 72 Q60 90 60.5 104 Q61 90 71 72 Z', CREAM, { s: false }) + hem(c) +
    L('M50 72 Q60 96 60.5 122 M72 72 Q61 96 60.5 122', OUT, 2) + C(56.6, 104, 2, BRASS, { sw: 1.3 }) + C(56.8, 113, 2, BRASS, { sw: 1.3 }),
});

const ROBE = 'M46 74 C38 90 30 110 29.5 124 Q29.5 132 38 132.5 Q60 134 84 132.5 Q92 132 92 124 C91 108 82 90 74 74 Z';

export const BODIES: Record<string, (c?: string) => Body> = {
  tee: (c = '#86b7d7') => ({ top: c, legs: '#7b87a3', shoes: '#9a7259', deco: hem(c) + chestPocket(c) }),
  safari: () => ({
    top: '#d8c18f', legs: '#b59c6a', shoes: BOOTS,
    deco: L('M60 74 V123', OUT, 1.8) + R(45.5, 95, 10, 10, 2.5, '#c7aa75', { sw: 1.8 }) + R(65, 95, 10, 10, 2.5, '#c7aa75', { sw: 1.8 }),
    back: R(36, 82, 50, 34, 11, '#a5c17e'),
  }),
  space: () => ({
    top: '#f5f7fa', legs: '#f5f7fa', shoes: '#9aa6b2',
    back: R(33, 80, 54, 38, 12, '#cdd6df'),
    deco: R(50, 92, 20, 14, 4, '#ade0ec', { sw: 1.8 }) + C(56, 99, 1.8, '#f896a4', { s: false }) + C(64, 99, 1.8, '#fbd37c', { s: false }) + L('M28 116 H94', '#cdd6df', 3),
  }),
  puffer: (c = '#f896ab') => ({
    top: c, legs: '#5f6ba2', shoes: CREAM,
    deco: L('M28 91 Q60 97 94 91 M28 104 Q60 110 94 104 M28 117 Q60 122 94 117', shade(c, -0.2), 2.2) + L('M60 76 V128', shade(c, -0.3), 1.8),
  }),
  coat: (c = '#cb5d56') => ({
    top: c, legs: '#3c3747', shoes: '#2b2630',
    deco: P('M51 72 L60 86 L69 72 Z', CREAM, { sw: 1.8 }) + buttons('#fbd677', [92, 102, 112]),
  }),
  clown: () => ({
    top: '#fbd677', legs: '#8cc7ec', shoes: '#eb6b7d',
    deco: [[48, 98, '#eb6b7d'], [70, 94, '#6bc5a5'], [61, 109, '#848fe8'], [46, 117, '#6bc5a5'], [74, 116, '#eb6b7d']]
      .map(([x, y, c]) => C(x as number, y as number, 3.6, c as string, { s: false })).join(''),
    neck: P('M38 80 Q44 74 50 80 Q55 74 60 80 Q65 74 70 80 Q76 74 82 80 Q76 90 70 84 Q65 90 60 84 Q55 90 50 84 Q44 90 38 80 Z', CREAM, { sw: 2 }),
  }),
  leotard: (c = '#f489b2') => ({
    top: c, legs: c, shoes: CREAM,
    deco: star(60, 102, 9, '#fde17f', { sw: 1.6 }) + sparkle(46, 114, 3) + sparkle(73, 90, 3),
  }),
  wetsuit: () => ({
    top: '#377284', legs: '#377284', shoes: '#eeb764',
    deco: L('M60 74 V120', '#f0cf7c', 2.4) + L('M43 101 h6.5 M71 101 h6.5', '#8bd1df', 3.4),
    back: R(38, 80, 16, 32, 7, '#eeb764') + R(69, 80, 16, 32, 7, '#eeb764'),
  }),
  chef: () => ({
    top: '#ffffff', legs: '#4d4d5c', shoes: '#2b2b33',
    deco: [92, 102, 112].map((y) => C(54, y, 1.9, '#c9ccd6', { sw: 1.5 }) + C(66, y, 1.9, '#c9ccd6', { sw: 1.5 })).join(''),
    neck: P('M46 74 L60 91 L74 74 Z', '#ee7773', { sw: 2.2 }),
  }),
  apron: (c = '#fba4b2') => ({
    top: '#fff3d6', legs: '#6a7bb0',
    deco:
      tube('M46 90 L41 78 M74 90 L79 78', c, 3, 1.5) + P('M43 90 Q60 94 77 90 L88 132 L32 132 Z', c, { sw: 2.2 }) +
      P('M50 104 H70 V110 Q70 116 60 116 Q50 116 50 110 Z', shade(c, 0.33), { sw: 1.8 }),
  }),
  stripes: (c = '#5980b3') => ({
    top: '#ffffff', legs: '#3d3a4a', shoes: '#5c3d2e',
    deco: L('M28 91 H94 M28 104 H94 M28 117 H94', c, 5.5),
  }),
  flannel: (c = '#cb5d56') => ({
    top: c, legs: DENIM, shoes: BOOTS,
    deco:
      L('M28 94 H94 M28 110 H94 M47 74 V130 M73 74 V130', shade(c, -0.29), 5, { op: 0.35 }) +
      L('M28 102 H94 M28 118 H94 M54 74 V130 M81 74 V130', '#fff2d6', 1.4, { op: 0.6 }) + buttons('#fff2d6'),
  }),
  labcoat: () => ({
    top: '#ffffff', legs: DENIM,
    shape: 'M46 74 C38 90 34 106 34 121 Q35 131.5 45 131.5 L75.5 131.5 Q85.5 131.5 86.5 121 C86.5 106 82 90 74 74 Z',
    deco: L('M52 76 L60 97 L68 76 M60 97 V129', '#d8cfc8', 2.2) + R(65.5, 107, 9.5, 9, 2.5, '#eef1f6', { sw: 1.7 }) + L('M69 106 v-6', '#6ba8d5', 2.2),
  }),
  scrubs: (c = '#6bc5b2') => ({
    top: c, legs: c, shoes: '#ffffff',
    deco:
      P('M48 74 L60 91 L72 74 Z', CREAM, { sw: 2.2 }) + R(65, 99, 12, 11, 3, shade(c, 0.23), { sw: 1.8 }) + heart(71, 105, 0.6, '#ea8e8f') +
      L('M28 121 H94', shade(c, -0.2), 2),
  }),
  leather: () => ({
    top: BLACK, legs: '#6f7a96', shoes: '#4a4046',
    deco:
      P('M46 72 L60 98 L74 72 Z', CREAM, { sw: 2 }) + L('M60 98 V130', '#d8cfc8', 2.4) +
      P('M46 74 L58 96 L48 98 L39 84 Z M74 74 L62 96 L72 98 L81 84 Z', '#6f626a', { sw: 1.8 }) + hem(BLACK),
  }),
  overalls: (c = '#688fc6') => ({
    top: '#fff3d6', legs: c, shoes: BOOTS,
    deco:
      tube('M47 98 L44 76 M73 98 L76 76', c, 3.6, 1.7) + P('M43 97 Q60 100 77 97 L79 106 Q90 108 94 114 V134 H26 V114 Q32 108 41 106 Z', c, { sw: 2.2 }) +
      C(48, 100, 2.6, BRASS, { sw: 1.4 }) + C(72, 100, 2.6, BRASS, { sw: 1.4 }) +
      P('M52 105 H68 V111 Q68 117 60 117 Q52 117 52 111 Z', shade(c, 0.22), { sw: 1.8 }),
  }),
  robe: (c = '#7c5da0') => ({
    top: c, legs: c, shape: ROBE,
    deco: star(66, 110, 5, '#fde17f', { sw: 1.6 }) + sparkle(52, 100, 3.5, '#fde17f') + sparkle(54, 122, 2.5, '#fde17f'),
  }),
  cape: () => ({
    top: BLACK, legs: BLACK, shoes: '#4a4046',
    back: P('M42 78 Q18 108 23 128 Q30 134 37 129 Q48 135 60 130 Q72 135 84 129 Q91 134 98 128 Q102 108 78 78 Z', '#c76666'),
    neck: P('M34 74 Q38 90 49 91 L60 83 L71 91 Q82 90 86 74 Z', '#c76666', { sw: 2.2 }),
    deco: P('M48 80 L60 108 L72 80 Z', CREAM, { sw: 1.8 }) + C(60, 97, 2, '#c76666', { s: false }),
  }),
  pumpkin: () => ({
    top: '#eaa159', legs: '#3c7d4a',
    shape: 'M42 78 C26 88 25 116 40 126 Q60 134 80 126 C95 116 94 88 78 78 Q60 72 42 78 Z',
    deco:
      L('M48 80 Q36 104 48 127 M72 80 Q84 104 72 127', '#c8814b', 2.4) +
      P('M38 78 Q44 90 50 83 Q55 93 60 84 Q65 93 70 83 Q76 90 82 78 Q60 70 38 78 Z', '#91b76c', { sw: 2.2 }) +
      P('M50 104 l4 -6 l4 6 Z M62 104 l4 -6 l4 6 Z', '#794b2c', { s: '#794b2c', sw: 1.6 }) + L('M52 110 Q60 118 68 110', '#794b2c', 2.8),
  }),
  sweater: (c = '#9ccf8a') => ({
    top: c, legs: DENIM, shoes: BOOTS,
    deco: stitches(c) + L('M28 101 H94', CREAM, 9) + L('M34 103' + ' l4 -4 l4 4'.repeat(6) + ' l4 -4', shade(c, -0.25), 1.8) + hem(c),
  }),
  scout: () => ({
    top: '#91b76c', legs: '#6c7d4a', shoes: BOOTS,
    neck: P('M38 77 Q60 85 82 77 L62 97 Q60 99 58 97 Z', '#f9c47d', { sw: 2.2 }) + C(60, 89, 3.4, '#d1905a', { sw: 1.6 }),
    deco: R(42, 101, 11, 10, 3, '#a5c784', { sw: 1.7 }) + R(67, 101, 11, 10, 3, '#a5c784', { sw: 1.7 }) + hem('#91b76c'),
  }),
  vest: (c = '#c6935f') => ({
    top: '#ffffff', legs: '#6b5a4a', shoes: '#5c3d2e',
    deco:
      P('M28 70 L52 70 Q57 92 55 134 L28 134 Z M94 70 L68 70 Q63 92 65 134 L94 134 Z', c, { sw: 2.2 }) +
      R(41, 106, 10, 9, 3, shade(c, 0.22), { sw: 1.6 }) + R(69, 106, 10, 9, 3, shade(c, 0.22), { sw: 1.6 }),
  }),
  uniform: (c = '#435b91') => ({
    top: c, legs: shade(c, -0.25), shoes: '#2b2630',
    deco: L('M43 86.5 L48.5 88.5', '#fbd677', 2.2) + buttons('#fbd677', [92, 102]) + L('M28 112 H94', BLACK, 4.5) + R(55, 108.5, 10, 7, 1.5, '#fbd677', { sw: 1.6 }),
  }),
  hoodie: (c = '#f9b886') => ({
    top: c, legs: DENIM, shoes: '#ffffff',
    back: P('M36 74 Q60 64 84 74 L80 88 Q60 82 40 88 Z', shade(c, -0.12)),
    deco: P('M47 118 Q48 104 54 103 H66 Q72 104 73 118 Z', shade(c, 0.17), { sw: 1.8 }) + L('M54 80 v11 M66 80 v11', CREAM, 2.4) + hem(c),
  }),
  dress: (c = '#f797b6') => ({
    top: c, legs: '#fff3d6', shoes: '#eb6b7d',
    shape: 'M46 74 C41 90 35 106 28 121.5 Q60 139 92 121.5 C86 106 80 90 74 74 Z',
    deco: L('M36 118 Q60 130 84 118', '#ffffff', 2.8) + sparkle(52, 98, 3) + sparkle(68, 108, 3) + sparkle(56, 113, 2.5),
  }),
  mummy: () => ({
    top: '#f1ead9', legs: '#f1ead9',
    deco: L('M28 87 L94 81 M28 98 L94 104 M28 114 L94 107 M28 121 L94 127', '#c9bea4', 2.2),
  }),
  bandage: (c = '#ffffff') => ({ top: c, legs: DENIM, deco: hem(c) + R(53.5, 104, 13, 12, 3.5, '#fffaf4', { sw: 1.8 }) + L('M60 107 v6 M57 110 h6', '#e78b84', 2.4) }),
  cardigan: (c = '#7fae95') => cardigan(c),
  waistcoat: (c = '#c6935f') => ({
    top: '#fff3d6', legs: DENIM, shoes: BOOTS,
    deco: P('M36 78 Q50 80 60 100 Q70 80 86 78 L94 134 H66 L60 124 L54 134 H26 Z', c, { sw: 2.2 }) + C(56, 108, 1.9, BRASS, { sw: 1.3 }) + C(56, 116, 1.9, BRASS, { sw: 1.3 }),
  }),
  jumper: (c = '#ec8f98') => ({ top: c, legs: DENIM, shoes: BOOTS, deco: hoops + hem(c) }),
  stars: (c = '#fba4b2') => ({ top: c, deco: starry(CREAM) }),
  starcape: (c = '#688fc6') => ({ top: c, legs: BLACK, shoes: BOOTS, deco: starry('#fbd677'), cape: longCape('#8370b8') }),
  knight: () => ({
    top: '#b9c4d6', legs: '#9aa6bd', shoes: '#8793aa',
    deco: L('M38 92 Q60 100 84 92 M34 108 Q60 116 88 108', '#8793aa', 2) + P('M48 80 H74 V96 Q74 106 61 111 Q48 106 48 96 Z', '#688fc6', { sw: 2 }) + star(61, 93, 7, '#fbd677', { s: false }),
    cape: longCape('#cb5d56'),
  }),
  ballet: (c = '#a9cbe8') => ({
    top: c, shoes: c,
    deco: L('M50 78 Q60 88 71 78', '#ffffff', 4),
    neck:
      P('M37 104 Q28 116 22 122 Q30 131 38 126 Q46 134 54 128 Q62 135 70 128 Q79 134 86 126 Q95 130 101 121 Q93 114 85 104 Q61 111 37 104 Z', shade(c, 0.85)) +
      L('M44 110 L38 122 M54 112 L52 124 M66 112 L68 124 M77 110 L83 121', '#ccd0d4', 1.8),
  }),
  jersey: (c = '#cb5d56') => ({
    top: c, sleeves: false, legs: c, shoes: CREAM,
    deco:
      L('M50 77 Q60 92 71 77 M40 78 Q36 100 31 128 M80 78 Q84 100 90 128', CREAM, 5) + tube('M54 98 H66 L59 116', CREAM, 3.8, 1.8),
  }),
  graduation: (c = '#5d6f8f') => ({ ...cardigan(c), legs: BLACK, cape: longCape(c) }),
  backpack: (c = '#fbd677') => ({
    top: c, legs: DENIM, shoes: BOOTS,
    deco: hem(c) + tube('M45 72 Q40 92 42 116 M76 72 Q80 92 79 116', '#ec8f98', 5, 2),
    back: G(
      P('M30 82 Q28 74 42 74 L80 74 Q92 74 92 84 L96 116 Q96 126 84 126 L36 126 Q24 126 26 114 Z', '#ec8f98') +
      P('M82 78 Q92 78 92 86 L96 116 Q96 125 86 125 Z', '#cb7b83'), 'translate(-5 0)'),
  }),
  polkadot: (c = '#ec8f98') => ({
    top: c, shoes: '#8d7bb5',
    deco:
      [[44, 90], [56, 96], [70, 90], [80, 98], [46, 106], [60, 109], [74, 108], [40, 118], [54, 121], [68, 120], [82, 117]].map(([x, y]) => C(x, y, 2.3, CREAM, { s: false })).join('') +
      P('M28 127' + ' q4 6 8 0'.repeat(9), CREAM, { sw: 1.6 }),
  }),
  flightjacket: (c = '#c58f62') => ({
    top: c, legs: DENIM, shoes: BOOTS,
    deco: inPlace(
      L('M59 84V122', OUT, 2) + P('M30 118.5Q60 126 92 118.5V134H30Z', shade(c, -0.15), { sw: 1.8 }) +
      L('M44 121v6M51 122.5v5M68 122.5v5M75 121v6', shade(c, -0.28), 1.5) +
      P('M41.5 103H53V109Q53 114 47.2 114Q41.5 114 41.5 109Z', shade(c, 0.27), { sw: 1.8 }) +
      P('M65 103H79V109Q79 114 72 114Q65 114 65 109Z', shade(c, 0.27), { sw: 1.8 }) +
      P('M49.5 99Q43.5 99.5 41.6 95.2Q47 94 49.5 96Q52 94 57 95.2Q55.5 99.5 49.5 99Z', '#fbd677', { sw: 1.5 }) +
      P('M41 74Q37 82 42 86Q44 91 49 89Q53 93 58.5 88.5L60 84L62 88.5Q67 93 71 89Q77 91 79 86Q84 82 79 74Z', '#fff3dc', { sw: 2 })),
  }),
  none: () => ({ top: '' }),
};

const mend = (x: number, y: number, w: number, h: number, c: string) => {
  const sx = w / 2 - 1.8, sy = h / 2 - 2;
  return G(R(-w / 2, -h / 2, w, h, 0, c, { sw: 1.5 }) + L(`M${-sx} ${-sy} V${sy} M${sx} ${-sy} V${sy}`, CREAM, 1.2, { dash: '1.6 2' }), `translate(${x} ${y}) rotate(-8)`);
};
/** A small patch sewn onto clothes that were mended, by outfit. */
export const MENDS: Record<string, string> = {
  apron: mend(57, 112, 8, 9, '#8fbcb6'),
  cardigan: mend(69.9, 112, 9, 10, '#fbd677'),
  sweater: mend(42.3, 116, 8, 9, '#8fb4e0'),
};

// ---------------------------------------------------------------------------------------
// Hats & head accessories (drawn after the face). The head's top is at y = 16.

const beanie = (c: string, brim: string) =>
  P('M25 36 C25 14 41 6 60 6 C79 6 95 14 95 36 Z', c) +
  L('M42 14 l3 4 l3 -4 M57 11 l3 4 l3 -4 M72 14 l3 4 l3 -4 M35 24 l3 4 l3 -4 M50 21 l3 4 l3 -4 M65 21 l3 4 l3 -4 M80 24 l3 4 l3 -4', shade(c, -0.17), 2) +
  R(20, 29, 80, 13, 6.5, brim) + L('M30 32 v7 M40 32.5 v7 M50 33 v7 M60 33 v7 M70 33 v7 M80 32.5 v7 M90 32 v7', shade(brim, -0.18), 2) +
  P('M66.5 3 Q69.5 6.5 65 7.2 Q65 11.8 61.1 9.4 Q58.3 13 56.8 8.6 Q52.3 9.5 53.9 5.2 Q49.9 3 53.9 0.8 Q52.3 -3.5 56.8 -2.6 Q58.3 -7 61.1 -3.4 Q65 -5.8 65 -1.2 Q69.5 -0.5 66.5 3 Z', CREAM);
/** peaked cap with a dark band, for captains and conductors */
const peaked = (crown: string, band: string, peak: string, badge: string) =>
  P('M34 30 Q34 14 62 14 Q90 14 90 30 Z', crown) + R(34, 24, 56, 8, 3, band) + P('M62 31 Q40 33 24 38 Q40 41 64 35 Z', peak) + badge;
const DIVING = 'M34 12 Q59 3 84 12 Q90 14 89 21 Q87 31 77 31 Q68 31 64 26 Q60 22 56 26 Q51 31 42 31 Q31 31 30 21 Q29 14 34 12 Z';
const petals = (x: number, y: number, c: string) =>
  Array.from({ length: 5 }, (_, i) => C(x + Math.sin((i * 72 * Math.PI) / 180) * 7, y - Math.cos((i * 72 * Math.PI) / 180) * 7, 5, c)).join('');
const catEar = P('M27 24 C22 8 27 -4 32 -3 C39 -1 46 10 45 17 Z', '#7b6a86') + P('M31 17 C29 9 31 5 33 5 C36 6 39 11 39 14 Z', '#c3aecb', { s: false });

/** hats that sit high on the head; drawn around x = 61 */
const high = (svg: string) => G(svg, 'translate(-1 0)');
const starCap = (c: string, trim: string) => high(
  P('M34 20 C34 2 44 -5 61 -5 C78 -5 90 2 91 20 Q62 26 34 20 Z', c) + P('M34 20 Q22 18 16 24 Q26 31 46 25 Z', shade(c, -0.11)) +
  C(61, -5, 2.6, trim, { sw: 1.8 }) + star(58, 9, 6.6, trim, { sw: 1.6 }));
const bobble = (c: string) => high(
  P('M30 24 C28 -2 46 -10 61 -10 C78 -10 94 -2 92 24 Q61 14 30 24 Z', c) + P('M27 26 Q27 15 35 14 Q61 5 87 14 Q95 15 95 26 Q61 14 27 26 Z', CREAM) +
  L('M42 14 l-1 6 M52 11 l0 6 M62 10 v6 M72 11.4 l0 6 M81 13.4 l1 6', '#d1cbc2', 1.8) + C(61, -13, 7.6, CREAM));
const sunHat = (c: string, band: string) => high(
  E(61, 19, 48, 11, c) + P('M36 17 C36 -4 46 -9 61 -9 C76 -9 86 -4 86 17 Q61 25 36 17 Z', c) +
  P('M36 17 L36 9 Q61 17 86 9 L86 17 Q61 25 36 17 Z', band, { sw: 1.8 }) + L('M46 0 l4 2 M58 -4 l4 2 M70 -1 l4 2', shade(c, -0.2), 1.6));
const starBand = (c: string, trim: string) => high(tube('M25 33 Q61 15 97 33', c, 3.6, 2.2) + star(80, 20, 9, trim, { sw: 2.2 }));

/** The crown of the aviator hat. */
const AVIATOR = 'M24 37C22 14 42 4.5 61 4.5C81 4.5 100 15 98 37Q61 19.5 24 37Z';

export const HATS: Record<string, string> = {
  safari: E(60, 33, 41, 7.5, '#d9c28e') + P('M31 33 Q30 15 60 13 Q90 15 89 33 Z', '#ebd9ad') + L('M33 27 Q60 22 87 27', '#a48354', 4),
  cap: P('M33 32 C35 18 46 13 61 13 C78 13 90 18 92.5 32 Z', '#ee7773') + P('M65 30 Q42 26 21.5 33 Q42 38 65 36 Z', '#d0585a') + C(62, 13.5, 3, '#d0585a', { sw: 1.8 }),
  beret: P('M30 31 C34 18 44 13 60 13 C76 13 84 19 87 29 Q58 23 30 31 Z', '#cb5d56') + L('M60 13 l2 -6', OUT, 2.5),
  headset: tube('M40 26 Q60 6 90 40', '#85808a', 4) + R(84, 36, 13, 21, 6, '#85808a') + L('M88 57 Q76 72 46 69', OUT, 2.2) + C(44.5, 69, 3, '#85808a', { sw: 1.8 }),
  headphones: tube('M38 26 Q60 4 92 38', '#f489b2', 5) + R(84, 34, 15, 23, 7, '#f489b2'),
  beanie: beanie('#6bc5a5', '#86d4b9'),
  beanieRed: beanie('#df857d', '#ec9c96'),
  goggles: tube('M22 32 Q60 20 99 32', '#4f5d75', 4) + R(29, 21, 18, 13, 6.5, '#9bd2f5') + R(51, 20, 22, 14, 7, '#9bd2f5') + L('M33 26 l4 -2 M55 25 l5 -2', '#ffffff', 2),
  tophat: E(60, 25, 30, 6, BLACK) + P('M43 25 Q41 8 42 -2 Q60 -7 78 -2 Q79 8 77 25 Z', BLACK) + L('M43.5 18 Q60 22 76.5 18', '#cb5d56', 6),
  party: P('M46 24 Q56 6 60 -4 Q64 6 74 24 Q60 29 46 24 Z', '#848fe8') + C(55, 16, 2.2, '#fde17f', { s: false }) + C(63, 8, 2.2, '#eb6b7d', { s: false }) + C(64, 20, 2.2, '#6bc5a5', { s: false }) + C(60, -5, 5, '#fde17f'),
  headband: tube('M30 40 Q58 18 96 34', '#f489b2', 5) + star(84, 26, 6, '#fde17f', { sw: 1.6 }),
  chef: P('M41 24 C31 18 32 8 43 8 C44 -2 55 -5 60.5 -1 C66 -5 77 -2 78 7 C88 8 89 18 81 24 Z', '#ffffff') + R(38.5, 23, 44, 10, 2, '#ffffff'),
  tricorn: P('M40 24 Q60 -4 80 24 Z', '#3a3340') + P('M20 30 Q40 14 60 22 Q80 14 100 30 Q80 26 60 34 Q40 26 20 30 Z', '#3a3340') + C(60, 16, 4, '#ffffff', { sw: 1.4 }) + L('M24 29 Q42 18 60 25 Q78 18 96 29', '#fbd677', 1.8),
  bandana:
    P('M94 32 Q108 22 111 30 Q110 36 96 36 Z M95 34 Q108 38 105 45 Q99 47 93 37 Z', '#d57a76') + P('M22 40 C23 20 38 11 60 11 C82 11 97 20 98 40 Q60 27 22 40 Z', '#d57a76') +
    [[37, 27], [50, 20], [64, 23], [78, 20], [87, 30]].map(([x, y]) => C(x, y, 2.4, '#fff3e4', { s: false })).join(''),
  captain: peaked('#ffffff', '#2f3b55', '#2f3b55', C(54, 22, 3.5, '#fbd677', { sw: 1.6 })),
  conductor: peaked('#435b91', '#2e3e67', '#2b2630', R(48, 17, 10, 6, 1.5, '#fbd677', { sw: 1.6 })),
  straw: E(60, 29, 45, 9, '#f2d487') + P('M36 29 Q38 10 60 10 Q82 10 84 29 Z', '#f2d487') + L('M37 24 Q60 18 83 24', '#da6877', 4.5) + L('M30 32 l4 -2 M86 32 l4 -2', '#d7b66a', 1.8),
  witch: E(60, 28, 42, 8, '#6c4d95') + P('M38 28 Q48 4 66 -10 Q66 6 82 28 Z', '#6c4d95') + L('M41 23 Q60 18 80 23', '#fbd677', 4) + star(72, 6, 4, '#fde17f', { sw: 1.4 }),
  scout:
    P('M12 33 Q14 25 30 26 H90 Q106 25 108 33 Q104 40 60 40 Q16 40 12 33 Z', '#c2a170') + P('M39 32 C39 13 43 5 51 6 Q57 7 60 11 Q63 7 69 6 C77 5 81 13 81 32 Q60 37 39 32 Z', '#d3b585') +
    L('M41 29 Q60 34 79 29', '#96704e', 5) + C(48, 30.5, 3, BRASS, { sw: 1.4 }),
  nurse: P('M37 29 C33 17 40 11 48 12 Q60 7 72 12 C80 11 87 17 83 29 Q60 21 37 29 Z', '#fffaf2') + heart(60, 18, 1, '#e78888'),
  mirror: tube('M30 34 Q60 16 96 34', '#e4e7ee', 4) + C(46, 24, 8, '#cfe9f7') + C(46, 24, 3.5, '#ffffff', { s: false }),
  crown: P('M40 25 L42 7 L51 15 L60 4 L69 15 L78 7 L80 25 Q60 30 40 25 Z', '#fbd677') + C(60, 20, 3, '#eb6b7d', { sw: 1.4 }) + C(48, 19, 2, '#6bc5a5', { s: false }) + C(72, 19, 2, '#6bc5a5', { s: false }),
  flower: petals(82, 26, '#f797b6') + C(82, 26, 4, '#fde17f'),
  bow: P('M60 23.5 L45 14 Q41 23.5 45 34 Z M60 23.5 L75 14 Q79 23.5 75 34 Z', '#ef788d') + C(60, 23.5, 4.5, '#ef788d'),
  spiky: P('M28 36 L30 18 L38 26 L42 8 L50 22 L58 4 L64 20 L74 6 L76 22 L86 12 L88 28 L92 36 Q60 26 28 36 Z', '#4a4552'),
  ears: sym(catEar) + tube('M25 27 Q40 12 60 12 Q80 12 95 27', '#7b6a86', 4),
  hood: P('M18 60 C12 20 34 7 60 7 C86 7 108 20 102 60 C100 36 84 26 60 26 C36 26 20 36 18 60 Z', BLACK),
  nightcap: high(
    P('M34 21 C36 4 52 -8 72 -6 C92 -4 106 12 112 32 L106 34 C100 24 92 20 88 22 Q61 26 34 21 Z', '#8fb4d6') +
    P('M33 21 L34 13 Q61 22 90 14 L89 23 Q61 30 33 21 Z', CREAM, { sw: 2 }) + C(109, 38, 7, CREAM, { sw: 2.2 })),
  starcap: starCap('#688fc6', '#fbd677'),
  starcapRed: starCap('#ec7f78', CREAM),
  feather: high(
    P('M30 22 C34 4 50 -2 66 -1 C86 0 98 8 96 21 Q80 14 62 17 Q44 20 30 22 Z', '#8f9bb3') + P('M30 22 Q18 22 14 17 Q30 12 48 13 Q44 20 30 22 Z', '#7e889e', { sw: 2 }) +
    P('M78 6 C92 -2 100 -14 98 -24 C86 -20 76 -10 74 4 Z', '#fbd677', { sw: 2 }) + L('M78 4 Q88 -8 95 -19', '#c9ab5f', 1.5)),
  grocer: high(
    P('M28 24 Q61 6 94 24 Q90 32 80 28 Q61 20 42 28 Q32 32 28 24 Z', '#ec8f98', { sw: 2.4 }) + P('M36 21 Q36 0 61 -4 Q86 0 86 21 Q61 9 36 21 Z', CREAM) +
    L('M50 0 Q46 8 47 14 M61 -4 V11 M72 0 Q76 8 75 14', '#d6d0c6', 1.8)),
  bobble: bobble('#688fc6'),
  bobbleOrange: bobble('#eaa159'),
  sunhat: sunHat('#f3d592', '#ec8f98'),
  sunhatTeal: sunHat('#efe0c0', '#6bc5b2'),
  snorkel: high(
    tube('M92 60 C104 56 106 40 104 14 L104 2', '#ec8f98', 4.6, 2.2) + L('M104 8 L104 0', OUT, 9) + L('M104 7 L104 1', '#fbd677', 4.6) + tube('M24 33 Q61 14 97 33', '#ec8f98', 3.8, 2.1) +
    P(DIVING, '#d6f1f7', { sw: 6.4 }) + L(DIVING, '#ec8f98', 2.4) + L('M41 23 l7 -6 M70 23 l7 -6', '#ffffff', 2.8)),
  headphonesBlue: high(tube('M22 50 C18 4 42 -6 61 -6 C82 -6 104 4 100 50', '#5d6f8f', 5.4, 2.55) + R(15, 38, 13, 27, 6, '#fbd677') + R(95, 38, 13, 27, 6, '#fbd677')),
  labgoggles: high(
    tube('M23 34 Q61 17 98 34', '#6bc5b2', 4.6, 2.2) +
    [[46, 20], [73, 19]].map(([x, y]) => C(x, y, 11.5, '#d6f1f7', { sw: 7 }) + C(x, y, 11.5, 'none', { s: '#6bc5b2', sw: 2.6 }) + L(`M${x - 5} ${y + 3} l6 -7`, '#ffffff', 2.6)).join('')),
  mortarboard: high(
    P('M38 20 L38 8 Q61 0 84 8 L84 20 Q61 27 38 20 Z', '#505f7b') + P('M61 -16 L104 0 L61 14 L18 0 Z', '#5d6f8f') + tube('M61 -1 Q84 2 94 6 L95 22', '#fbd677', 2, 1.3) +
    P('M91 20 h8 l1.6 12 h-11 Z', '#fbd677', { sw: 1.8 })),
  starband: starBand('#fbd677', '#fff0c2'),
  starbandOrange: starBand('#eaa159', '#fff0c2'),
  starbandRed: starBand('#cb5d56', CREAM),
  cloche: high(
    P('M27 33 C25 6 42 -3 61 -3 C80 -3 97 6 95 33Z', '#8d7bb5') + P('M26 31 Q61 15 96 31 L98 40 Q61 21 24 40Z', '#fbd677') +
    P('M24 39 Q61 21 98 39 Q106 46 96 46 Q61 28 26 46 Q16 46 24 39Z', '#a291c6') +
    G(
      C(7, 0, 5, '#f7a3bf', { sw: 1.8 }) + C(2.2, 6.7, 5, '#f7a3bf', { sw: 1.8 }) + C(-5.7, 4.1, 5, '#f7a3bf', { sw: 1.8 }) +
      C(-5.7, -4.1, 5, '#f7a3bf', { sw: 1.8 }) + C(2.2, -6.7, 5, '#f7a3bf', { sw: 1.8 }) + C(0, 0, 4.2, '#fbd677', { sw: 1.6 }), 'translate(80 22)')),
  aviator: high(
    P('M23 34Q14.5 44 16.5 58Q18.5 65 22.5 61Q26 56 25.5 46L29 34Z', '#9d6f49') +
    P('M90 32Q98 38 104 50Q107 66 101 69Q93 70 89.5 58Q88 46 85.5 36Z', '#a9774f') + L('M97 52Q99 58 98.6 62', '#8e6442', 2) +
    P(AVIATOR, '#a9774f', { s: false }) + clip('hat-aviator', outline(AVIATOR), P('M76 0C86 10 90 24 88 40H110V0Z', '#9b6d49', { s: false })) +
    L('M61 5V24', '#8b6241', 2.2) + L(AVIATOR) +
    P('M22 37Q20 30 26 29Q30 24 36 26Q40 20.5 47 22.5Q53 18 61 20.5Q69 18 75 22.5Q82 20.5 86 26Q92 24 96 29Q102 30 100 37Q98 42 92 39Q88 42 83 37Q78 38 74 33Q67 34 61 31Q55 34 48 33Q44 38 39 37Q34 42 30 39Q24 42 22 37Z', '#fff3dc') +
    tube('M31 15Q61 3 92 15', '#7f92bd', 4, 2.25) + E(47.5, 11, 10.5, 9.8, '#fbd677') + E(47.5, 11, 6.3, 5.8, '#cfe9ee', { sw: 1.6 }) +
    E(75, 11, 11.5, 9.8, '#fbd677') + E(75, 11, 7.2, 5.8, '#cfe9ee', { sw: 1.6 }) + L('M58 10.4Q61 8.8 63.5 10.4', OUT, 5) +
    L('M44.5 11Q45 8.4 47.5 8M71.5 11Q72 8.4 74.8 8', '#ffffff', 1.8)),
  helmetHard: P('M27 34 C27 14 43 8 60 8 C77 8 93 14 93 34 Z', '#fbd677') + R(21, 29, 78, 8, 4, '#eabc5b') + L('M60 9 V28', '#eabc5b', 3),
};

const LENS = '#5a4c55';

/** Glasses: lenses drawn around 0,0 and put over each eye, with a bridge between them and an arm to the ear. */
const eyewear = (far: string, near: string, farR: number, nearR: number, sw = 2.8, frame = OUT) => ([fx, fy, nx, ny]: EyesAt) => {
  const [l, r] = [fx + farR, nx - nearR];
  return (
    L(`M${nx + nearR - 1} ${ny - 1} L98 ${ny - 6}`, frame, 2.6) + G(far, `translate(${fx} ${fy})`) + G(near, `translate(${nx} ${ny})`) +
    L(`M${l} ${fy - 1.5} Q${(l + r) / 2} ${(fy + ny) / 2 - 4.5} ${r} ${ny - 1.5}`, frame, sw)
  );
};
const roundGlasses = (c: string) =>
  eyewear(C(0, 0, 9.6, '#ffffff', { fo: 0.28, s: c, sw: 3.2 }), C(0, 0, 11, '#ffffff', { fo: 0.28, s: c, sw: 3.2 }), 9.6, 11, 3, c);

// Face accessories (drawn after face, before hat)
export const FACE: Record<string, string | ((eyes: EyesAt) => string)> = {
  sunglasses: eyewear(
    R(-11.5, -8, 23, 16, 7.5, LENS) + L('M-5.5 -3 l5 -1.5', '#ffffff', 2.2, { op: 0.75 }),
    R(-13, -8.5, 26, 17, 8, LENS) + L('M-6 -3 l6 -1.5', '#ffffff', 2.2, { op: 0.75 }),
    11.5, 13,
  ),
  glasses: eyewear(C(0, 0, 9.5, '#ffffff', { fo: 0.25, sw: 2.4 }), C(0, 0, 10.8, '#ffffff', { fo: 0.25, sw: 2.4 }), 9.4, 10.7, 2.4),
  glassesBrown: roundGlasses('#8a5a3c'),
  glassesBlue: roundGlasses('#5d6f8f'),
  mask: ([, fy, , ny]) =>
    G(
      tube('M80 1 H100', '#606b84', 4) + R(20, -11.5, 63.7, 22.5, 11, '#caecf1', { fo: 0.55 }) + L('M28 -4 l7 -3', '#ffffff', 3, { op: 0.85 }) + tube('M102 -33 V9', '#edbf78', 4.5),
      `translate(0 ${(fy + ny) / 2})`,
    ),
  goggles: eyewear(R(-11.2, -9, 22.5, 18, 8.5, '#ffeaa8', { fo: 0.55 }), R(-12.7, -9.5, 25.5, 19, 9, '#ffeaa8', { fo: 0.55 }), 11.2, 12.7),
  stars: eyewear(
    star(0, 0, 13, '#fddb8b', { sw: 2.4 }) + C(0, 0.5, 5.2, '#7a5f86', { s: false }) + L('M-2.5 -1 l3 -1.5', '#ffffff', 2, { op: 0.85 }),
    star(0, 0, 14.5, '#fddb8b', { sw: 2.4 }) + C(0, 0.5, 5.8, '#7a5f86', { s: false }) + L('M-3 -1 l3.5 -2', '#ffffff', 2, { op: 0.85 }),
    11, 12,
  ),
  monocle: ([, , x, y]) => G(C(0, 0, 11, '#ffffff', { fo: 0.3, sw: 2.4 }) + L('M8 8 Q14 18 10 26', '#fbd677', 1.8), `translate(${x} ${y})`),
  eyepatch: ([, , x, y]) =>
    L(`M26.5 ${y - 14} L${x} ${y - 1.5} L100 ${y + 10}`, OUT, 2.2) + G(P('M-11.5 -6 Q-.5 -11 11.5 -6 Q12.5 8 .5 10.5 Q-10.5 8 -11.5 -6 Z', LENS), `translate(${x} ${y})`),
  bandage: G(R(70.5, 29, 18, 9, 4.2, '#fff3e4', { sw: 2 }) + C(79.5, 33.5, 1.7, '#efb5a5', { s: false }), 'rotate(18 79.5 33.5)'),
  whiskers: L(WHISKERS, OUT, 1.5),
};

export const NECK: Record<string, string> = {
  scarf: scarf('#ee7773'),
  scarfBlue: scarf('#688fc6'),
  scarfPink: scarf('#ec8f98'),
  scarfYellow: scarf('#fbd677'),
  bowtie: P('M60 85 Q46 73 45 80 V90 Q46 97 60 85 Q74 73 75 80 V90 Q74 97 60 85 Z', '#df7c7f', { sw: 2.2 }) + R(56, 81, 8, 8, 3.5, '#ef9d9d', { sw: 1.8 }),
  // stands around the head, see `cone` in base.ts
  cone:
    P('M10 56 L39.7 91 Q61.5 101 83.8 91 L113.4 56 Z', '#a9d0de') + L('M22 71.5 L42 91 M101.5 71.5 L82 91 M61.5 84 V95', '#86b9c9', 2) +
    E(61.7, 40, 54.2, 43, '#f2ca83') + E(61.7, 40, 48, 36.8, '#e6f1f4', { sw: 2 }) +
    L('M45 5.5 L48.4 13.2 M78.2 5.5 L74.7 13.2 M26 14.5 L33.4 21.2 M97.6 14.5 L90.5 20.7 M15.6 32 L19 33.5 M108 32 L104.5 33.5', '#a5cfdc', 2.2) +
    P('M40.4 91.3 Q61.5 99.7 83.6 91.3 L81 99.7 Q61.5 108 42.5 99.7 Z', '#e88a83', { sw: 2.2 }) + C(61.5, 100, 3.3, '#fddb8b', { sw: 1.8 }),
  stethoscope: L('M47 74 C44 94 50 102 60 102 C70 102 76 94 73 74', '#85808a', 2.4) + C(60, 106, 3.8, '#c9ccd6', { sw: 1.8 }),
  medal: L('M52 78 L60 94 L68 78', '#688fc6', 3.4) + C(60, 99, 5.5, '#fbd677', { sw: 1.8 }),
  lei: [40, 47, 54, 61, 68, 75, 81].map((x, i) => C(x, 82 + Math.sin((i / 6) * Math.PI) * 7, 4.4, i % 2 ? '#f797b6' : '#fde17f', { sw: 1.6 })).join(''),
  camera: L('M46 78 L55 94 M74 78 L65 94', OUT, 2) + R(50, 92, 20, 13, 4, '#4f5d75') + C(60, 98.5, 4, '#bfeaff', { sw: 1.6 }),
  tapemeasure:
    tube('M40 76 Q60 92 80 76', '#fbd677', 3.6, 1.95) + tube('M79 78 V100', '#fbd677', 3.6, 1.95) +
    L('M47 79l1 3M55 83l.6 3M64 83.5l-.4 3M72 81l-1 3M77.5 88h3M77.5 94h3', OUT, 1.1),
  travelpillow: inPlace(
    tube('M31.5 76Q33 89.5 53.5 91', '#f2cf73', 12) + tube('M91 75Q90.5 91 67 91', '#fbd677', 12) +
    L('M33 88L40 81M45.5 94L48.5 86.5M90 88L83.5 81.5M76 94L74 86.5', CREAM, 3.2)),
  lanyard: L('M48 78 L58 100 M72 78 L62 100', '#6bc5a5', 2.5) + R(54, 98, 12, 14, 2, '#ffffff', { sw: 1.8 }) + R(56.5, 101.5, 7, 4.5, 1, '#fba4b2', { s: false }),
};

export const HELMET =
  C(61, 46, 47, '#c7ecfd', { fo: 0.32, sw: 2.6 }) + L('M26 32 Q32 16 48 9', '#ffffff', 4, { op: 0.9 }) + L('M95 66 Q100 58 101 50', '#ffffff', 3, { op: 0.7 }) +
  P('M32 80 Q60 94 90 80 L87 89 Q60 101 35 89 Z', '#e8eef3', { sw: 2.2 });
