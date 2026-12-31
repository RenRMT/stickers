import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/camp';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const camp: SceneDef = {
  id: 'camp',
  name: 'My campsite',
  mat: '#7fb074',
  picture: SMALL,
  background: backdrop('camp', BIG_DOWN),
  stickers: [
    char('camp-fox-mallow', 'Fox toasting marshmallows', { sp: 'fox', body: 'scout', hat: 'scout', held: 'stick', eyes: 'happy' }),
    char('camp-bunny-guitar', 'Bunny guitarist', { sp: 'bunny', body: ['sweater', '#fba4b2'], held: 'guitar', eyes: 'happy', mouth: 'open' }),
    char('camp-raccoon-rod', 'Raccoon fishing', { sp: 'raccoon', body: ['flannel', '#668fc8'], hat: 'straw', held: 'rod' }),
    char('camp-sheep-sleep', 'Sleepy sheep', { sp: 'sheep', body: ['hoodie', '#cab4fd'], pose: 'sleep' }),
    char('camp-frog-bino', 'Frog birdwatcher', { sp: 'frog', body: 'scout', held: 'binoculars' }),
    char('camp-dog-cocoa', 'Dog with cocoa', { sp: 'dog', body: ['hoodie', '#f9b886'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    char('camp-beaver-basket', 'Beaver with a picnic', { sp: 'beaver', body: ['flannel', '#84c670'], held: 'basket' }),
    char('camp-hedgehog-book', 'Hedgehog storyteller', { sp: 'hedgehog', body: ['sweater', '#86b7d7'], held: 'book', mouth: 'open' }),
    char('camp-sloth-rest', 'Sloth taking it easy', { sp: 'sloth', body: ['hoodie', '#6bc5a5'], pose: 'sit', eyes: 'happy' }),
    obj('camp-tent', 'Tent', prop.tent(), [-135, -137, 270, 220], 1.0),
    obj('camp-fire', 'Campfire', prop.campfire(), [-64, -96, 129, 133], 0.8),
    obj('camp-log', 'Log seat', prop.logSeat(), [-108, -106, 215, 161], 0.9),
    obj('camp-stump', 'Tree stump table', prop.treeStumpTable(), [-71, -89, 144, 112], 0.86),
    obj('camp-pine', 'Pine tree', prop.pineTree(), [-9, 4, 138, 182], 0.8),
    obj('camp-swing', 'Swing tree', prop.swingTree(), [-2, -2, 354, 412], 0.94),
    obj('camp-canoe', 'Canoe', prop.canoe(), [-127, -104, 253, 179], 0.9),
  ],
  extended: {
    place: 'the crystal cave',
    picture: BIG_DOWN,
    stickers: [
      char('camp-bear-lantern', 'Bear with lantern', { sp: 'bear', body: 'flannel', hat: 'beanie', held: 'lantern' }),
      char('camp-panda-map', 'Panda scout', { sp: 'panda', body: 'scout', hat: 'scout', held: 'map' }),
      char('camp-mouse-torch', 'Mouse with flashlight', { sp: 'mouse', body: ['flannel', '#84c670'], hat: 'beanieRed', held: 'flashlight' }),
      char('camp-squirrel-crystal', 'Squirrel crystal finder', { sp: 'squirrel', body: 'vest', hat: 'safari', held: 'crystal', eyes: 'happy' }),
      obj('camp-mushroom', 'Mushroom friend', prop.mushroomFriend(), [-1, 2, 102, 96], 0.4),
      obj('camp-seats', 'Mushroom seats', prop.mushroomSeats(), [-93, -82, 188, 103], 0.84),
      obj('camp-crystals', 'Crystal cluster', prop.crystalCluster(), [-2, -2, 195, 240], 0.94),
      obj('camp-pink-crystal', 'Pink crystal', prop.pinkCrystal(), [-43, -107, 95, 131], 0.77),
      obj('camp-stones', 'Stepping stones', prop.steppingStones(), [-127, -72, 226, 119], 0.9),
    ],
  },
};
