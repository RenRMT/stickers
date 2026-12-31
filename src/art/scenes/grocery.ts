import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/grocery';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const grocery: SceneDef = {
  id: 'grocery',
  name: 'My grocery store',
  mat: '#95c49c',
  picture: SMALL,
  background: backdrop('grocery', BIG_UP),
  stickers: [
    char('shop-bear-grocer', 'Bear the grocer', { sp: 'bear', body: ['apron', '#7fae95'], hat: 'grocer', held: 'clipboard', pose: 'front', hold: { grip: 'both', t: 'translate(0 -4)' }, eyes: 'happy' }),
    char('shop-raccoon-bag', 'Raccoon with the shopping', { sp: 'raccoon', body: ['sweater', '#eaa159'], held: 'groceries' }),
    char('shop-mouse-cheese', 'Mouse with cheese', { sp: 'mouse', body: ['overalls', '#ec8f98'], held: 'cheese', eyes: 'happy', mouth: 'open' }),
    char('shop-panda-melon', 'Panda with watermelon', { sp: 'panda', body: ['tee', '#9ccf8a'], held: 'watermelon', eyes: 'happy' }),
    char('shop-squirrel-list', 'Squirrel with a list', { sp: 'squirrel', body: 'cardigan', face: 'glassesBlue', held: 'shoppinglist' }),
    char('shop-pig-eggs', 'Pig with eggs', { sp: 'pig', body: ['stars', '#fbd677'], held: 'eggs', eyes: 'happy' }),
    obj('shop-cart', 'Shopping cart', prop.shoppingCart(), [-197, -183, 432, 366], 0.62),
    obj('shop-fruit', 'Fruit stand', prop.fruitStand(), [-144, -236, 451, 470], 0.64),
    obj('shop-checkout', 'Checkout', prop.checkout(), [-148, -206, 543, 490], 0.6),
    obj('shop-tins', 'Tower of tins', prop.towerOfTins(), [-108, -242, 216, 255], 0.71),
    obj('shop-scale', 'Weighing scale', prop.weighingScale(), [-89, -241, 178, 270], 0.68),
  ],
  extended: {
    place: 'the walk-in freezer',
    picture: BIG_UP,
    stickers: [
      char('shop-polar-icepop', 'Polar bear with an ice pop', { sp: 'polar', body: ['hoodie', '#8fb4e0'], hat: 'bobble', neck: 'scarfPink', held: 'icepop', eyes: 'happy' }),
      char('shop-cow-milk', 'Cow with milk', { sp: 'cow', body: ['flannel', '#688fc6'], held: 'milk' }),
      char('shop-sheep-cocoa', 'Sheep in the freezer', { sp: 'sheep', body: ['sweater', '#6fae9a'], neck: 'scarfYellow', held: 'cocoa', pose: 'front', hold: { t: 'translate(0 -4)' } }),
      char('shop-giraffe-cereal', 'Giraffe with cereal', { sp: 'giraffe', body: ['jumper', '#b9a2dd'], held: 'cereal', eyes: 'happy' }),
      obj('shop-freezer', 'Ice cream freezer', prop.iceCreamFreezer(), [-140, -81, 431, 328], 0.61),
      obj('shop-icepop', 'Giant ice pop', prop.giantIcePop(), [-104, -253, 208, 286], 0.74),
    ],
  },
};
