// Composes a chibi animal sticker in 3/4 view (facing the viewer's left) from
// species + outfit + hat + activity pose + held item.

import type { StickerDef } from '../types';
import { C, E, G, L, P, R, tube, OUT, shade } from '../svg';
import { HELD, type Part } from './items';
import { BODIES, BODY_PATH, FACE, HATS, HELMET, NECK } from './outfits';
import { LEGS, POSES, type Limb, type Pose, type Pt } from './poses';
import { CRANIUM, SPECIES, union } from './species';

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

const limbPath = (from: Pt, l: Limb) =>
  l.via ? `M${from[0].toFixed(1)} ${from[1].toFixed(1)} Q${l.via[0]} ${l.via[1]} ${l.to[0]} ${l.to[1]}` : `M${from[0].toFixed(1)} ${from[1].toFixed(1)} L${l.to[0]} ${l.to[1]}`;

function eyes(kind: AnimalSpec['eyes'], pos: [number, number, number, number], r: number) {
  const [fx, fy, nx, ny] = pos;
  const dot = (x: number, y: number, k: number) =>
    E(x, y, r * k, r, OUT, { s: false }) + C(x + r * 0.3 * k, y - r * 0.4, r * 0.32, '#ffffff', { s: false });
  const arc = (x: number, y: number, up: boolean, k: number) =>
    L(`M${x - 4 * k} ${y + (up ? 1.5 : -1)} Q${x} ${y + (up ? -4 : 3.5)} ${x + 4 * k} ${y + (up ? 1.5 : -1)}`, OUT, 2.4);
  switch (kind) {
    case 'happy': return arc(fx, fy, true, 0.75) + arc(nx, ny, true, 1);
    case 'closed': return arc(fx, fy, false, 0.75) + arc(nx, ny, false, 1);
    case 'wink': return dot(fx, fy, 0.75) + arc(nx, ny, true, 1);
    case 'big': return dot(fx, fy, 0.75 * 1.35) + dot(nx, ny, 1.35);
    default: return dot(fx, fy, 0.75) + dot(nx, ny, 1);
  }
}

function mouthShape(kind: AnimalSpec['mouth'], [mx, my]: Pt) {
  switch (kind) {
    case 'open': return P(`M${mx - 5} ${my - 2} Q${mx} ${my - 0.5} ${mx + 4} ${my - 2.5} Q${mx + 3} ${my + 5} ${mx - 1} ${my + 5} Q${mx - 5} ${my + 4} ${mx - 5} ${my - 2} Z`, '#e8636f', { sw: 1.8 });
    case 'o': return E(mx, my + 1, 2.4, 3, '#e8636f', { sw: 1.6 });
    default: return '';
  }
}

function head(sp: (typeof SPECIES)[string], a: AnimalSpec, eyesKind: AnimalSpec['eyes'], mouth: AnimalSpec['mouth']) {
  let out = sp.back ?? '';
  out += union([sp.cranium ?? CRANIUM, ...(sp.skull ?? [])], sp.fur);
  out += sp.marks ?? '';
  if (!sp.noFace) {
    const blush = sp.blush ?? '#ff9d9d';
    out += E(68, 61, 6, 3.4, blush, { s: false, op: 0.6 });
    out += eyes(eyesKind, sp.eyes ?? [41, 49, 58, 50], sp.eyeR ?? 3.5);
  }
  const mAt = sp.mouthAt ?? [31, 65];
  if (sp.snout) {
    out += sp.snout;
    out += mouthShape(mouth, mAt);
  } else {
    // default round snout: nose at the tip, little mouth beneath
    out += E(27, 57.5, 4.2, 3.2, OUT, { s: false }) + C(26, 56.5, 1, '#ffffff', { s: false, op: 0.7 });
    out += mouth === 'open' || mouth === 'o' ? mouthShape(mouth, mAt) : L('M27.5 61 V63 M27.5 63 Q30 66.5 34 63.5', OUT, 1.8);
  }
  out += sp.top ?? '';
  if (a.face) out += FACE[a.face] ?? '';
  if (a.hat) out += G(HATS[a.hat] ?? '', 'translate(2 0)');
  if (a.helmet) out += HELMET;
  return out;
}

export function animal(a: AnimalSpec): string {
  const sp = SPECIES[a.sp];
  if (!sp) throw new Error(`unknown species ${a.sp}`);
  const item = a.held ? HELD[a.held] : undefined;
  if (a.held && !item) throw new Error(`unknown held item ${a.held}`);
  const pose = POSES[a.pose ?? item?.pose ?? 'stand'];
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

  const farArm = tube(limbPath(up(SHOULDER_FAR), pose.far), shade(sleeve, -0.08), 9.5);
  const farPaw = C(pose.far.to[0], pose.far.to[1], 5.6, shade(limb, -0.06));
  const nearArm = tube(limbPath(up(SHOULDER_NEAR), pose.near), sleeve, 9.5);
  const nearPaw = C(pose.near.to[0], pose.near.to[1], 5.6, limb);

  const hipFar: Pt = [54, 112 + dy], hipNear: Pt = [66, 112 + dy];
  const leg = (hip: Pt, l: Limb, color: string, shoe: string) => {
    const [fx, fy] = l.to;
    const foot = legs.front ? E(fx, fy, 5.5, 7, shoe) : E(fx - 3, fy + 1.5, 8.5, 4.5, shoe);
    return tube(limbPath(hip, l), color, 11) + foot;
  };
  const legsSvg =
    leg(hipFar, legs.far, shade(legC, -0.08), shade(feet, -0.08)) + leg(hipNear, legs.near, legC, feet);

  let out = partsAt('back');
  // tail and far arm sit behind everything else
  let upperBack = sp.tail ?? '';
  if (body.back) upperBack += G(body.back, 'translate(5 0)');
  out += G(upperBack, upperT);
  if (!pose.farFront) out += farArm + farPaw;
  if (!legs.front) out += legsSvg;

  // torso + head move together with lean / crouch
  const torso = body.top || fur;
  let upper = P(body.shape ?? BODY_PATH, torso);
  if (!body.shape) {
    upper += `<g clip-path="url(#bodyclip)">${R(69, 70, 20, 64, 0, shade(torso, -0.13), { s: false })}</g>` + P(BODY_PATH, 'none');
  }
  let front = '';
  if (!body.top && sp.belly) front += E(60, 106, 12, 14, sp.belly, { s: false });
  front += body.deco ?? '';
  upper += G(front, DECO_T);
  upper += G((body.neck ?? '') + (a.neck ? NECK[a.neck] ?? '' : ''), DECO_T);
  upper += G(head(sp, a, a.eyes ?? pose.eyes, a.mouth ?? pose.mouth), `rotate(${tilt} ${NECK_PT[0]} ${NECK_PT[1]})`);
  out += G(upper, upperT);

  if (legs.front) out += legsSvg;
  if (pose.farFront) out += farArm;
  out += nearArm;
  out += partsAt('front');
  if (pose.farFront) out += farPaw;
  out += nearPaw;
  out += a.extra ?? '';
  return out;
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
  return { id, name, svg: animal(spec), box: [0, -12, 120, 152], scale };
}

/** Standalone object sticker (furniture, vehicles, scenery). */
export function obj(id: string, name: string, svg: string, box: [number, number, number, number], scale = 0.8): StickerDef {
  return { id, name, svg, box, scale };
}

export { shade };
