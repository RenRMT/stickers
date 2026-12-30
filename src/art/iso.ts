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
export const UX = 3.98, UY = 2.3, UH = 4.6;
export const WALL = 100 * UH;
export const CX = WORLD / 2;
export const TOPY = Math.round((WORLD - (WALL + 2 * N * UY)) / 2);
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

/** Multiply every outline width; for drawings whose units aren't pixels. */
export const strokes = (inner: string, k: number) =>
  inner.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${+(w * k).toFixed(3)}"`);
/** Draw on a floor or wall plane, in its own units, with outline widths still in pixels. */
export const flat = (inner: string, matrix: string) => G(strokes(inner, 1 / UX), matrix);

export const onFloor = (inner: string) => flat(inner, FLOOR_M);
/** Flat floor decor lifted h px (e.g. the top of a platform). */
export const onFloorAt = (h: number, inner: string) => flat(inner, `translate(0 ${-h}) ${FLOOR_M}`);
export const onLeft = (inner: string) => flat(inner, LEFT_M);
export const onRight = (inner: string) => flat(inner, RIGHT_M);

/** Screen point of a left-wall decor coordinate. */
export const wl = (x: number, y: number): [number, number] => [CX + (x - 100) * UX, TOPY + (100 - x) * UY + y * UH];
/** Screen point of a right-wall decor coordinate. */
export const wr = (x: number, y: number): [number, number] => [CX + x * UX, TOPY + x * UY + y * UH];

// Upright faces in the room. Local x runs in floor units along the face, local y is pixels
// with 0 at floor level and negative upward (like sprites).
/** Face at constant floor x, running along y from (x, y0); parallel to the left wall. */
export const faceX = (x: number, y0: number, inner: string) => {
  const [ex, ey] = fp(x, y0);
  return G(inner, `matrix(${-UX} ${UY} 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)})`, 'class="flat"');
};
/** Face at constant floor y, running along x from (x0, y); parallel to the right wall. */
export const faceY = (y: number, x0: number, inner: string) => {
  const [ex, ey] = fp(x0, y);
  return G(inner, `matrix(${UX} ${UY} 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)})`, 'class="flat"');
};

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

/**
 * Solid staircase with footprint (x, y, w, d) climbing to height h in n steps. `up` is the floor
 * direction the stairs climb toward. Each step is a full-height strip, drawn back to front.
 */
export function stairs(x: number, y: number, w: number, d: number, h: number, n: number, up: '-x' | '+x' | '-y' | '+y', top: string, left?: string, right?: string) {
  const neg = up[0] === '-';
  const strips: Array<[number, string]> = [];
  for (let i = 0; i < n; i++) {
    let bx = x, by = y, bw = w, bd = d;
    if (up[1] === 'y') { bd = d / n; by = neg ? y + d - (i + 1) * bd : y + i * bd; }
    else { bw = w / n; bx = neg ? x + w - (i + 1) * bw : x + i * bw; }
    strips.push([bx + by, isoBox(bx, by, bw, bd, (h * (i + 1)) / n, top, left, right)]);
  }
  return strips.sort((a, b) => a[0] - b[0]).map((s) => s[1]).join('');
}

/** Height of step surface at a point along a staircase made by stairs() (for placing props on steps). */
export const stepHeight = (t: number, h: number, n: number) => (h * Math.min(n, Math.floor(t * n) + 1)) / n;

export interface PitOpts {
  /** pit floor colour */
  bottom: string;
  /** colour of the two visible inner walls */
  wall: string;
  /** extra decor on the pit floor, in floor coordinates */
  floorDecor?: string;
  /** extra decor on the inner wall at constant y (local x = floor x - x0, local y = px below ground) */
  wallY?: string;
  /** extra decor on the inner wall at constant x (local x = floor y - y0) */
  wallX?: string;
  /** screen-space content drawn inside the pit, clipped to its opening (e.g. props standing in it) */
  inside?: string;
}
/** Sunken area cut into the floor with footprint (x, y, w, d), `depth` px deep. `id` must be unique. */
export function pit(id: string, x: number, y: number, w: number, d: number, depth: number, o: PitOpts) {
  const open = [fp(x, y), fp(x + w, y), fp(x + w, y + d), fp(x, y + d)];
  const pts = open.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');
  const low = [fp(x, y, -depth), fp(x + w, y, -depth), fp(x + w, y + d, -depth), fp(x, y + d, -depth)];
  return (
    `<clipPath id="${id}"><polygon points="${pts}"/></clipPath>` +
    `<g clip-path="url(#${id})">` +
    Poly(low, o.bottom, { s: false }) + (o.floorDecor ? onFloorAt(-depth, o.floorDecor) : '') +
    faceY(y, x, P(`M0 0 H${w} V${depth} H0 Z`, o.wall, { s: false }) + (o.wallY ?? '')) +
    faceX(x, y, P(`M0 0 H${d} V${depth} H0 Z`, shade(o.wall, -0.12), { s: false }) + (o.wallX ?? '')) +
    P(`M${low[3].join(' ')} L${low[0].join(' ')} L${low[1].join(' ')} M${low[0].join(' ')} L${open[0].join(' ')}`, 'none', { s: OUT, sw: 2, op: 0.5 }) +
    (o.inside ?? '') +
    `</g>` +
    Poly(open, 'none', { sw: 2.5 })
  );
}

/** Polygon on the floor plane given floor coords. */
export const floorPoly = (pts: Array<[number, number]>, fill: string, sw = 2) =>
  Poly(pts.map(([x, y]) => fp(x, y)), fill, { sw, s: sw ? OUT : false });
