import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/garden';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const garden: SceneDef = {
  id: 'garden',
  name: 'My garden',
  mat: '#8dbf7b',
  picture: SMALL,
  background: backdrop('garden', BIG_DOWN),
  stickers: [
    char('gar-bear-water', 'Bear gardener', { sp: 'bear', body: 'overalls', hat: 'straw', held: 'watering' }),
    char('gar-duck-water', 'Duck watering', { sp: 'duck', body: ['tee', '#8bd1df'], hat: 'flower', held: 'watering' }),
    char('gar-mouse-seeds', 'Mouse planting seeds', { sp: 'mouse', body: ['apron', '#9ccf8a'], hat: 'straw', held: 'seeds' }),
    char('gar-panda-trowel', 'Panda digging', { sp: 'panda', body: ['overalls', '#84c670'], held: 'trowel' }),
    char('gar-cow-plant', 'Cow with a plant', { sp: 'cow', body: ['overalls', '#f8a590'], held: 'plant', eyes: 'happy' }),
    char('gar-hedgehog-sun', 'Hedgehog with sunflower', { sp: 'hedgehog', body: ['overalls', '#86b7d7'], held: 'sunflower' }),
    obj('gar-bed', 'Planting bed', prop.plantingBed(), [-2, -2, 462, 318], 0.95),
    obj('gar-steps', 'Plant steps', prop.plantSteps(), [-2, -2, 331, 273], 1),
    obj('gar-barrow', 'Wheelbarrow', prop.wheelbarrow(), [-157, -129, 246, 178], 0.9),
    obj('gar-sunflower', 'Sunflower', prop.sunflower(), [9, 1, 102, 201], 0.6),
    obj('gar-plant', 'Big plant', prop.bigPlant(), [4, 8, 113, 118], 0.7),
    obj('gar-pot-blue', 'Little blue pot', prop.littleBluePot(), [-34, -64, 67, 70], 1.0),
    obj('gar-pot-pink', 'Little pink pot', prop.littlePinkPot(), [-41, -79, 82, 85], 1.0),
  ],
  extended: {
    place: 'the pond garden',
    picture: BIG_DOWN,
    stickers: [
      char('gar-cat-net', 'Cat butterfly catcher', { sp: 'cat', body: ['tee', '#cab4fd'], hat: 'straw', held: 'net' }),
      char('gar-bunny-carrot', 'Bunny with carrot', { sp: 'bunny', body: ['overalls', '#fba4b2'], held: 'carrot', eyes: 'happy' }),
      char('gar-frog-flower', 'Frog with flower', { sp: 'frog', body: ['tee', '#fbd677'], held: 'flower', mouth: 'open' }),
      char('gar-sheep-basket', 'Sheep with harvest', { sp: 'sheep', body: ['apron', '#f5b864'], hat: 'flower', held: 'basket' }),
      char('gar-pig-mud', 'Pig in boots', { sp: 'pig', body: ['overalls', '#fbd677'], held: 'carrot', pose: 'sit', eyes: 'happy' }),
      char('gar-squirrel-seeds', 'Squirrel sowing seeds', { sp: 'squirrel', body: ['apron', '#86b7d7'], held: 'seeds' }),
      obj('gar-bee', 'Bumblebee', prop.bumblebee(), [8, -6, 96, 96], 0.4),
      obj('gar-bridge', 'Garden bridge', prop.gardenBridge(), [-2, -2, 503, 356], 0.95),
      obj('gar-hedge', 'Flower hedge', prop.flowerHedge(), [-2, -2, 295, 231], 1),
      obj('gar-egg-chair', 'Egg chair', prop.eggChair(), [-2, -2, 184, 319], 0.83),
      obj('gar-box', 'Flower box', prop.flowerBox(), [-117, -111, 235, 181], 0.85),
      obj('gar-birdhouse', 'Birdhouse', prop.birdhouse(), [-84, -187, 154, 204], 0.8),
    ],
  },
};
