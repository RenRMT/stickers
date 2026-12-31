import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/museum';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const museum: SceneDef = {
  id: 'museum',
  name: 'My dino museum',
  mat: '#d99572',
  picture: SMALL,
  background: backdrop('museum', BIG_DOWN),
  stickers: [
    char('mus-bunny-ticket', 'Bunny visitor', { sp: 'bunny', body: ['tee', '#fbd677'], hat: 'cap', held: 'ticket', legs: 'jump', mouth: 'open' }),
    char('mus-tiger-guide', 'Tiger tour guide', { sp: 'tiger', body: ['uniform', '#6bc5a5'], neck: 'lanyard', held: 'flag' }),
    char('mus-panda-photo', 'Panda tourist', { sp: 'panda', body: ['tee', '#f797b6'], hat: 'cap', held: 'photo' }),
    char('mus-owl-map', 'Owl with a map', { sp: 'owl', body: ['vest', '#668fc8'], held: 'map' }),
    char('mus-sheep-book', 'Sheep reading', { sp: 'sheep', body: ['sweater', '#9ccf8a'], face: 'glasses', held: 'book' }),
    char('mus-robot-wave', 'Robot guide', { sp: 'robot', body: ['tee', '#f6f0e6'], hat: 'conductor', pose: 'point' }),
    obj('mus-skeleton', 'Dino skeleton', prop.dinoSkeleton(), [-121, -157, 243, 230], 1.0),
    obj('mus-vase', 'Ancient vase', prop.ancientVase(), [-90, -122, 179, 169], 0.8),
    obj('mus-stand', 'Display stand', prop.displayStand(), [-2, -2, 192, 223], 0.9),
    obj('mus-eggdome', 'Dino egg', prop.dinoEgg(), [-32, -74, 64, 84], 0.9),
    obj('mus-case', 'Egg display', prop.eggDisplay(), [-102, -137, 203, 198], 0.9),
    obj('mus-rope', 'Rope barrier', prop.ropeBarrier(), [-102, -112, 205, 174], 0.9),
    obj('mus-column', 'Museum column', prop.museumColumn(), [-2, -2, 210, 370], 0.94),
    obj('mus-bench', 'Bench', prop.bench(), [-119, -108, 239, 173], 0.9),
    obj('mus-sofa', 'Round sofa', prop.roundSofa(), [-2, -2, 234, 193], 0.75),
  ],
  extended: {
    place: 'the dig site',
    picture: BIG_DOWN,
    stickers: [
      char('mus-bear-mag', 'Bear explorer', { sp: 'bear', body: 'vest', hat: 'safari', face: 'glasses', held: 'magnifier' }),
      char('mus-cat-brush', 'Cat fossil hunter', { sp: 'cat', body: 'labcoat', held: 'brush' }),
      char('mus-mouse-bone', 'Mouse with a bone', { sp: 'mouse', body: ['overalls', '#c6935f'], held: 'bone', eyes: 'happy' }),
      char('mus-raccoon-egg', 'Raccoon with dino egg', { sp: 'raccoon', body: 'vest', held: 'egg', mouth: 'o' }),
      char('mus-koala-crystal', 'Koala with crystal', { sp: 'koala', body: ['tee', '#cab4fd'], held: 'crystal', eyes: 'happy' }),
      obj('mus-skull', 'Giant skull', prop.giantSkull(), [-2, -2, 270, 246], 0.7),
      obj('mus-ammonite', 'Ammonite fossil', prop.ammoniteFossil(), [-28, -55, 56, 63], 0.9),
      obj('mus-crate', 'Finds crate', prop.findsCrate(), [-2, -2, 312, 238], 0.6),
      obj('mus-dig-table', 'Dig table', prop.digTable(), [-2, -2, 531, 359], 0.63),
      obj('mus-bucket', 'Dig bucket and brush', prop.digBucketAndBrush(), [-17, -42, 57, 49], 1.1),
    ],
  },
};
