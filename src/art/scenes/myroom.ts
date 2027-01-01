import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/myroom';
import { standingMirror } from '../objects/props/thrift';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const myroom: SceneDef = {
  id: 'myroom',
  name: 'My room',
  mat: '#8f9be0',
  picture: SMALL,
  background: backdrop('myroom', BIG_UP),
  stickers: [
    // from the second-hand shop; the tutorial starts with it
    obj('room-mirror', 'Standing mirror', standingMirror(), [0, 1, 175.5, 269], 0.84),
    obj('room-bed', 'Bed', prop.bed(), [-2, -2, 473, 345], 1.05),
    obj('room-teddy', 'Teddy bear', prop.teddyBear(), [-51, -128, 103, 136], 0.75),
    obj('room-desk', 'Desk', prop.desk(), [-2, -2, 347, 260], 0.95),
    obj('room-chair', 'Stool', prop.stool(), [-42, -84, 84, 103], 0.9),
    obj('room-rug', 'Round rug', prop.roundRug(), [-2, -2, 293, 176], 1.1),
    obj('room-pinboard', 'Pinboard', prop.pinboard(), [-2, -2, 207, 219], 0.67),
    obj('room-guitar', 'Guitar', prop.guitar(), [-2, -2, 103, 240], 0.9),
    obj('room-chess', 'Chess set', prop.chessSet(), [-2, -2, 334, 236], 0.45),
    obj('room-skateboard', 'Skateboard', prop.skateboard(), [-2, -2, 270, 190], 0.62),
    obj('room-ball', 'Ball', prop.ball(), [-39, -73, 78, 78], 0.82),
  ],
  extended: {
    place: 'the star loft',
    picture: BIG_UP,
    stickers: [
      obj('room-telescope', 'Telescope', prop.telescope(), [-2, -2, 198, 249], 0.85),
      obj('room-wardrobe', 'Wardrobe', prop.wardrobe(), [-2, -2, 366, 422], 0.9),
      obj('room-shelf', 'Bookcase', prop.bookcase(), [-2, -2, 409, 326], 0.95),
      obj('room-globe', 'Globe', prop.globe(), [-71, -145, 127, 167], 0.62),
      obj('room-beanbag', 'Beanbag', prop.beanbag(), [-66, -96, 134, 109], 1.2),
    ],
  },
  extras: [
    char('room-cat', 'Cat waving', { sp: 'cat', body: ['hoodie', '#6bc5a5'], hat: 'bow', pose: 'wave' }),
    char('room-dog', 'Dog with a balloon', { sp: 'dog', body: ['tee', '#fbd677'], hat: 'cap', held: 'balloon' }),
  ],
};
