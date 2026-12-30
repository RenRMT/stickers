// Progress in "My world": which wishes (easter eggs) came true, and which places are open.
// Places open in the order of SCENES, and the secret wish of a place makes it bigger. Everything else that unlocks is derived from this, see unlocks.ts.

import { SCENES } from './art/scenes';
import type { Picture } from './art/iso';
import type { SceneDef, StickerDef } from './art/types';

/** Wishes that must come true in a place before the next one opens. */
export const WISHES_NEEDED = 3;

const KEY = 'stickers:v2:progress';

/**
 * ?demo, ?egg=<id>, ?all and ?small open every place for reviewing, and save no progress. ?demo and ?all also show
 * the extended scenes; ?egg and ?small start without any wishes, so they show the small ones.
 */
const params = new URLSearchParams(location.search);
export const REVIEW = ['demo', 'egg', 'all', 'small'].some((p) => params.has(p));
const START_SMALL = ['egg', 'small'].some((p) => params.has(p));

interface Progress {
  /** egg ids by scene id */
  wishes: Record<string, string[]>;
  /** places the player has visited */
  seen: string[];
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

function load(): Progress {
  if (START_SMALL) return { wishes: {}, seen: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return {
      wishes: Object.fromEntries(SCENES.map((s) => [s.id, strings(raw?.wishes?.[s.id])])),
      seen: strings(raw?.seen),
    };
  } catch {
    return { wishes: {}, seen: [] };
  }
}

const progress = load();

function save() {
  if (REVIEW) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable: keep progress in memory */
  }
}

/** Ids of the wishes that came true in a place. */
export const foundEggs = (scene: SceneDef): Set<string> =>
  new Set((progress.wishes[scene.id] ?? []).filter((id) => scene.eggs?.some((e) => e.id === id)));

export function recordEggs(scene: SceneDef, ids: string[]) {
  progress.wishes[scene.id] = [...new Set([...(progress.wishes[scene.id] ?? []), ...ids])];
  save();
}

/** Every wish came true, so the bonus sticker is available. */
export const isComplete = (scene: SceneDef) => !!scene.eggs?.length && foundEggs(scene).size === scene.eggs.length;

/** The last wish: a secret until the others came true, and the one that opens the extended scene. */
export const secretWish = (scene: SceneDef) => scene.eggs?.at(-1);
export const isExtended = (scene: SceneDef) =>
  !!scene.extended && ((REVIEW && !START_SMALL) || foundEggs(scene).has(secretWish(scene)?.id ?? ''));

/** A place as it looks right now: small or extended. */
export interface Look { picture: Picture; background: string; stickers: StickerDef[] }
export function lookOf(scene: SceneDef): Look {
  const more = isExtended(scene) ? scene.extended : undefined;
  return {
    picture: (more ?? scene).picture,
    background: scene.background(!!more),
    stickers: [...scene.stickers, ...(more?.stickers ?? [])],
  };
}

export const isOpen = (scene: SceneDef) =>
  REVIEW || SCENES.slice(0, SCENES.indexOf(scene)).every((s) => foundEggs(s).size >= WISHES_NEEDED);
export const openScenes = () => SCENES.filter(isOpen);
/** The place that opens after this one. */
export const nextScene = (scene: SceneDef): SceneDef | undefined => SCENES[SCENES.indexOf(scene) + 1];

export const isSeen = (scene: SceneDef) => progress.seen.includes(scene.id);
export function markSeen(scene: SceneDef) {
  if (isSeen(scene)) return;
  progress.seen.push(scene.id);
  save();
}

/** Remove saves from before the world map. Other sites can share this storage, so only touch our own keys. */
export function dropOldSaves() {
  try {
    for (const k of Object.keys(localStorage)) if (/^stickers:(v1:|eggs:v1:|avatar:v1$)/.test(k)) localStorage.removeItem(k);
  } catch {
    /* storage unavailable */
  }
}
