// Bonus stickers: one per scene, unlocked by finding all of that scene's easter eggs.

import { char, obj } from './animals/base';
import { C, E, L, OUT, P, R, mir, sparkle, tube } from './svg';

const shine = sparkle(10, 4, 8, '#ffd23f') + sparkle(108, 16, 6, '#ffd23f') + sparkle(102, 128, 5, '#ffd23f');

const eyesAt = (xs: number[], y: number, r = 3.6) =>
  xs.map((x) => C(x, y, r, OUT, { s: false }) + C(x + r * 0.35, y - r * 0.4, r * 0.35, '#ffffff', { s: false })).join('');

const seaTurtle = () =>
  E(36, 38, 15, 7, '#b8e0a0', { t: 'rotate(-30 36 38)' }) + E(92, 40, 13, 6, '#b8e0a0', { t: 'rotate(30 92 40)' }) +
  E(40, 92, 16, 7, '#b8e0a0', { t: 'rotate(25 40 92)' }) + E(90, 90, 14, 6, '#b8e0a0', { t: 'rotate(-25 90 90)' }) +
  P('M104 64 L116 68 L104 72 Z', '#b8e0a0') +
  E(64, 70, 44, 20, '#ead9a0') + E(64, 62, 42, 30, '#6dbb6a') +
  P('M64 38 L78 48 L74 64 L54 64 L50 48 Z M28 60 L50 48 M54 64 L44 82 M74 64 L84 82 M78 48 L100 58', 'none', { s: '#3f8a46', sw: 2.4 }) +
  C(22, 62, 15, '#b8e0a0') + eyesAt([16, 26], 58, 3.2) + L('M12 68 Q18 72 24 68', OUT, 2) + E(30, 66, 4, 2.4, '#ff9fc0', { s: false, op: 0.7 }) +
  shine;

const gingerbread = () =>
  tube('M22 62 L98 62', '#c97b3d', 22) + tube('M60 70 L40 116 M60 70 L80 116', '#c97b3d', 24) +
  E(60, 76, 24, 30, '#c97b3d') + C(60, 34, 23, '#c97b3d') +
  L('M16 54 q3 8 6 0 q3 8 6 0 M92 54 q3 8 6 0 q3 8 6 0 M32 110 q4 8 8 0 q4 8 8 0 M72 110 q4 8 8 0 q4 8 8 0', '#ffffff', 3) +
  C(60, 68, 4.5, '#ff6b8a') + C(60, 84, 4.5, '#5cc9a7') + C(60, 100, 4.5, '#ffd23f') +
  eyesAt([51, 69], 30) + L('M50 41 Q60 49 70 41', '#ffffff', 3) + E(44, 39, 4, 2.6, '#ff9fc0', { s: false }) + E(76, 39, 4, 2.6, '#ff9fc0', { s: false }) +
  shine;

const owl = () =>
  R(4, 110, 112, 12, 6, '#7a5240') + L('M90 110 Q100 100 108 102', '#7a5240', 5) +
  P('M34 34 L30 10 L48 26 Z', '#8a5f3c') + mir(P('M34 34 L30 10 L48 26 Z', '#8a5f3c')) +
  E(60, 70, 38, 44, '#a5774f') + E(60, 84, 24, 26, '#efdcbc') +
  L('M50 78 l4 4 l4 -4 M62 78 l4 4 l4 -4 M54 92 l4 4 l4 -4', '#a5774f', 2) +
  E(24, 76, 10, 26, '#8a5f3c', { t: 'rotate(12 24 76)' }) + E(96, 76, 10, 26, '#8a5f3c', { t: 'rotate(-12 96 76)' }) +
  C(45, 50, 15, '#f6ead2') + C(75, 50, 15, '#f6ead2') + C(45, 50, 8, OUT, { s: false }) + C(75, 50, 8, OUT, { s: false }) +
  C(48, 47, 2.8, '#ffffff', { s: false }) + C(78, 47, 2.8, '#ffffff', { s: false }) +
  P('M55 60 L65 60 L60 70 Z', '#ffb347') + L('M46 112 v-6 M52 112 v-6 M68 112 v-6 M74 112 v-6', '#ffb347', 4) +
  shine;

const babyDino = () =>
  E(84, 104, 22, 8, '#8fd17a', { t: 'rotate(-20 84 104)' }) +
  E(60, 86, 26, 26, '#8fd17a') + P('M48 26 L52 14 L58 24 L64 12 L68 24 L74 16 L74 30 Z', '#5aa84a') +
  C(58, 46, 24, '#8fd17a') + E(38, 54, 16, 12, '#8fd17a') + eyesAt([46, 64], 42, 4) +
  C(28, 52, 1.6, OUT, { s: false }) + L('M28 60 Q36 66 46 60', OUT, 2.2) + E(66, 54, 5, 3, '#ff9fc0', { s: false, op: 0.8 }) +
  E(42, 82, 6, 8, '#8fd17a') + E(78, 82, 6, 8, '#8fd17a') +
  P('M26 94 L34 84 L42 94 L50 82 L58 94 L66 82 L74 94 L82 82 L90 92 L96 94 Q98 128 61 128 Q24 128 26 94 Z', '#f6efdc') +
  E(44, 110, 6, 4, '#c9e6b9', { s: false }) + E(76, 114, 5, 3.4, '#c9e6b9', { s: false }) + E(62, 104, 4, 3, '#c9e6b9', { s: false }) +
  shine;

const butterfly = () => {
  const wings =
    E(36, 46, 26, 20, '#ff9fc0', { t: 'rotate(-24 36 46)' }) + E(40, 80, 18, 15, '#ffd23f', { t: 'rotate(20 40 80)' }) +
    C(32, 44, 6, '#ffffff', { s: false, op: 0.8 }) + C(40, 82, 4, '#ffffff', { s: false, op: 0.8 });
  return wings + mir(wings) +
    E(60, 66, 7, 30, '#5a3d4a') + C(60, 32, 11, '#5a3d4a') +
    L('M56 24 Q50 8 42 6 M64 24 Q70 8 78 6', OUT, 2.4) + C(42, 6, 3.5, '#ff9fc0') + C(78, 6, 3.5, '#ff9fc0') +
    C(55.5, 31, 2.2, '#ffffff', { s: false }) + C(64.5, 31, 2.2, '#ffffff', { s: false }) +
    shine;
};

const ghostCat = () => {
  const ear = P('M28 46 L30 10 L54 28 Z', '#f4f0ff') + P('M33 36 L34 20 L46 29 Z', '#ffc4dc', { s: false });
  return ear + mir(ear) +
    P('M20 124 L20 64 Q20 18 60 18 Q100 18 100 64 L100 124 Q90 112 80 124 Q70 112 60 124 Q50 112 40 124 Q30 112 20 124 Z', '#f4f0ff') +
    P('M20 84 Q4 80 8 66 Q16 70 22 70', '#f4f0ff') +
    eyesAt([46, 74], 60, 5) + P('M57 70 L63 70 L60 74 Z', '#ff9fc0', { sw: 1.6 }) + L('M60 74 Q55 80 51 76 M60 74 Q65 80 69 76', OUT, 2) +
    L('M38 72 L22 70 M38 76 L24 80 M82 72 L98 70 M82 76 L96 80', '#b9aadb', 2) +
    E(38, 68, 6, 3.4, '#ff9fc0', { s: false, op: 0.6 }) + E(82, 68, 6, 3.4, '#ff9fc0', { s: false, op: 0.6 }) +
    sparkle(14, 20, 8, '#c9b3ff') + sparkle(108, 30, 6, '#c9b3ff');
};

export const BONUS = {
  underwater: obj('sea-bonus-turtle', 'Sea turtle', seaTurtle(), [0, 0, 120, 110], 0.7),
  bakery: obj('bake-bonus-ginger', 'Gingerbread friend', gingerbread(), [0, 0, 120, 130], 0.6),
  pirate: char('pir-bonus-queen', 'Pirate queen', { sp: 'blackcat', body: ['coat', '#a8424a'], hat: 'tricorn', face: 'eyepatch', held: 'telescope', extra: shine }),
  camp: obj('camp-bonus-owl', 'Night owl', owl(), [0, 0, 120, 124], 0.6),
  museum: obj('mus-bonus-dino', 'Baby dino', babyDino(), [0, 0, 120, 130], 0.6),
  train: char('tr-bonus-fox', 'Night guard fox', { sp: 'fox', body: ['uniform', '#345079'], hat: 'conductor', held: 'lantern', extra: shine }),
  vet: char('vet-bonus-hero', 'Super puppy', { sp: 'dog', body: ['leotard', '#6ba8d5'], hat: 'headband', pose: 'cheer', eyes: 'happy', extra: shine }),
  concert: char('rock-bonus-legend', 'Rock legend elephant', { sp: 'elephant', body: 'leather', face: 'sunglasses', held: 'guitar', mouth: 'open', extra: shine }),
  garden: obj('gar-bonus-butterfly', 'Butterfly', butterfly(), [0, 0, 120, 120], 0.45),
  haunted: obj('hh-bonus-ghostcat', 'Ghost cat', ghostCat(), [0, 0, 120, 126], 0.6),
};
