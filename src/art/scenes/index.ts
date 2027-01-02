import { EGGS } from '../../eggs/scenes';
import { REVIEW } from '../../review';
import { BONUS } from '../bonus';
import { artUrl } from '../map';
import type { Period, SceneDef } from '../types';
import { airport } from './airport';
import { bakery } from './bakery';
import { balloon } from './balloon';
import { beach } from './beach';
import { camp } from './camp';
import { concert } from './concert';
import { garden } from './garden';
import { grocery } from './grocery';
import { haunted } from './haunted';
import { library } from './library';
import { museum } from './museum';
import { myroom } from './myroom';
import { newyear } from './newyear';
import { park } from './park';
import { pirate } from './pirate';
import { school } from './school';
import { theater } from './theater';
import { thrift } from './thrift';
import { train } from './train';
import { underwater } from './underwater';
import { vet } from './vet';

/** My room is always the first. In which order the others open is up to the player, see progress.ts. */
const scenes = {
  myroom, garden, bakery, train, vet, museum, camp, concert, pirate, underwater, thrift,
  library, park, theater, beach, grocery, school,
  // where it opens isn't decided yet: it has no place on the map (ISLANDS), so players don't see it
  airport,
};

/** Scenes that take turns on the event island, and when. If periods overlap, the first one is there. */
const events = { newyear, haunted };
const PERIODS: Record<keyof typeof events, Period> = {
  newyear: { from: '12-28', until: '01-05', theme: 'snow' },
  haunted: { from: '10-27', until: '11-02', theme: 'autumn' },
};

const complete = (key: string, s: SceneDef): SceneDef => ({ ...s, eggs: EGGS[key], bonus: BONUS[key as keyof typeof BONUS] });

/** A place without a sticker for the map can only be seen when reviewing. */
export const SCENES: SceneDef[] = Object.entries(scenes).filter(([key]) => REVIEW || artUrl(`place-${key}`)).map(([key, s]) => complete(key, s));
/** Not part of the order above. Keep past events in the list: players still use their stickers. */
export const EVENT_SCENES: SceneDef[] = Object.entries(events).map(([key, s]) => ({ ...complete(key, s), event: PERIODS[key as keyof typeof PERIODS] }));
export const ALL_SCENES = [...SCENES, ...EVENT_SCENES];
/** Travels along on the map and is always open. It isn't a place: it has no wishes, and isn't in My creations. */
export const BALLOON = balloon;
