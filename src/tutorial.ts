// The first-time tutorial, in My room: whether it is going on, and what the player should do next. guide.ts shows it.
// What to do next follows from what is in the room, so it also works after a reload, or when the player does something else first.

import { FLOOR_CENTER, viewOf, type Picture } from './art/iso';
import { SCENES } from './art/scenes';
import type { StickerDef } from './art/types';
import { loadAvatar } from './avatar';
import { geo, type EggDef } from './eggs/engine';
import { WISHES_NEEDED, foundEggs, isSeen } from './progress';
import { REVIEW } from './review';
import { savedStickers, type Placed } from './state';
import { AVATAR_ID } from './world';

const KEY = 'stickers:v3:tutorial';
/** Placing this one opens My sticker. */
export const MIRROR = 'room-mirror';
/** Where the tutorial takes place. */
export const ROOM = SCENES[0];

/** A new game starts with the tutorial. Whoever played before there was one doesn't get it. */
export function startTutorial() {
  if (REVIEW) return;
  try {
    const isNew = !loadAvatar() && !SCENES.some((s) => isSeen(s) || foundEggs(s).size);
    if (isNew && !localStorage.getItem(KEY)) localStorage.setItem(KEY, 'on');
  } catch {
    /* storage unavailable: no tutorial, because it couldn't remember how far it is */
  }
}

type Step = 'on' | 'map' | 'done';
const isAt = (step: Step) => {
  try {
    return !REVIEW && localStorage.getItem(KEY) === step;
  } catch {
    return false;
  }
};
const goTo = (step: Step) => {
  try {
    localStorage.setItem(KEY, step);
  } catch {
    /* storage unavailable */
  }
};

/** In My room and the sticker maker. The other features can't be opened yet. */
export const isGuided = () => isAt('on');
/** The player reached the map. Everything can be opened now, and the hand still shows how to choose the first place. */
export const reachMap = () => goTo('map');
export const isFirstChoice = () => isAt('map');
/** The player chose a place, or skipped the rest. */
export const endTutorial = () => goTo('done');

/** My sticker can be opened from the room. */
export const mayMakeSticker = () => !!loadAvatar() || savedStickers('world', ROOM.id).some((p) => p.sid === MIRROR);
/** The next place is open, so My world can be visited. */
export const mayLeave = () => foundEggs(ROOM).size >= WISHES_NEEDED;

/** What to do in the room. */
export type Move =
  /** put a sticker from the drawer here */
  | { do: 'place'; sid: string; x: number; y: number }
  /** drag a placed sticker here */
  | { do: 'move'; id: string; x: number; y: number }
  /** bring a placed sticker to the front */
  | { do: 'front'; id: string }
  /** open My sticker, or My world */
  | { do: 'sticker' | 'world' };

const [CX, CY] = FLOOR_CENTER;
const MIRROR_SPOT = { x: CX - 230, y: CY - 130 };
/** The wishes that the player learns to make come true, in this order: each with the thing it needs besides the player's sticker, and a good spot for it. */
const LESSONS = [
  { egg: 'bed', thing: 'room-bed', spot: { x: CX + 130, y: CY - 130 } },
  { egg: 'hug', thing: 'room-teddy', spot: { x: CX - 120, y: CY + 40 } },
  { egg: 'read', thing: 'room-telescope', spot: { x: CX - 170, y: CY - 740 } },
];
/** Stickers that should be close together are best put this much closer, so it doesn't have to be exact. */
const SNUG = 0.75;

/** From the thing to where the player's sticker makes the wish come true. */
function toMe(egg: EggDef, thing: string, placed: Placed[], defs: Map<string, StickerDef>) {
  const geoOf = (sid: string) => {
    const def = defs.get(sid)!;
    return geo(placed.find((p) => p.sid === sid) ?? { id: '', sid, x: 0, y: 0, r: 0, s: def.scale, f: false }, def, 0);
  };
  const spots = egg.demo((sid) => [geoOf(sid).hw, geoOf(sid).hh], 0, 0);
  const me = spots.find((d) => d.sid === AVATAR_ID)!, it = spots.find((d) => d.sid === thing)!;
  const x = (me.x - it.x) * (egg.kind === 'near' ? SNUG : 1);
  // the sticker looks to the other side when it is turned around
  const turned = egg.kind === 'facing' && geoOf(AVATAR_ID).dir > 0;
  return { x: turned ? -x : x, y: me.y - it.y, turned };
}

/** The next thing to do, for a room with these stickers and wishes. */
export function nextMove(placed: Placed[], defs: Map<string, StickerDef>, found: Set<string>, picture: Picture): Move {
  const at = (sid: string) => placed.find((p) => p.sid === sid);
  if (!defs.has(AVATAR_ID)) return at(MIRROR) ? { do: 'sticker' } : { do: 'place', sid: MIRROR, ...MIRROR_SPOT };
  const lesson = found.size < WISHES_NEEDED && LESSONS.find((l) => !found.has(l.egg));
  if (!lesson) return { do: 'world' };

  const egg = ROOM.eggs!.find((e) => e.id === lesson.egg)!;
  const thing = at(lesson.thing), me = at(AVATAR_ID), d = toMe(egg, lesson.thing, placed, defs);
  const spot = d.turned ? { x: 2 * CX - lesson.spot.x, y: lesson.spot.y } : lesson.spot;
  const v = viewOf(picture), edge = 120;
  const fits = (p: { x: number; y: number }) => p.x > v.x + edge && p.x < v.x + v.w - edge && p.y > v.y + edge && p.y < v.y + v.h - edge;
  if (!thing) {
    const beside = me && egg.kind === 'near' ? { x: me.x - d.x, y: me.y - d.y } : spot;
    return { do: 'place', sid: lesson.thing, ...(fits(beside) ? beside : spot) };
  }
  const goal = { x: thing.x + d.x, y: thing.y + d.y };
  // no room for the player next to it
  if (!fits(goal) && Math.hypot(thing.x - spot.x, thing.y - spot.y) > 30) return { do: 'move', id: thing.id, ...spot };
  if (!me) return { do: 'place', sid: AVATAR_ID, ...goal };
  // not behind the blanket
  if (egg.kind === 'inside' && placed.indexOf(me) < placed.indexOf(thing)) return { do: 'front', id: me.id };
  return { do: 'move', id: me.id, ...goal };
}
