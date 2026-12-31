// The parts faces are made of: ears, muzzles, noses, mouths, bills and eyes. Heads turn to the
// viewer's left, so noses and muzzles sit left of the middle and their far side is shorter.

import { C, E, G, INK, L, NOSTRIL, P, mir, sym } from './pen';

export type EyesKind = 'dot' | 'happy' | 'closed' | 'wink' | 'big';
export type MouthKind = 'w' | 'open' | 'smile' | 'o';

/** Scale around a point, and move it there from where it was drawn. */
const place = (svg: string, [fx, fy]: [number, number], x: number, y: number, kx = 1, ky = kx) =>
  G(svg, `translate(${x} ${y}) scale(${kx} ${ky}) translate(${-fx} ${-fy})`);

// --- ears ---------------------------------------------------------------------------

/** Round ears with a tuft of light fur in front of the dark inside. */
export function roundEars(fur: string, inner: string, tuft = '', far: [number, number, number] = [35, 25, 11.5], near: [number, number, number] = [87, 25, 12.5]) {
  const ear = ([x, y, r]: [number, number, number], dx: number) => C(x, y, r, fur) + C(x + dx, y + 1.2, r * 0.6, inner, { s: false });
  const hair = P('M33.9 33.6 C28.7 27.3 29.2 22.1 31.6 20.2 C33.6 24.4 35.6 25.6 37.3 23.6 C37.9 27.3 40.2 29 41.9 33 Z', tuft, { s: false });
  return (
    ear(far, 0.4) + (tuft && place(hair, [35, 25], far[0], far[1], far[2] / 11.5)) +
    ear(near, -0.4) + (tuft && place(hair, [35, 25], near[0], near[1], -near[2] / 11.5, near[2] / 11.5))
  );
}

/** Pointed ears with soft tips. */
export const pointEars = (fur: string, inner: string, tips?: string) =>
  sym(
    P('M26 40 C24.5 26 27.5 11 31 8 C36 6.5 45 13 52 23 Z', fur) + P('M29.5 38 Q28.5 25.8 33.2 13.6 Q42.3 18.3 48.5 25 Z', inner, { s: false }) +
      P('M50.5 28 C45.5 22 42.5 19 40 18 C41 21.5 40.5 23 37.5 23.5 C39.5 26 38.5 29 37.5 32 Z', fur, { s: false }) +
      (tips ? P('M27.5 20.2 C27.4 14 28.2 9.5 31 8 C34 7.2 35.4 10 40.4 14 Q34.2 21.1 27.5 20.2 Z', tips, { sw: 2 }) : ''),
    61,
  );

/** Leaf-shaped ears standing out sideways (hoofed animals). */
export function sideEars(far: string, near: string, inner: string, y: number, tilt: number) {
  const ear = (c: string) =>
    G(
      P('M30.5 4 C22.5 9 9.5 8.5 3 1 C7.5 -7 19.5 -9.5 30.5 -5 Z', c) + P('M26.5 2.5 C20.5 5 12.5 4.5 8 0.6 C11.5 -3.5 19.5 -5 26.5 -2.5 Z', inner, { s: false }),
      `translate(0 ${y}) rotate(${tilt} 16.5 0)`,
    );
  return ear(far) + mir(ear(near), 61.25);
}

// --- muzzles, drawn as markings: clipped to the head ------------------------------------

/** The soft shade on the near side of a muzzle. */
const fold = (c: string, op = 0.5, kx = 1, ky = kx) =>
  place(P('M54 54 C61.5 54.6 64.5 57.6 66.6 61 C69.6 67 65 75.6 51 76.6 C57.6 74 61 70.4 61 65.4 C61 60.6 58.6 57 54 54 Z', c, { s: false, op }), [50, 63], 50, 63, kx, ky);

/** The bear's muzzle, narrower at the bridge. `kx` and `ky` make it smaller or larger. */
export const muzzle = (c: string, shadow: string, kx = 1, ky = kx, dy = 0) =>
  fold(shadow, 0.5, kx, ky) +
  place(
    P('M49.2 50.5 C56.1 50.4 58.1 54.3 61.4 58.2 C66.6 63.6 60 73.7 45.8 74 C33.5 74.3 27.8 64.4 33.1 58.8 C38.4 54.7 42.6 50.6 49.2 50.5 Z', c, { s: false }),
    [46.3, 63], 46.3, 63 + dy, kx, ky,
  );

/** Whisker pads, the near one wider. `x` and `y` are the middle of the far pad, `chin` adds a pale chin. */
export const pads = (c: string, shadow: string, dots = '', x = 42.3, y = 66.1, chin = false) =>
  fold(shadow, 0.38) + E(x, y, 5.6, 5.4, c, { s: false }) + E(x + 10.4, y - 0.4, 8, 5.5, c, { s: false }) +
  (chin ? E(47.5, 72, 7.2, 4.3, c, { s: false }) : '') +
  (dots &&
    [[-3.4, 0.1], [-1.5, 2.6], [13.9, -0.5], [11.6, 2.3]].map(([dx, dy]) => E(x + dx, y + dy, 0.6, 0.65, dots, { s: false })).join(''));

export const WHISKERS = 'M36 63.4 Q29 61.4 24 61.8 M36 66.8 Q31 67 27.6 68.6 M69 63.4 Q83 60.4 97.4 60.8 M69 67 Q82 67 94 69.4';
export const whiskers = (c = '#8d7466') => L(WHISKERS, c, 1.5);

// --- noses ----------------------------------------------------------------------------

/** Soft dark triangle with two nostrils. */
export const nose = (x = 45.3, y = 57, kx = 1, ky = kx) =>
  place(
    P('M40.2 55 C41 53.1 49.6 52.8 50.5 54.6 C50.9 57.5 46.2 60.6 44 60.9 C42.1 60.8 39.6 58 40.2 55 Z', INK, { s: false }) +
      L('M41.1 58.1 C41.9 57.1 42.5 57.2 42.8 58.5 M47.8 57.9 C46.9 56.9 46.1 57.1 45.4 58.4', NOSTRIL, 0.9, { op: 0.6 }) +
      E(43.15, 55.1, 1.6, 0.75, '#ffffff', { s: false, op: 0.7, t: 'rotate(-5 43.15 55.1)' }),
    [45.3, 57], x, y, kx, ky,
  );

/** Small coloured triangle. */
export const smallNose = (x = 46.7, y = 59.9, k = 1, c = '#ea949d', line = '#b9656d') =>
  place(
    P('M43.7 58.4 C45.6 57.4 47.6 57.3 49.8 58.2 C49.2 59.8 48.1 61 46.5 61.9 C45 61.1 44.1 60 43.7 58.4 Z', c, { s: line, sw: 1 }) +
      E(45.7, 58.7, 0.95, 0.47, '#ffffff', { s: false, op: 0.8 }),
    [46.7, 59.9], x, y, k,
  );

// --- mouths -----------------------------------------------------------------------------

/** Where the mouth hangs: the middle of the "w", its size, and the top of the line up to the nose. */
export type MouthAt = [x: number, y: number, k?: number, stem?: number];

const RED = '#b3595c';
const TONGUE = '#f2a5a4';

/** The nose stays put; an open mouth takes the place of the "w" and the line above it. */
export function mouth(kind: MouthKind | undefined, [x, y, k = 1, stem]: MouthAt, closed?: string) {
  if (kind === 'open') {
    return place(
      P('M39.2 63.4 C42.1 64.6 46.2 64.5 51.5 63 C51.3 68.7 49 71.7 44.8 71.8 C41.5 71.9 39.8 69.2 39.2 63.4 Z', RED, { s: INK, sw: 1.8 }) +
        E(44.7, 69.6, 2.7, 1.55, TONGUE, { s: false }),
      [44, 64.9], x, y, k,
    );
  }
  if (kind === 'o') {
    return place(E(44.5, 66.9, 3, 3.5, RED, { s: INK, sw: 1.8, t: 'rotate(-4 44.5 66.9)' }) + E(44.5, 69, 1.5, 0.95, TONGUE, { s: false }), [44, 64.9], x, y, k);
  }
  if (closed) return closed;
  const w = `M${-4.7 * k} ${0.55 * k} C${-3.2 * k} ${3.1 * k} ${-1.7 * k} ${2.9 * k} 0 0 C${2.4 * k} ${2.8 * k} ${4.8 * k} ${2.8 * k} ${7.4 * k} ${0.1 * k}`;
  return L(w.replace(/\d+\.\d+/g, (v) => String(+(+v).toFixed(2))) + (stem ? ` M0 ${+(stem - y).toFixed(2)} V0` : ''), INK, 1.9, { t: `translate(${x} ${y})` });
}

/** The duck's bill. The lower half drops; the top stays flat. */
export function duckBill(kind?: MouthKind) {
  const [fill, dark, low] = ['#ebab67', '#c1814a', '#d98f52'];
  const top =
    P('M44.6 52.6 C49 49.8 55.4 51.4 57.2 55.4 C58.6 59.8 62.8 61.6 65.4 64.4 C67 67.4 63 69.6 57.8 68.4 C50 66.6 43 67.4 37 69.4 C31.4 71 27.6 68.2 29.4 64.8 C32.2 61 40.4 57.2 44.6 52.6 Z', fill, { sw: 2.2 }) +
    P('M30.6 65.4 Q33 63.4 36.4 63.8 Q36.8 66.6 33.4 68 Q30.8 68 30.6 65.4 Z', dark, { s: false, op: 0.5 }) + L('M44.8 57.8 q-2.2 .9 -2.4 2.6 M52.8 57.4 q1.5 1.3 .8 2.8', dark, 1.6);
  if (kind === 'open') {
    return G(
      P('M34 66.6 Q50 62 63.6 63.4 L62.6 66 Q56 74.9 40.5 75.6 Z', RED, { sw: 2 }) + E(50, 72.4, 7.6, 3.2, TONGUE, { s: false, t: 'rotate(-12 50 72.4)' }) +
        P('M63.4 64.4 Q56 74.3 42.1 74 C38.1 73.4 36.3 76.2 38.7 78 C46.5 80.1 60.4 77.9 65.4 65.4 Z', low, { sw: 2.2 }) + top,
      'translate(0 -3)',
    );
  }
  if (kind === 'o') {
    return G(
      G(
        P('M34 66.6 Q50 62 63.6 63.4 L62.6 66 Q56 73.2 40.5 73.2 Z', RED, { sw: 2 }) + E(50, 70.6, 7.6, 2.4, TONGUE, { s: false, t: 'rotate(-12 50 70.6)' }) +
          P('M63.4 64.4 Q56 72.6 42.1 71.6 C38.1 71 36.3 73.8 38.7 75.7 C46.5 78.6 60.4 76.7 65.4 65.4 Z', low, { sw: 2.2 }) + top,
        'translate(50 0) scale(0.9 1) translate(-50 0)',
      ),
      'translate(0 -1.6)',
    );
  }
  return P('M34.5 68 Q43 77.6 58 67.4 Z', low, { sw: 2.2 }) + top;
}

/** The penguin's small hooked beak, which opens like the duck's bill. */
export function penguinBeak(kind?: MouthKind) {
  const [fill, low] = ['#ecb26b', '#d98f52'];
  const top =
    P('M46.6 52.8 C51.4 51.2 56 54 57.6 58 C59 61.4 58.2 63.8 55 64.2 C49.4 64.6 43.8 65.8 39.8 68 C36 69.8 33.8 67.4 35.2 64.6 C38 60 41.6 54.8 46.6 52.8 Z', fill, { sw: 2.2 }) +
    L('M46.2 58 q-1.6 .7 -1.8 2.2', '#c1814a', 1.5);
  if (kind !== 'open' && kind !== 'o') return P('M38.4 65.2 Q45 72 54.4 63.6 Z', low, { sw: 2.1 }) + top;
  const drop = kind === 'open' ? 0 : -2.2;
  return G(
    P(`M39 66 Q47 62.6 56 62.4 Q56 ${71 + drop} 43.6 ${74 + drop} Z`, RED, { sw: 2 }) + E(49, 70 + drop, 4.6, 2.3, TONGUE, { s: false, t: `rotate(-24 49 ${70 + drop})` }) +
      P(`M56.4 62.8 Q54.4 ${71 + drop} 44.6 ${72.6 + drop} C41.6 ${72.8 + drop} 41 ${75.4 + drop} 43.4 ${76.2 + drop} C50 ${77.4 + drop} 58.4 ${73.4 + drop} 58.6 63.2 Z`, low, { sw: 2.1 }) + top,
    'translate(0 -1.5)',
  );
}

/** The owl's golden beak: the lower half shows under the hook when it opens. */
export function owlBeak(kind?: MouthKind) {
  const drop = kind === 'open' ? 3 : kind === 'o' ? 1 : -9;
  const low =
    drop < 0
      ? ''
      : P(`M45 62 L54 59 Q56.4 ${67 + drop} 50.6 ${71.4 + drop} Q47 ${71.6 + drop} 45 62 Z`, RED, { sw: 2 }) +
        P(`M46.4 ${67.6 + drop} Q51 ${69 + drop} 54.6 ${64.4 + drop} Q55 ${70.6 + drop} 50.4 ${72.4 + drop} Q47.2 ${72 + drop} 46.4 ${67.6 + drop} Z`, '#d99a50', { sw: 2 });
  return (
    low + P('M43.6 56.4 C45.8 53 52.6 52.6 54.6 55.8 C55.6 60 51 64.8 44.6 69.8 C42.6 66 42 60 43.6 56.4 Z', '#eeb872', { sw: 2.2 }) +
    L('M50.4 55.4 C52 59 49.4 62.6 46.6 65.4', '#d99a50', 2, { op: 0.7 }) + L('M45.6 57.6 v1.3 M49.4 57.4 v1.4', '#c1814a', 1.4)
  );
}

/** The frog's wide mouth changes shape itself: a huge grin, or a small round one. */
export function frogMouth(kind?: MouthKind) {
  const nostrils = L('M41.6 54.4 q.5 1.5 1.6 1 M49.6 54.2 q-1 1.6 -2.3 .8', '#5f8f4e', 1.7);
  if (kind === 'open') {
    return (
      nostrils +
      place(
        P('M26.4 58.6 Q45 63.6 81.6 57.4 C80.6 68.6 66 76 47 76 C34.6 75.6 27 68 26.4 58.6 Z', RED, { s: false }) +
          P('M36.4 73.9 Q49 68 61.6 74 Q54.6 76 47 76 Q41 75.8 36.4 73.9 Z', TONGUE, { s: false }) +
          L('M26.4 58.6 Q45 63.6 81.6 57.4 C80.6 68.6 66 76 47 76 C34.6 75.6 27 68 26.4 58.6 Z', INK, 2.4) + L('M25 60 Q25.4 57.6 27.6 57.4 M80.4 56 Q82.8 55.8 83.4 58.2', INK, 2.2),
        [57, 66], 57, 66, 0.92,
      )
    );
  }
  if (kind === 'o') {
    return (
      nostrils + P('M43 60.6 C50.6 60.4 54.6 63 54.4 66.6 C54.2 70.4 49.6 72.4 43.4 72.2 C37.4 72 34 69.8 34 66.4 C34 63 37 60.8 43 60.6 Z', RED, { s: INK, sw: 2.4 }) +
      P('M38.6 70.4 Q44 67.8 49.6 70.4 Q46.6 71.2 43.4 71 Q40.8 71 38.6 70.4 Z', TONGUE, { s: false })
    );
  }
  return nostrils + L('M26 58.4 Q28.4 66.4 42 67 Q68 67.6 82 57', INK, 2.4);
}

// --- eyes ---------------------------------------------------------------------------------

/** Eye centres: far (left) then near (right). */
export type EyesAt = [fx: number, fy: number, nx: number, ny: number];

export interface EyeStyle {
  at: EyesAt;
  size: number;
  /** soft outer point (cats, tigers, lions and foxes) */
  pointed?: boolean;
  /** coloured ring around the pupil (the owl) */
  iris?: string;
  /** pale ring around open eyes, for dark masks */
  ring?: string;
  /** colour of closed and smiling eyes */
  lids: string;
}

/** Tall ovals with a big highlight at the upper left and a small one at the lower right. */
export function eyes(kind: EyesKind | undefined, { at: [fx, fy, nx, ny], size, pointed, iris, ring, lids }: EyeStyle) {
  const shine = (x: number, y: number, k: number) =>
    C(x - 1.07 * k, y - 2.05 * k, 1.6 * k, '#ffffff', { s: false }) + C(x + 1.34 * k, y + 1.87 * k, 0.8 * k, '#ffffff', { s: false, op: 0.85 });
  const open = (x: number, y: number, far: boolean, grow = 1) => {
    // the far eye is a little smaller
    const k = size * grow * (far ? 0.93 : 1);
    const halo = ring ? E(x, y, 5.8 * k, 6.8 * k, ring, { s: false, op: 0.5 }) : '';
    if (iris) {
      return E(x, y, 6.7 * k, 7.6 * k, INK, { s: false }) + E(x, y + 0.4, 5.75 * k, 6.55 * k, iris, { s: false }) + E(x, y, 4.25 * k, 5.8 * k, INK, { s: false }) + shine(x, y, 1.32 * k);
    }
    if (pointed) {
      const s = P('M-4.9 .9 C-3.7 -4.75 2.7 -6 4.9 -.25 C3.4 5.25 -2.9 5.75 -4.9 .9 Z', INK, { s: INK, sw: 2 });
      return halo + G(s, `translate(${x} ${y}) rotate(${far ? 8 : -8}) scale(${far ? -k : k} ${k})`) + shine(x, y, k * 0.98);
    }
    return halo + E(x, y, 3.92 * k, 5 * k, INK, { s: false }) + shine(x, y, k);
  };
  const arc = (x: number, y: number, far: boolean, up: boolean) => {
    const [cx, w] = far ? [x - 1.3, 4.4] : [x, 5];
    const [ends, bend] = up ? [y + 1.1, y - 6.4] : [y - 1.5, y + 4.5];
    return L(`M${+(cx - w).toFixed(1)} ${+ends.toFixed(1)} Q${+cx.toFixed(1)} ${+bend.toFixed(1)} ${+(cx + w).toFixed(1)} ${+ends.toFixed(1)}`, lids, 2.8);
  };
  switch (kind) {
    case 'happy': return arc(fx, fy, true, true) + arc(nx, ny, false, true);
    case 'closed': return arc(fx, fy, true, false) + arc(nx, ny, false, false);
    case 'wink': return open(fx, fy, true) + arc(nx, ny, false, true);
    case 'big': return open(fx, fy, true, 1.2) + open(nx, ny, false, 1.2);
    default: return open(fx, fy, true) + open(nx, ny, false);
  }
}
