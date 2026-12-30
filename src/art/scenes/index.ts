import { EGGS } from '../../eggs/scenes';
import { BONUS } from '../bonus';
import type { SceneDef } from '../types';
import { bakery } from './bakery';
import { camp } from './camp';
import { concert } from './concert';
import { garden } from './garden';
import { haunted } from './haunted';
import { museum } from './museum';
import { myroom } from './myroom';
import { pirate } from './pirate';
import { train } from './train';
import { underwater } from './underwater';
import { vet } from './vet';

/** In the order in which they open in My world. */
const scenes = { myroom, garden, bakery, train, vet, museum, camp, concert, pirate, underwater, haunted };

export const SCENES: SceneDef[] = Object.entries(scenes).map(([key, s]) => ({
  ...s,
  eggs: EGGS[key],
  bonus: BONUS[key as keyof typeof BONUS],
}));
