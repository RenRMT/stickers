// Building blocks shared by the prop stickers. Props share the characters' warm cocoa
// outline, so they look at home in a paw or next to one. Outline widths differ per prop:
// they make up for the scale a sticker is placed at.

import { INK, OUT } from '../../animals/pen';
import { G, pen, type O } from '../../svg';

export { CREAM, INK, OUT } from '../../animals/pen';
export { G };
export const { C, E, R, P, L, tube } = pen(OUT);

/** Several circles in one style: [cx, cy, r]. */
export const dots = (at: number[][], fill: string, o?: O) => at.map(([x, y, r]) => C(x, y, r, fill, o)).join('');

/** Several ellipses in one style: [cx, cy, rx, ry]. */
export const ovals = (at: number[][], fill: string, o?: O) => at.map(([x, y, rx, ry]) => E(x, y, rx, ry, fill, o)).join('');

/** The characters' eye, at size `k`. */
export const eye = (x: number, y: number, k: number) =>
  E(x, y, 4.14 * k, 5.26 * k, INK, { s: false }) + C(x - 1.13 * k, y - 2.16 * k, 1.69 * k, '#ffffff', { s: false }) +
  C(x + 1.41 * k, y + 1.97 * k, 0.85 * k, '#ffffff', { s: false });

/** Shading and details cut off at a prop's silhouette. `id` must be unique in the whole app. */
export const clip = (id: string, shape: string, inner: string) =>
  `<clipPath id="${id}">${shape}</clipPath>` + G(inner, undefined, `clip-path="url(#${id})"`);

/** A path to clip details to, see clip(). */
export const outline = (d: string, attrs = '') => `<path d="${d}"${attrs}/>`;
