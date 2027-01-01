import { BIG_UP, SMALL } from '../iso';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

/** The basket of the hot air balloon that marks where the player is on the map. No stickers of its own yet, only the player's. */
export const balloon: SceneDef = {
  id: 'balloon',
  name: 'My balloon',
  mat: '#e58e89',
  picture: SMALL,
  background: backdrop('balloon', BIG_UP),
  stickers: [],
};
