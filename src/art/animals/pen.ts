// The character ink: same drawing helpers as the scenery, but with a warm cocoa outline.

import { pen } from '../svg';

/** outline of characters, their clothes and their props */
export const OUT = '#5e4238';
/** darker cocoa for eyes, noses and mouths, so faces stay crisp */
export const INK = '#3d2924';
/** nostrils, on noses that are dark already */
export const NOSTRIL = '#1f1411';
/** wool, trim and light details; pure white is kept for eye highlights and clinic items */
export const CREAM = '#fff8ec';

/**
 * Dark clothes and dark fur turn into a milky plum, so nothing in a character is darker than its
 * outline. Applies to every colour the pen draws with, shaded ones included.
 */
function soften(c: string) {
  if (!/^#[0-9a-f]{6}$/i.test(c) || [OUT, INK, NOSTRIL].includes(c)) return c;
  const rgb = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  if (Math.max(...rgb) >= 100) return c;
  return '#' + [112, 98, 107].map((to, i) => Math.round(rgb[i] * 0.4 + to * 0.6).toString(16).padStart(2, '0')).join('');
}

export const { C, E, R, P, L, tube, scallop, star } = pen(OUT, soften);
export { G, mir, shade, sparkle, sym } from '../svg';
