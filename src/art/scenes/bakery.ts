import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/bakery';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const bakery: SceneDef = {
  id: 'bakery',
  name: 'My bakery',
  mat: '#ee9f8e',
  picture: SMALL,
  background: backdrop('bakery', BIG_UP),
  stickers: [
    char('bake-cat-coffee', 'Cat barista', { sp: 'cat', body: ['apron', '#6bc5a5'], hat: 'cap', held: 'coffee' }),
    char('bake-bunny-cupcake', 'Bunny with cupcake', { sp: 'bunny', body: ['apron', '#fba4b2'], hat: 'bow', held: 'cupcake' }),
    char('bake-panda-pie', 'Panda with pie', { sp: 'panda', body: ['apron', '#f8a590'], held: 'pie' }),
    char('bake-dog-donut', 'Dog eating a donut', { sp: 'dog', body: ['tee', '#86b7d7'], held: 'donut', mouth: 'open' }),
    char('bake-hamster-candy', 'Hamster with cotton candy', { sp: 'hamster', body: ['sweater', '#9ccf8a'], held: 'cottoncandy', eyes: 'happy' }),
    char('bake-mouse-croissant', 'Mouse with croissant', { sp: 'mouse', body: ['apron', '#fbd677'], held: 'croissant' }),
    char('bake-hedgehog-cocoa', 'Hedgehog with cocoa', { sp: 'hedgehog', body: ['sweater', '#fbd677'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    obj('bake-table', 'Café table', prop.cafeTable(), [-76, -102, 159, 122], 0.9),
    obj('bake-stool', 'Bar stool', prop.barStool(), [-47, -135, 94, 156], 0.83),
    obj('bake-sofa', 'Cushioned bench', prop.cushionedBench(), [-2, -2, 395, 293], 0.85),
    obj('bake-counter', 'Pastry counter', prop.pastryCounter(), [-106, -120, 211, 183], 0.9),
    obj('bake-register', 'Cash register', prop.cashRegister(), [-58, -61, 115, 97], 0.9),
    obj('bake-coffee', 'Coffee machine', prop.coffeeMachine(), [-70, -114, 127, 157], 0.8),
    obj('bake-cake', 'Party cake', prop.partyCake(), [-57, -112, 113, 131], 0.85),
    obj('bake-giant-cake', 'Giant cake', prop.giantCake(), [-2, -2, 254, 272], 0.86),
  ],
  extended: {
    place: 'the bakehouse',
    picture: BIG_UP,
    stickers: [
      char('bake-bear-pin', 'Bear baker', { sp: 'bear', body: 'chef', hat: 'chef', held: 'rollingpin' }),
      char('bake-fox-baguette', 'Fox with baguette', { sp: 'fox', body: 'chef', hat: 'beret', held: 'baguette' }),
      char('bake-duck-tray', 'Duck with cookies', { sp: 'duck', body: ['apron', '#cab4fd'], hat: 'chef', held: 'tray' }),
      char('bake-sheep-cake', 'Sheep with cake', { sp: 'sheep', body: 'chef', hat: 'chef', held: 'cake', eyes: 'happy' }),
      obj('bake-worktable', "Baker's table", prop.bakersTable(), [-2, -2, 393, 306], 0.94),
      obj('bake-oven', 'Oven', prop.oven(), [-74, -146, 147, 191], 0.9),
      obj('bake-trolley', 'Baking trolley', prop.bakingTrolley(), [-2, -2, 304, 303], 0.9),
      obj('bake-basket', 'Bread basket', prop.breadBasket(), [-70, -65, 139, 108], 0.9),
      obj('bake-flour', 'Flour sacks', prop.flourSacks(), [-99, -139, 192, 181], 0.8),
    ],
  },
};
