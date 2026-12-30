import { EGGS } from '../../eggs/scenes';
import { REVIEW } from '../../review';
import { BONUS } from '../bonus';
import { SPOTS } from '../map';
import type { Period, SceneDef } from '../types';
import { bakery } from './bakery';
import { camp } from './camp';
import { concert } from './concert';
import { garden } from './garden';
import { haunted } from './haunted';
import { museum } from './museum';
import { myroom } from './myroom';
import { newyear } from './newyear';
import { pirate } from './pirate';
import { train } from './train';
import { underwater } from './underwater';
import { vet } from './vet';

/** In the order in which they open in My world. */
const scenes = { myroom, garden, bakery, train, vet, museum, camp, concert, pirate, underwater, haunted };

/** Scenes that take turns on the event island, and when. If periods overlap, the first one is there. */
const events = { newyear };
const PERIODS: Record<keyof typeof events, Period> = {
  newyear: { from: '12-28', until: '01-05' },
};

const complete = (key: string, s: SceneDef): SceneDef => ({ ...s, eggs: EGGS[key], bonus: BONUS[key as keyof typeof BONUS] });

/** A place that isn't on the map yet can only be seen when reviewing. */
export const SCENES: SceneDef[] = Object.entries(scenes).filter(([key]) => REVIEW || SPOTS[key]).map(([key, s]) => complete(key, s));
/** Not part of the order above. Keep past events in the list: players still use their stickers. */
export const EVENT_SCENES: SceneDef[] = Object.entries(events).map(([key, s]) => ({ ...complete(key, s), event: PERIODS[key as keyof typeof PERIODS] }));
export const ALL_SCENES = [...SCENES, ...EVENT_SCENES];
