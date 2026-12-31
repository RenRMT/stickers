// Progress in "My world": which wishes (easter eggs) came true, and which places are open.
// Places open in the order of SCENES, event scenes by date (see events.ts), and the first wish that comes true in a place makes it bigger.
// Everything else that unlocks is derived from this, see unlocks.ts.

import { ALL_SCENES, EVENT_SCENES, SCENES } from './art/scenes';
import { currentEvent, editionOf } from './events';
import { REVIEW, START_SMALL } from './review';
import type { Picture } from './art/iso';
import type { SceneDef, StickerDef } from './art/types';
import type { EggDef } from './eggs/engine';
import { AVATAR_ID } from './world';

/** Wishes that must come true in a place before the next one opens. */
export const WISHES_NEEDED = 3;
/** Wishes that must come true in a place before it shows its extended version. */
export const WISHES_TO_EXTEND = 1;

const KEY = 'stickers:v2:progress';

export { REVIEW };

interface Progress {
  /** egg ids by scene id */
  wishes: Record<string, string[]>;
  /** places the player has visited */
  seen: string[];
  /** places whose cloud on the map has cleared; for an event, its edition */
  revealed: string[];
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

function load(): Progress {
  if (START_SMALL) return { wishes: {}, seen: [], revealed: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return {
      wishes: Object.fromEntries(ALL_SCENES.map((s) => [s.id, strings(raw?.wishes?.[s.id])])),
      seen: strings(raw?.seen),
      // saves from before the clouds: a place that was visited doesn't clear again
      revealed: strings(raw?.revealed ?? raw?.seen),
    };
  } catch {
    return { wishes: {}, seen: [], revealed: [] };
  }
}

const progress = load();

/** Add what other tabs saved. Progress only grows, so nothing gets lost. Returns whether there was anything new. */
export function syncProgress(): boolean {
  if (REVIEW) return false;
  const saved = load(), before = JSON.stringify(progress);
  const both = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])];
  for (const id of Object.keys(saved.wishes)) progress.wishes[id] = both(progress.wishes[id], saved.wishes[id]);
  progress.seen = both(progress.seen, saved.seen);
  progress.revealed = both(progress.revealed, saved.revealed);
  return JSON.stringify(progress) !== before;
}

function save() {
  if (REVIEW) return;
  syncProgress();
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

export const isExtended = (scene: SceneDef) =>
  !!scene.extended && ((REVIEW && !START_SMALL) || foundEggs(scene).size >= WISHES_TO_EXTEND);

/** The stickers that a place has right now. */
const sheetOf = (scene: SceneDef) => [...scene.stickers, ...(isExtended(scene) ? scene.extended!.stickers : [])];

/** A place as it looks right now: small or extended. */
export interface Look { picture: Picture; background: string; stickers: StickerDef[] }
export function lookOf(scene: SceneDef): Look {
  const more = isExtended(scene) ? scene.extended : undefined;
  return {
    picture: (more ?? scene).picture,
    background: scene.background(!!more),
    stickers: sheetOf(scene),
  };
}

/** Can this wish come true with the stickers that the place has right now? */
export function isAvailable(scene: SceneDef, egg: EggDef) {
  const sheet = new Set([AVATAR_ID, ...sheetOf(scene).map((d) => d.id)]);
  return egg.ways.some((way) => way.every((sid) => sheet.has(sid)));
}

/** Can be visited in My world right now. */
export const isOpen = (scene: SceneDef) =>
  REVIEW || (scene.event ? scene === currentEvent() : isReached(scene));
/** It was open before. It stays open when an update adds a place that comes earlier. */
export const wasOpened = (scene: SceneDef) => progress.seen.includes(scene.id) || progress.revealed.includes(scene.id);
const isReached = (scene: SceneDef) =>
  wasOpened(scene) || SCENES.slice(0, SCENES.indexOf(scene)).every((s) => foundEggs(s).size >= WISHES_NEEDED);
/** The open places, without the event. */
export const openScenes = () => SCENES.filter(isOpen);
/** Its stickers, their parts and its picture can be used. Whoever visited an event keeps them when it is over. */
export const isUnlocked = (scene: SceneDef) => (scene.event ? REVIEW || isSeen(scene) : isOpen(scene));
export const unlockedScenes = () => [...openScenes(), ...EVENT_SCENES.filter(isUnlocked)];
/** The place that opens after this one. Events don't open anything. */
export const nextScene = (scene: SceneDef): SceneDef | undefined => (scene.event ? undefined : SCENES[SCENES.indexOf(scene) + 1]);

export const isSeen = (scene: SceneDef) => progress.seen.includes(scene.id);
export function markSeen(scene: SceneDef) {
  if (isSeen(scene)) return;
  progress.seen.push(scene.id);
  save();
}

/**
 * Open places whose cloud still has to clear on the map. Each is returned only once, an event once for
 * every edition. The first place never had a cloud.
 */
export function takeUnrevealed(): SceneDef[] {
  if (REVIEW) return [];
  const event = currentEvent(), key = (s: SceneDef) => (s.event ? editionOf(s) : s.id);
  const fresh = [...(event ? [event] : []), ...openScenes().slice(1)].filter((s) => !progress.revealed.includes(key(s)));
  if (fresh.length) {
    progress.revealed.push(...fresh.map(key));
    save();
  }
  return fresh;
}

/** Remove saves from before the world map. Other sites can share this storage, so only touch our own keys. */
export function dropOldSaves() {
  try {
    for (const k of Object.keys(localStorage)) if (/^stickers:(v1:|eggs:v1:|avatar:v1$)/.test(k)) localStorage.removeItem(k);
  } catch {
    /* storage unavailable */
  }
}
