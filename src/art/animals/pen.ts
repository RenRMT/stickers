// The character ink: same drawing helpers as the scenery, but with a warm cocoa outline.

import { pen } from '../svg';

/** outline of characters, their clothes and their props */
export const OUT = '#5e4238';
/** darker cocoa for eyes, noses and mouths, so faces stay crisp */
export const INK = '#3d2924';
/** wool, trim and light details; pure white is kept for eye highlights and clinic items */
export const CREAM = '#fff8ec';

export const { C, E, R, P, L, Poly, tube, scallop, star } = pen(OUT);
export { G, mir, shade, sparkle, sym } from '../svg';
