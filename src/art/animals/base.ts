// Composes a chibi animal sticker in 3/4 view (facing the viewer's left) from
// species + outfit + hat + activity pose + held item.

import type { StickerDef } from '../types';
import { C, E, G, INK, L, P, shade, tube } from './pen';
import { HELD, type Part } from './items';
import { BODIES, BODY_PATH, FACE, HATS, HELMET, NECK } from './outfits';
import { LEGS, POSES, type Legs, type Limb, type Pose, type Pt } from './poses';
import { HEADS, SPECIES, union } from './species';

export interface AnimalSpec {
  sp: keyof typeof SPECIES | string;
  /** body key, optionally with colour: 'tee' or ['tee', '#ff0'] */
  body?: string | [string, string];
  hat?: string;
  face?: string;
  neck?: string;
  helmet?: boolean;
  held?: string;
  /** override the activity pose implied by the held item */
  pose?: Pose;
  /** override just the legs (e.g. 'walk', 'sit') */
  legs?: keyof typeof LEGS;
  eyes?: 'dot' | 'happy' | 'closed' | 'wink' | 'big';
  mouth?: 'w' | 'open' | 'smile' | 'o';
  /** extra SVG drawn on top (e.g. a speech heart) */
  extra?: string;
}

const PIVOT: Pt = [60, 118];
const NECK_PT: Pt = [60, 80];
const SHOULDER_FAR: Pt = [47, 86];
const SHOULDER_NEAR: Pt = [73, 86];
/** Front-of-body decoration follows the 3/4 turn: slide left, compress. */
const DECO_T = 'translate(-3 0) translate(60 0) scale(0.92 1) translate(-60 0)';

function rot([x, y]: Pt, deg: number, [cx, cy]: Pt): Pt {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c];
}

const pt = ([x, y]: Pt) => `${+x.toFixed(1)} ${+y.toFixed(1)}`;
const limbPath = (from: Pt, l: Limb) =>
  l.elbow ? `M${pt(from)} L${pt(l.elbow)} L${pt(l.to)}` : l.via ? `M${from[0].toFixed(1)} ${from[1].toFixed(1)} Q${l.via[0]} ${l.via[1]} ${l.to[0]} ${l.to[1]}` : `M${from[0].toFixed(1)} ${from[1].toFixed(1)} L${l.to[0]} ${l.to[1]}`;

/** Eyes are tall ovals with a big highlight at the upper left and a small one at the lower right. */
function eyes(kind: AnimalSpec['eyes'], [fx, fy, nx, ny]: [number, number, number, number], lids = INK, size = 1) {
  const dot = (x: number, y: number, k0: number) => {
    const k = k0 * size;
    return E(x, y, 4.14 * k, 5.26 * k, INK, { s: false }) + C(x - 1.13 * k, y - 2.16 * k, 1.69 * k, '#ffffff', { s: false }) +
      C(x + 1.41 * k, y + 1.97 * k, 0.85 * k, '#ffffff', { s: false, op: 0.85 });
  };
  const arc = (x: number, y: number, up: boolean, k: number) => {
    const [ends, bend] = up ? [y + 2, y - 5.5] : [y - 1, y + 5];
    return L(`M${x - 5 * k} ${ends} Q${x} ${bend} ${x + 5 * k} ${ends}`, lids, 2.8);
  };
  // the far eye is a little smaller
  switch (kind) {
    case 'happy': return arc(fx, fy, true, 0.88) + arc(nx, ny, true, 1);
    case 'closed': return arc(fx, fy, false, 0.88) + arc(nx, ny, false, 1);
    case 'wink': return dot(fx, fy, 0.92) + arc(nx, ny, true, 1);
    case 'big': return dot(fx, fy, 1.12) + dot(nx, ny, 1.22);
    default: return dot(fx, fy, 0.92) + dot(nx, ny, 1);
  }
}

function mouthShape(kind: AnimalSpec['mouth'], [x, y]: Pt, noMouth?: boolean) {
  switch (kind) {
    case 'open':
      return P(`M${x - 5} ${y - 0.5} Q${x} ${y + 1} ${x + 5} ${y - 0.5} Q${x + 4.5} ${y + 7} ${x} ${y + 7} Q${x - 4.5} ${y + 7} ${x - 5} ${y - 0.5} Z`, '#b3595c', { s: INK, sw: 1.8 }) +
        E(x, y + 5, 2.7, 1.5, '#f2a5a4', { s: false });
    case 'o': return E(x, y + 2.5, 2.3, 2.8, '#b3595c', { s: INK, sw: 1.6 });
    default: return noMouth ? '' : L(`M${x - 5} ${y} Q${x - 2.5} ${y + 3.6} ${x} ${y} Q${x + 2.5} ${y + 3.6} ${x + 5} ${y}`, INK, 1.9);
  }
}

function head(sp: (typeof SPECIES)[string], a: AnimalSpec, eyesKind: AnimalSpec['eyes'], mouth: AnimalSpec['mouth']) {
  const shape = sp.head ?? 'round';
  let skin = sp.marks ?? '';
  if (!sp.noFace) {
    const [fx, fy, nx, ny] = sp.blushAt ?? [28.5, 63, 77, 63.5];
    const blush = sp.blush ?? '#ee958e';
    skin += E(fx, fy, 4.6, 3.4, blush, { s: false, op: 0.5 }) + E(nx, ny, 6.4, 4, blush, { s: false, op: 0.5 });
  }
  let out = sp.back ?? '';
  out += union([HEADS[shape], ...(sp.skull ?? [])], sp.fur);
  out += G(skin, undefined, `clip-path="url(#head-${shape})"`);
  // markings run up to the edge, so redraw the outline (bumps on the skull would be cut by it)
  if (!sp.skull) out += P(HEADS[shape], 'none');
  if (!sp.noFace) out += eyes(eyesKind, sp.eyes ?? [36, 53, 66, 53.5], sp.lids, sp.eyeSize);
  const mouthSvg = mouthShape(mouth, sp.mouthAt ?? [50, 63], sp.noMouth);
  out += (sp.teeth ?? '') + (sp.mouthOver ? sp.nose + mouthSvg : mouthSvg + sp.nose);
  out += sp.top ?? '';
  if (a.face) out += FACE[a.face] ?? '';
  if (a.hat) out += G(HATS[a.hat] ?? '', 'translate(1 0)');
  if (a.helmet) out += HELMET;
  return out;
}

export function animal(a: AnimalSpec): string {
  const sp = SPECIES[a.sp];
  if (!sp) throw new Error(`unknown species ${a.sp}`);
  const item = a.held ? HELD[a.held] : undefined;
  if (a.held && !item) throw new Error(`unknown held item ${a.held}`);
  const poseKey = a.pose ?? item?.pose ?? 'stand';
  const pose = POSES[poseKey === 'sit' && !item ? 'rest' : poseKey];
  if (!pose) throw new Error(`unknown pose ${a.pose}`);
  const legs = a.legs ? LEGS[a.legs] : pose.legs ?? LEGS.stand;
  const dy = pose.dy ?? legs.dy ?? 0;
  const lean = pose.lean ?? 0;
  const tilt = pose.tilt ?? 0;

  const [bk, bc] = Array.isArray(a.body) ? a.body : [a.body ?? 'none', undefined];
  const body = (BODIES[bk] ?? BODIES.none)(bc);
  const fur = sp.fur;
  const limb = sp.limb ?? fur;
  const sleeve = body.top || limb;
  const legC = body.legs || limb;
  const feet = body.shoes || sp.feet || legC;

  // torso-space -> canvas
  const up = (p: Pt): Pt => {
    const [x, y] = rot(p, lean, PIVOT);
    return [x, y + dy];
  };
  const upperT = `translate(0 ${dy}) rotate(${lean} ${PIVOT[0]} ${PIVOT[1]})`;

  const hand = { far: pose.far.to, near: pose.near.to };
  const partsAt = (layer: 'back' | 'front') =>
    (item?.parts ?? []).filter((p) => (p.layer ?? 'front') === layer).map((p) => placePart(p, hand)).join('');

  const farSleeve = shade(sleeve, -0.08);
  const farArm = tube(limbPath(up(SHOULDER_FAR), pose.far), farSleeve, 11.5);
  const farPaw = C(pose.far.to[0], pose.far.to[1], 6.4, shade(limb, -0.06));
  const nearArm = tube(limbPath(up(SHOULDER_NEAR), pose.near), sleeve, 11.5);
  const nearPaw = C(pose.near.to[0], pose.near.to[1], 6.4, limb);

  const hipFar: Pt = [53, 113 + dy], hipNear: Pt = [67, 113 + dy];
  const leg = (hip: Pt, l: Limb, color: string, shoe: string) =>
    tube(limbPath(hip, l), color, 13) + E(l.to[0] - 2, l.to[1] + 0.5, 9, 5.8, shoe);
  const legsSvg = legs.front
    ? sitting(legs, legC, feet, !!body.shape)
    : leg(hipFar, legs.far, shade(legC, -0.08), shade(feet, -0.08)) + leg(hipNear, legs.near, legC, feet);

  let out = partsAt('back');
  // tail and far arm sit behind everything else
  let upperBack = sp.tail ?? '';
  if (body.back) upperBack += G(body.back, 'translate(5 0)');
  out += G(upperBack, upperT);
  out += farArm;
  if (!pose.farFront) out += farPaw;
  if (!legs.front) out += legsSvg;

  // torso + head move together with lean / crouch
  const torso = body.top || fur;
  let front = !body.top && sp.belly ? E(56, 108, 14, 16, sp.belly, { s: false }) : '';
  front += G(body.deco ?? '', DECO_T);
  // sitting: the trousers' seat covers the bottom of the shirt
  if (legs.front && body.top) front += P('M26 113 Q56 119 96 113 V136 H26 Z', legC);
  let upper = P(body.shape ?? BODY_PATH, torso);
  if (body.shape) upper += front;
  else {
    // one flat shadow down the near side
    const shadow = P('M77 70 C81 90 84 112 74 130 L94 130 L94 70 Z', shade(torso, -0.09), { s: false });
    upper += G(shadow + front, undefined, 'clip-path="url(#bodyclip)"') + P(BODY_PATH, 'none');
  }
  // a vet cone goes over the shoulders but behind the head
  const cone = a.neck === 'cone';
  upper += G((body.neck ?? '') + (a.neck && !cone ? NECK[a.neck] ?? '' : ''), DECO_T);
  const headSvg = G(head(sp, a, a.eyes ?? pose.eyes, a.mouth ?? pose.mouth), `rotate(${tilt} ${NECK_PT[0]} ${NECK_PT[1]})`);
  out += G(cone ? upper : upper + headSvg, upperT);

  if (legs.front) out += legsSvg;
  if (pose.far.elbow) out += forearm(up(SHOULDER_FAR), pose.far.elbow, pose.far.to, farSleeve);
  out += nearArm;
  if (cone) out += G(NECK.cone + headSvg, upperT);
  out += partsAt('front');
  if (pose.farFront) out += farPaw;
  out += nearPaw;
  out += a.extra ?? '';
  return out;
}

/**
 * The part of the far arm in front of the body. Its colour starts a little before the elbow, so it
 * joins the upper arm without a line between them.
 */
function forearm(shoulder: Pt, elbow: Pt, to: Pt, color: string) {
  const [dx, dy] = [shoulder[0] - elbow[0], shoulder[1] - elbow[1]], k = 3.5 / Math.hypot(dx, dy);
  const start: Pt = [elbow[0] + dx * k, elbow[1] + dy * k];
  return L(`M${pt(elbow)} L${pt(to)}`, undefined, 16.5) + L(`M${pt(start)} L${pt(elbow)} L${pt(to)}`, color, 11.5);
}

/** Legs stretched toward the viewer, soles up. The near leg grows out of the trousers' seat. */
function sitting({ far, near }: Legs, color: string, shoe: string, skirt: boolean) {
  const [fx, fy] = far.to, [x, y] = near.to;
  const sole = (cx: number, cy: number, c: string) => E(cx, cy, 7, 8, c) + E(cx, cy + 1, 3, 3.4, shade(c, c === '#ffffff' ? -0.15 : 0.35), { s: false });
  const top = `M${x} ${y - 7.4} C${x + 7} ${y - 10} ${x + 15} ${y - 9.6} ${x + 25} ${y - 8.9}`;
  const bottom = `${x + 25} ${y + 3.5} C${x + 17} ${y + 3.7} ${x + 8} ${y + 6.6} ${x} ${y + 7.4}`;
  const thigh = skirt
    ? tube(`M${x + 14} ${y - 3} L${x} ${y}`, color, 13)
    : P(`${top} L${bottom} Z`, color, { s: false }) + L(top) + L(`M${bottom}`);
  return tube(`M47 ${fy} L${fx} ${fy}`, shade(color, -0.08), 13) + sole(fx, fy, shade(shoe, -0.08)) + thigh + sole(x, y, shoe);
}

function placePart(p: Part, hand: { far: Pt; near: Pt }) {
  if (p.grip === 'abs') return p.t ? G(p.svg, p.t) : p.svg;
  const [x, y] =
    p.grip === 'both' ? [(hand.far[0] + hand.near[0]) / 2, (hand.far[1] + hand.near[1]) / 2] : hand[p.grip];
  return G(p.svg, `translate(${x.toFixed(1)} ${y.toFixed(1)})${p.t ? ' ' + p.t : ''}`);
}

/** Characters are placed at this scale unless a sticker says otherwise. */
export const CHAR_SCALE = 1.3;

export function char(id: string, name: string, spec: AnimalSpec, scale = CHAR_SCALE): StickerDef {
  return { id, name, svg: animal(spec), box: [0, -12, 120, 152], scale, spec };
}

/** Standalone object sticker (furniture, vehicles, scenery). */
export function obj(id: string, name: string, svg: string, box: [number, number, number, number], scale = 0.8): StickerDef {
  return { id, name, svg, box, scale };
}

/** Objects that are somebody rather than something. */
const CREATURES = new Set(['bake-bonus-ginger', 'camp-bonus-owl', 'gar-bee', 'gar-bonus-butterfly', 'hh-bat', 'hh-ghost', 'hh-bonus-ghostcat',
  'mus-bonus-dino', 'pir-parrot', 'sea-jelly', 'sea-octopus', 'sea-bonus-turtle']);
/** Does the sticker belong with the characters in the drawer, or with the things? */
export const isCharacter = (d: StickerDef) => !!d.spec || CREATURES.has(d.id);

export { shade };
