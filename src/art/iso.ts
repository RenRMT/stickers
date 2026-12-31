// Isometric "cut-away room" geometry shared by every scene.
// A pointy-top hexagon holds two back walls and a floor. The room is N floor units on each
// side; one unit is a fixed size on screen, so stickers keep the same proportions however big
// the picture is. The backdrops in src/assets/scenes/ are drawn to these measurements.
//
//                 back corner (CX, TOPY)
//   far-left top     |      far-right top
//      left wall     |  right wall
//   far-left     (CX, CY)     far-right
//            floor
//                 front corner

import { WORLD } from '../world';

/** Room size in floor units. */
const N = 150;
/** Pixels per unit along each axis. */
export const UX = 3.98, UY = 2.3;
const WALL = 460;
export const CX = WORLD / 2;
const TOPY = Math.round((WORLD - (WALL + 2 * N * UY)) / 2);
export const CY = TOPY + WALL;
const SIDE_X = N * UX, SIDE_Y = N * UY;

/**
 * Part of the world a background fills: a hexagon between two heights. The back corner of the first
 * room's floor is at (CX, CY) in every picture; walls and extra floors only make it taller.
 */
export interface Picture { top: number; bottom: number }
/** The original room; the other pictures are measured from it. */
export const ROOM: Picture = { top: TOPY, bottom: CY + 2 * SIDE_Y };
/** A scene with 690 px high walls. */
export const SMALL: Picture = { top: CY - 690, bottom: ROOM.bottom };
/** Extended scenes: 640 px more below the first room, or above it. */
export const BIG_DOWN: Picture = { top: SMALL.top, bottom: SMALL.bottom + 640 };
export const BIG_UP: Picture = { top: SMALL.top - 640, bottom: SMALL.bottom };

/** Corners of a picture's hexagon, clockwise from the top; `out` moves the edges outward. */
export function hexPts({ top, bottom }: Picture, out = 0): Array<[number, number]> {
  const w = SIDE_X + out, k = out * (1 / Math.cos(Math.atan2(SIDE_Y, SIDE_X)) - SIDE_Y / SIDE_X), v = out / Math.cos(Math.atan2(SIDE_Y, SIDE_X));
  return [[CX, top - v], [CX + w, top + SIDE_Y - k], [CX + w, bottom - SIDE_Y + k], [CX, bottom + v], [CX - w, bottom - SIDE_Y + k], [CX - w, top + SIDE_Y - k]];
}
const points = (pts: Array<[number, number]>) => pts.map(([x, y]) => `${+x.toFixed(1)},${+y.toFixed(1)}`).join(' ');

export interface View { x: number; y: number; w: number; h: number }
/** Visible area of a picture: its hexagon plus the white frame and the stitches around it. */
const FRAME = 34;
export const viewOf = ({ top, bottom }: Picture): View =>
  ({ x: CX - SIDE_X - FRAME, y: top - FRAME, w: 2 * (SIDE_X + FRAME), h: bottom - top + 2 * FRAME });
export const viewBox = (v: View) => `${v.x} ${v.y} ${v.w} ${v.h}`;
/** Nearest point inside a visible area. */
export const clampTo = (v: View, x: number, y: number) => ({
  x: Math.max(v.x, Math.min(v.x + v.w, x)),
  y: Math.max(v.y, Math.min(v.y + v.h, y)),
});

/** Clip a background to its hexagon and frame it. */
export const framed = (p: Picture, inner: string) => {
  const id = `hex${Math.round(-p.top)}-${Math.round(p.bottom)}`;
  return `<clipPath id="${id}"><polygon points="${points(hexPts(p))}"/></clipPath><g clip-path="url(#${id})">${inner}</g>` +
    `<polygon points="${points(hexPts(p))}" fill="none" stroke="#fffaf0" stroke-width="18" stroke-linejoin="round"/>` +
    `<polygon points="${points(hexPts(p, 23))}" fill="none" stroke="#fffaf0" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="15 11" opacity="0.8"/>`;
};

/** Middle of the floor (where tapped stickers land). */
export const FLOOR_CENTER: [number, number] = [CX, CY + SIDE_Y];
