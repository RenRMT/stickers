import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/haunted';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const haunted: SceneDef = {
  id: 'haunted',
  name: 'My haunted house',
  mat: '#bf895c',
  picture: SMALL,
  background: backdrop('haunted', BIG_UP),
  stickers: [
    char('hh-bear-vampire', 'Vampire bear', { sp: 'brownbear', body: 'cape', pose: 'raise', legs: 'walk', mouth: 'open' }),
    char('hh-bunny-pumpkin', 'Pumpkin bunny', { sp: 'bunny', body: 'pumpkin', held: 'candy', eyes: 'happy' }),
    char('hh-fox-wizard', 'Fox wizard', { sp: 'fox', body: ['robe', '#435b91'], hat: 'witch', held: 'wand' }),
    char('hh-raccoon-torch', 'Raccoon explorer', { sp: 'raccoon', body: ['hoodie', '#6bc5a5'], held: 'flashlight', mouth: 'o' }),
    char('hh-frog-potion', 'Frog with potion', { sp: 'frog', body: ['robe', '#62a550'], hat: 'witch', held: 'potion', eyes: 'happy' }),
    char('hh-sheep-candy', 'Sheep trick-or-treater', { sp: 'sheep', body: 'pumpkin', hat: 'ears', held: 'candy' }),
    char('hh-redpanda-space', 'Red panda astronaut', { sp: 'redpanda', body: 'space', held: 'candy', eyes: 'happy' }),
    obj('hh-ghost', 'Friendly ghost', prop.friendlyGhost(), [2, 6, 116, 120], 0.6),
    obj('hh-cauldron', 'Cauldron', prop.cauldron(), [-60, -132, 120, 142], 0.6),
    obj('hh-crystal-ball', 'Crystal ball table', prop.crystalBallTable(), [-2, -2, 178, 208], 0.83),
    obj('hh-armchair', 'Velvet armchair', prop.velvetArmchair(), [-2, -2, 337, 317], 0.75),
    obj('hh-pumpkin', "Jack-o'-lantern", prop.jackOLantern(), [1, 10, 118, 101], 0.45),
    obj('hh-pumpkins', 'Pumpkin pile', prop.pumpkinPile(), [-2, -2, 245, 188], 0.79),
  ],
  extended: {
    place: 'the attic',
    picture: BIG_UP,
    stickers: [
      char('hh-cat-witch', 'Witch cat', { sp: 'blackcat', body: 'robe', hat: 'witch', held: 'broom' }),
      char('hh-panda-mummy', 'Mummy panda', { sp: 'panda', body: 'mummy', face: 'bandage', pose: 'raise', legs: 'walk', mouth: 'o' }),
      char('hh-mouse-lantern', 'Mouse with lantern', { sp: 'mouse', body: 'cape', held: 'lantern' }),
      char('hh-dog-skull', 'Skeleton costume dog', { sp: 'dog', body: 'mummy', held: 'skull', mouth: 'open' }),
      obj('hh-candles', 'Candelabra', prop.candelabra(), [2, 4, 116, 161], 0.5),
      obj('hh-clock', 'Grandfather clock', prop.grandfatherClock(), [-2, -2, 231, 362], 0.86),
      obj('hh-trunk', 'Old trunk', prop.oldTrunk(), [-2, -2, 362, 316], 0.8),
      obj('hh-book', 'Spell book', prop.spellBook(), [-2, -2, 186, 249], 0.85),
      obj('hh-bat', 'Bat', prop.bat(), [-2, 8, 124, 60], 0.45),
      obj('hh-web', 'Spider web', prop.spiderWeb(), [-6, -6, 108, 119], 0.6),
    ],
  },
};
