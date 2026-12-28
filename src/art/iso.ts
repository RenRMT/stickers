// Isometric "cut-away room" geometry shared by every scene.
// A pointy-top hexagon holds two back walls and a floor. The room is N floor units on each
// side and 100 units tall; one unit is a fixed size on screen, so furniture and stickers keep
// the same proportions however big the room is.
//
//                 back corner (CX, TOPY)
//   far-left top     |      far-right top
//      left wall     |  right wall
//   far-left     (CX, CY)     far-right
//            floor
//                 front corner
//
// Three local coordinate systems are exposed as SVG transforms so decor can be drawn "flat"
// and get the isometric skew for free:
//   floor:  x -> along the right wall's base (0..N), y -> along the left wall's base (0..N)
//   right:  x from the back corner outward (0..N), y from top (0) to floor (100)
//   left:   x toward the back corner, y from top (0) to floor (100). Left-wall decor is drawn
//           in coordinates where the back corner is at x = 100 and the far edge at x = -EXT,
//           so it lines up with the floor (floor y = 100 - wall x).

import { WORLD } from '../world';
import { G, OUT, Poly, P, shade } from './svg';

/** Room size in floor units (original design was 100). */
export const N = 150;
/** How far the room extends past the original 100-unit design. */
export const EXT = N - 100;
/** Pixels per unit along each axis. */
const UX = 3.98, UY = 2.3, UH = 4.6;
export const WALL = 100 * UH;
export const CX = WORLD / 2;
export const TOPY = Math.round((WORLD - (WALL + 2 * N * UY)) / 2);
export const CY = TOPY + WALL;
const SIDE_X = N * UX, SIDE_Y = N * UY;

export const HEX_PTS: Array<[number, number]> = [
  [CX, TOPY], [CX + SIDE_X, TOPY + SIDE_Y], [CX + SIDE_X, CY + SIDE_Y],
  [CX, CY + 2 * SIDE_Y], [CX - SIDE_X, CY + SIDE_Y], [CX - SIDE_X, TOPY + SIDE_Y],
].map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]) as Array<[number, number]>;
export const HEX = HEX_PTS.map((p) => p.join(',')).join(' ');

/** Floor coordinate plus optional height in pixels -> screen point. */
export function fp(x: number, y: number, h = 0): [number, number] {
  return [CX + (x - y) * UX, CY + (x + y) * UY - h];
}
/** Middle of the floor (where tapped stickers land). */
export const FLOOR_CENTER = fp(N / 2, N / 2);

// left-wall decor x = 100 sits at the back corner
export const FLOOR_M = `matrix(${UX} ${UY} ${-UX} ${UY} ${CX} ${CY})`;
export const LEFT_M = `matrix(${UX} ${-UY} 0 ${UH} ${CX - 100 * UX} ${TOPY + 100 * UY})`;
export const RIGHT_M = `matrix(${UX} ${UY} 0 ${UH} ${CX} ${TOPY})`;

export const onFloor = (inner: string) => G(inner, FLOOR_M, 'class="flat"');
export const onLeft = (inner: string) => G(inner, LEFT_M, 'class="flat"');
export const onRight = (inner: string) => G(inner, RIGHT_M, 'class="flat"');

/** Wall/floor extents in decor coordinates, for full-surface fills and patterns. */
export const LEFT_X0 = -EXT, LEFT_X1 = 100;
export const RIGHT_X0 = 0, RIGHT_X1 = N;

/** Place an upright sprite whose base (0,0) stands on floor point (x, y). */
export const at = (x: number, y: number, inner: string, scale = 1, flip = false, h = 0) => {
  const [sx, sy] = fp(x, y, h);
  return G(inner, `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${flip ? -scale : scale} ${scale})`);
};

export interface Sprite {
  x: number;
  y: number;
  svg: string;
  s?: number;
  flip?: boolean;
  /** standing height above the floor (e.g. on a platform) */
  h?: number;
}
/** Draw upright sprites back-to-front so nearer ones overlap farther ones. */
export const sprites = (list: Sprite[]) =>
  [...list].sort((a, b) => a.x + a.y - (b.x + b.y)).map((p) => at(p.x, p.y, p.svg, p.s, p.flip, p.h)).join('');

/** Solid isometric box on the floor: origin corner (x,y), size w (along x) by d (along y), height h px. */
export function isoBox(x: number, y: number, w: number, d: number, h: number, top: string, left?: string, right?: string, sw = 2.5) {
  left ??= shade(top, -0.12);
  right ??= shade(top, -0.25);
  const o = { sw };
  return (
    Poly([fp(x, y + d), fp(x + w, y + d), fp(x + w, y + d, h), fp(x, y + d, h)], left, o) +
    Poly([fp(x + w, y), fp(x + w, y + d), fp(x + w, y + d, h), fp(x + w, y, h)], right, o) +
    Poly([fp(x, y, h), fp(x + w, y, h), fp(x + w, y + d, h), fp(x, y + d, h)], top, o)
  );
}

/** Polygon on the floor plane given floor coords. */
export const floorPoly = (pts: Array<[number, number]>, fill: string, sw = 2) =>
  Poly(pts.map(([x, y]) => fp(x, y)), fill, { sw, s: sw ? OUT : false });

export interface RoomOpts {
  mat: string;
  left: string;
  right: string;
  floor: string;
  /** decor drawn in left-wall space */
  leftDecor?: string;
  rightDecor?: string;
  /** decor drawn in floor space (flat, e.g. rugs, tiles) */
  floorDecor?: string;
  /** screen-space content drawn after walls+floor, clipped to the hexagon (furniture, trees) */
  front?: string;
  /** screen-space content drawn before floor decor but after walls (rare) */
  back?: string;
}

/** Full scene background: mat paper, hexagon room, white die-cut frame. */
export function room(o: RoomOpts) {
  const stripes = Array.from({ length: Math.ceil(WORLD / 220) + 5 }, (_, i) => {
    const x = -WORLD * 0.45 + i * 220;
    return P(`M${x} 0 L${x + 110} 0 L${x + 110 + WORLD} ${WORLD} L${x + WORLD} ${WORLD}Z`, '#ffffff', { s: false, op: 0.05 });
  }).join('');
  const [top, rTop, rBot, bot, lBot, lTop] = HEX_PTS;
  const corner: [number, number] = [CX, CY];
  const lw = Poly([lTop, top, corner, lBot], o.left, { s: false });
  const rw = Poly([top, rTop, rBot, corner], o.right, { s: false });
  const fl = Poly([corner, rBot, bot, lBot], o.floor, { s: false });
  const edges = P(`M${top.join(' ')} L${corner.join(' ')} M${lBot.join(' ')} L${corner.join(' ')} L${rBot.join(' ')}`, 'none', { s: shade(o.right, -0.45), sw: 3, op: 0.55 });
  return (
    `<rect x="0" y="0" width="${WORLD}" height="${WORLD}" fill="${o.mat}"/>` + stripes +
    `<g clip-path="url(#hexclip)">` +
    lw + rw +
    (o.leftDecor ? onLeft(o.leftDecor) : '') +
    (o.rightDecor ? onRight(o.rightDecor) : '') +
    (o.back ?? '') +
    fl +
    (o.floorDecor ? onFloor(o.floorDecor) : '') +
    edges +
    (o.front ?? '') +
    `</g>` +
    `<polygon points="${HEX}" fill="none" stroke="#fffaf0" stroke-width="14" stroke-linejoin="round"/>` +
    `<polygon points="${HEX}" fill="none" stroke="${OUT}" stroke-width="2" stroke-linejoin="round" opacity="0.35"/>`
  );
}
