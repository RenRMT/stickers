// Isometric drawing kit for prop stickers. Props are drawn in the same projection as the room,
// in sticker-local coordinates: (x, y) are floor units along the right and the left wall, with the
// prop's footprint centred on (0, 0), and z is pixels above the floor. Everything is mapped point by
// point, so outlines keep an even stroke at any sticker scale.

import { UX, UY } from '../iso';
import type { O } from '../svg';
import { P } from './props/parts';

export type Pt = [number, number];

/** Floor point (x, y) at height z px -> sticker-local screen point. */
export const ip = (x: number, y: number, z = 0): Pt => [(x - y) * UX, (x + y) * UY - z];

const path = (pts: Pt[], close = true) => 'M' + pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(' L') + (close ? ' Z' : '');
export const poly = (pts: Pt[], fill: string, o?: O) => P(path(pts), fill, o);
export const line = (pts: Pt[], stroke: string, sw = 2.5, o: O = {}) => P(path(pts, false), 'none', { ...o, s: stroke, sw });

/** Translate upright (front-facing) art so its base sits at floor point (x, y, z). */
export const stand = (x: number, y: number, z: number, inner: string, s = 1) => {
  const [a, b] = ip(x, y, z);
  return `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(${s})">${inner}</g>`;
};
