import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/park';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const park: SceneDef = {
  id: 'park',
  name: 'My park',
  mat: '#81c1ce',
  picture: SMALL,
  background: backdrop('park', BIG_DOWN),
  stickers: [
    char('park-beaver-garden', 'Beaver gardener', { sp: 'beaver', body: 'overalls', hat: 'straw', held: 'watering', pose: 'side', hold: { grip: 'near' } }),
    char('park-hamster-sand', 'Hamster at the sandpit', { sp: 'hamster', body: ['hoodie', '#6bc5b2'], held: 'bucket', eyes: 'happy' }),
    char('park-dog-ball', 'Dog with a ball', { sp: 'dog', body: ['tee', '#ec8f98'], hat: 'starcap', held: 'beachball', eyes: 'happy', mouth: 'open' }),
    char('park-giraffe-kite', 'Giraffe with a kite', { sp: 'giraffe', body: ['sweater', '#6fae9a'], held: 'kite' }),
    char('park-monkey-balloon', 'Monkey with a balloon', { sp: 'monkey', body: ['overalls', '#9ccf8a'], held: 'balloon', pose: 'side', eyes: 'happy' }),
    obj('park-tree', 'Blossom tree', prop.blossomTree(), [-139, -356, 278, 375], 0.83),
    obj('park-slide', 'Slide', prop.slide(), [-116, -175, 457, 431], 0.75),
    obj('park-castle', 'Sandcastle', prop.sandcastle(), [-131, -142, 272, 195], 0.56),
    obj('park-seesaw', 'Seesaw', prop.seesaw(), [-332, -163, 585, 289], 0.42),
    obj('park-kite', 'Kite', prop.kite(), [-88, -126, 185, 304], 0.63),
  ],
  extended: {
    place: 'the carousel square',
    picture: BIG_DOWN,
    stickers: [
      char('park-pig-candy', 'Pig with cotton candy', { sp: 'pig', body: ['flannel', '#7fb7c9'], held: 'cottoncandy', pose: 'side', hold: {}, eyes: 'happy' }),
      char('park-lion-icecream', 'Lion with ice cream', { sp: 'lion', body: ['jumper', '#86b7d7'], held: 'icecream', eyes: 'happy', mouth: 'open' }),
      char('park-duck-parasol', 'Duck in the shade', { sp: 'duck', body: ['stars', '#cab4fd'], held: 'umbrella', pose: 'side', hold: { t: 'scale(0.8)', layer: 'front' } }),
      char('park-cow-picnic', 'Cow with a picnic', { sp: 'cow', body: ['apron', '#cb5d56'], held: 'basket', pose: 'front' }),
      char('park-frog-net', 'Frog explorer', { sp: 'frog', body: ['cardigan', '#eaa159'], held: 'net', pose: 'up-down', hold: { grip: 'far', layer: 'back' }, eyes: 'happy' }),
      obj('park-icecream-cart', 'Ice cream cart', prop.iceCreamCart(), [-124, -206, 344, 368], 0.64),
      obj('park-carousel', 'Carousel', prop.carousel(), [-219, -445, 438, 548], 0.89),
    ],
  },
};
