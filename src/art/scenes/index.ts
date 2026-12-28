import type { SceneDef } from '../types';
import { bakery } from './bakery';
import { camp } from './camp';
import { concert } from './concert';
import { garden } from './garden';
import { haunted } from './haunted';
import { museum } from './museum';
import { pirate } from './pirate';
import { train } from './train';
import { underwater } from './underwater';
import { vet } from './vet';

export const SCENES: SceneDef[] = [underwater, bakery, pirate, camp, museum, train, vet, concert, garden, haunted];
