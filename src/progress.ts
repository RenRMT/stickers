// Progress in "My world": which wishes (easter eggs) came true, and which places are open.
// The player chooses which place opens next, event scenes open by date (see events.ts), and the first wish that comes true in a place makes it bigger.
// Everything else that unlocks is derived from this, see unlocks.ts.

import { dice } from './art/ground';
import { ALL_SCENES, EVENT_SCENES, SCENES } from './art/scenes';
import { currentEvent, editionOf } from './events';
import { REVIEW, START_SMALL } from './review';
import type { Picture } from './art/iso';
import type { SceneDef, StickerDef } from './art/types';
import type { EggDef } from './eggs/engine';
import { AVATAR_ID } from './world';

/** Wishes that must come true in a place before the player can choose the next one. */
export const WISHES_NEEDED = 3;
/** Wishes that must come true in a place before it shows its extended version. */
export const WISHES_TO_EXTEND = 1;

/** How many places the player can choose from. */
export const CHOICES = 3;

const KEY = 'stickers:v3:progress';

export { REVIEW };

interface Progress {
  /** egg ids by scene id */
  wishes: Record<string, string[]>;
  /** places the player has visited */
  seen: string[];
  /** editions of events whose cloud on the map has cleared */
  revealed: string[];
  /** the open places, in the order in which the player chose them */
  route: string[];
  /** decides which places the player can choose from: another number for every game */
  seed?: number;
}

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);

/** My room comes first, and is always open. */
const routeOf = (ids: string[]) => [...new Set([SCENES[0].id, ...ids])].filter((id) => SCENES.some((s) => s.id === id));

function load(): Progress {
  let raw: any = null;
  try {
    if (!START_SMALL) raw = JSON.parse(localStorage.getItem(KEY) ?? 'null');
  } catch {
    /* storage unavailable or damaged: start without progress */
  }
  return {
    wishes: Object.fromEntries(ALL_SCENES.map((s) => [s.id, strings(raw?.wishes?.[s.id])])),
    seen: strings(raw?.seen),
    revealed: strings(raw?.revealed),
    route: routeOf(strings(raw?.route)),
    seed: Number.isInteger(raw?.seed) ? raw.seed : undefined,
  };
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
  // places that were chosen in two tabs at once are both open
  progress.route = both(saved.route, progress.route);
  progress.seed = saved.seed ?? progress.seed;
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
  REVIEW || (scene.event ? scene === currentEvent() : progress.route.includes(scene.id));
/** The open places, without the event, in the order in which they opened. */
export const openScenes = (): SceneDef[] => (REVIEW ? SCENES : progress.route.map((id) => SCENES.find((s) => s.id === id)!));
/** Its stickers, their parts and its picture can be used. Whoever visited an event keeps them when it is over. */
export const isUnlocked = (scene: SceneDef) => (scene.event ? REVIEW || isSeen(scene) : isOpen(scene));
export const unlockedScenes = () => [...openScenes(), ...EVENT_SCENES.filter(isUnlocked)];

/** Places that aren't open yet. */
const closedScenes = () => SCENES.filter((s) => !isOpen(s));
/** Every open place has enough wishes, and there is a place left to open. */
export const canChoose = () => closedScenes().length > 0 && openScenes().every((s) => foundEggs(s).size >= WISHES_NEEDED);
/** The places that the player can choose from now. They stay the same until one is chosen; the others may come back later. */
export function offer(): SceneDef[] {
  if (!canChoose()) return [];
  if (progress.seed === undefined) {
    progress.seed = Math.floor(Math.random() * 1e6);
    save();
  }
  const random = dice(progress.seed! + progress.route.length), left = closedScenes();
  return Array.from({ length: Math.min(CHOICES, left.length) }, () => left.splice(Math.floor(random() * left.length), 1)[0]);
}
/** Open one of the places on offer. Returns whether that worked: another tab may have chosen already. */
export function choosePlace(scene: SceneDef): boolean {
  syncProgress();
  if (!offer().includes(scene)) return false;
  progress.route.push(scene.id);
  save();
  return true;
}
/** The place that the player chose after this one. */
export const nextPlace = (scene: SceneDef): SceneDef | undefined => (scene.event ? undefined : openScenes()[openScenes().indexOf(scene) + 1]);

export const isSeen = (scene: SceneDef) => progress.seen.includes(scene.id);
export function markSeen(scene: SceneDef) {
  if (isSeen(scene)) return;
  progress.seen.push(scene.id);
  save();
}

/** The event, if its cloud still has to clear on the map. It is returned only once for every edition. */
export function takeUnrevealed(): SceneDef | undefined {
  const event = currentEvent();
  if (REVIEW || !event || progress.revealed.includes(editionOf(event))) return;
  progress.revealed.push(editionOf(event));
  save();
  return event;
}

/** Remove saves from before the player chose the places on the map. Other sites can share this storage, so only touch our own keys. */
export function dropOldSaves() {
  try {
    for (const k of Object.keys(localStorage)) if (/^stickers:(v[12]:|eggs:v1:|avatar:v1$)/.test(k)) localStorage.removeItem(k);
  } catch {
    /* storage unavailable */
  }
}
