// "My sticker", the player's avatar: validation and localStorage persistence. There is only one.

import { char, type AnimalSpec } from './art/animals/base';
import { HELD } from './art/animals/items';
import type { StickerDef } from './art/types';
import { EXPRESSIONS, POSE_CHOICES, SITTING } from './studio/options';
import { PARTS, PART_KINDS, type PartKind } from './unlocks';
import { AVATAR_ID } from './world';

export interface Avatar {
  name: string;
  spec: AnimalSpec;
}

const KEY = 'stickers:v2:avatar', DRAFT = 'stickers:v2:avatar-draft';
export const MAX_NAME = 24;

const has = (kind: PartKind, k: unknown): k is string => typeof k === 'string' && Object.hasOwn(PARTS[kind], k);

/** Items drawn around the body only work in their own pose; the others can also be held sitting down. */
export const canSit = (held: string) => HELD[held].parts.every((p) => p.grip !== 'abs');

/** Keep only what the art code can draw. Saved data ends up in markup, so nothing unknown may pass. */
function clean(raw: unknown): AnimalSpec | null {
  const r = (raw ?? {}) as Record<string, unknown>;
  if (!has('sp', r.sp)) return null;
  const spec: AnimalSpec = { sp: r.sp };
  for (const kind of PART_KINDS) {
    if (kind !== 'sp' && kind !== 'body' && has(kind, r[kind])) spec[kind] = r[kind];
  }
  const [body, colour] = Array.isArray(r.body) ? r.body : [r.body];
  if (has('body', body)) spec.body = /^#[0-9a-f]{6}$/i.test(String(colour)) ? [body, String(colour)] : body;
  const look = EXPRESSIONS.find((e) => e.eyes === r.eyes && e.mouth === r.mouth);
  if (look?.eyes) spec.eyes = look.eyes;
  if (look?.mouth) spec.mouth = look.mouth;
  const poseOk = spec.held ? r.pose === SITTING && canSit(spec.held) : POSE_CHOICES.some((p) => p.pose === r.pose);
  if (poseOk) spec.pose = r.pose as string;
  return spec;
}

export function loadAvatar(): Avatar | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    const spec = clean(raw?.spec);
    return spec && { name: String(raw.name ?? '').slice(0, MAX_NAME), spec };
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses to store it. */
export function saveAvatar(a: Avatar) {
  try {
    localStorage.setItem(KEY, JSON.stringify(a));
    return true;
  } catch {
    return false;
  }
}

/** The look of a first sticker that has no name yet. */
export function loadDraft(): AnimalSpec | null {
  try {
    return clean(JSON.parse(localStorage.getItem(DRAFT) ?? 'null'));
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses to store it. */
export function saveDraft(spec: AnimalSpec | null) {
  try {
    if (spec) localStorage.setItem(DRAFT, JSON.stringify(spec));
    else localStorage.removeItem(DRAFT);
    return true;
  } catch {
    return false; // storage full or unavailable: the maker keeps it in memory
  }
}

export function avatarSticker(): StickerDef | null {
  const a = loadAvatar();
  return a && char(AVATAR_ID, a.name, a.spec);
}

/** Stands in for the avatar until there is one. Wears starter parts only. */
export const sampleAvatar = () => char(AVATAR_ID, 'My sticker', { sp: 'cat', body: ['hoodie', '#cab4fd'], hat: 'bow', pose: 'wave' });
