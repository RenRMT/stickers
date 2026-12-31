import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/pirate';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const pirate: SceneDef = {
  id: 'pirate',
  name: 'My pirate ship',
  mat: '#6f97cb',
  picture: SMALL,
  background: backdrop('pirate', BIG_DOWN),
  stickers: [
    char('pir-bear-captain', 'Bear captain', { sp: 'bear', body: ['coat', '#435b91'], hat: 'tricorn', held: 'telescope' }),
    char('pir-tiger-sword', 'Tiger swashbuckler', { sp: 'tiger', body: ['stripes', '#cb5a61'], hat: 'bandana', held: 'sword', mouth: 'open' }),
    char('pir-penguin-wave', 'Penguin first mate', { sp: 'penguin', body: ['uniform', '#303b54'], hat: 'captain', pose: 'point' }),
    char('pir-mouse-flag', 'Mouse lookout', { sp: 'mouse', body: ['stripes', '#cb5a61'], held: 'flag' }),
    char('pir-bunny-rod', 'Bunny fishing', { sp: 'bunny', body: ['stripes', '#6bc5a5'], hat: 'straw', held: 'rod' }),
    char('pir-dog-bino', 'Dog on watch', { sp: 'dog', body: ['stripes', '#5980b3'], hat: 'bandana', held: 'binoculars' }),
    char('pir-monkey-dance', 'Dancing monkey', { sp: 'monkey', body: ['stripes', '#cb5a61'], hat: 'bandana', pose: 'dance' }),
    obj('pir-wheel', "Ship's wheel", prop.shipsWheel(), [-4, -4, 147, 147], 0.6),
    obj('pir-mast', 'Mast and sails', prop.mastAndSails(), [-217, -779, 434, 785], 1.0),
    obj('pir-cannon', 'Cannon', prop.cannon(), [-85, -97, 194, 147], 0.9),
    obj('pir-barrel', 'Barrel', prop.barrel(), [-42, -79, 84, 97], 0.9),
    obj('pir-parrot', 'Parrot', prop.parrot(), [8, 4, 104, 148], 0.55),
    obj('pir-anchor', 'Anchor', prop.anchor(), [2, 1, 116, 135], 0.55),
    obj('pir-rope', 'Coil of rope', prop.coilOfRope(), [-36, -32, 88, 48], 0.9),
    obj('pir-boat', 'Rowing boat', prop.rowingBoat(), [-2, -2, 428, 304], 0.6),
  ],
  extended: {
    place: 'the hold',
    picture: BIG_DOWN,
    stickers: [
      char('pir-raccoon-map', 'Raccoon navigator', { sp: 'raccoon', body: ['stripes', '#5980b3'], face: 'eyepatch', held: 'map' }),
      char('pir-cat-coins', 'Cat with treasure', { sp: 'cat', body: ['vest', '#cb5a61'], hat: 'bandana', held: 'coins', eyes: 'happy' }),
      char('pir-fox-compass', 'Fox with compass', { sp: 'fox', body: ['vest', '#5c3e2e'], hat: 'tricorn', held: 'compass' }),
      char('pir-otter-fish', 'Otter cook', { sp: 'otter', body: ['apron', '#fff8ee'], hat: 'bandana', held: 'fish', eyes: 'happy' }),
      obj('pir-chest', 'Treasure chest', prop.treasureChest(), [-106, -122, 211, 185], 0.9),
      obj('pir-pile', 'Treasure pile', prop.treasurePile(), [-2, -2, 316, 202], 0.78),
      obj('pir-table', 'Map table', prop.mapTable(), [-93, -135, 186, 163], 0.78),
      obj('pir-chair', "Captain's chair", prop.captainsChair(), [-2, -2, 286, 286], 0.62),
      obj('pir-hammock', 'Hammock', prop.hammock(), [-2, -2, 469, 373], 0.6),
      obj('pir-crates', 'Cargo crates', prop.cargoCrates(), [-2, -2, 352, 296], 0.62),
      obj('pir-lantern', 'Lantern', prop.lantern(), [-26, -65, 53, 82], 1.4),
    ],
  },
};
