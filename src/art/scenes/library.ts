import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/library';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const library: SceneDef = {
  id: 'library',
  name: 'My library',
  mat: '#dfba6c',
  picture: SMALL,
  background: backdrop('library', BIG_DOWN),
  stickers: [
    char('lib-owl-book', 'Owl librarian', { sp: 'owl', body: 'cardigan', face: 'glassesBrown', held: 'book', pose: 'front' }),
    char('lib-sloth-pillow', 'Sleepy sloth', { sp: 'sloth', body: ['sweater', '#b9a2dd'], hat: 'nightcap', held: 'pillow', eyes: 'closed' }),
    char('lib-hedgehog-cocoa', 'Hedgehog with cocoa', { sp: 'hedgehog', body: ['hoodie', '#6bc5b2'], held: 'cocoa', pose: 'front', hold: { t: 'translate(0 -4)' }, eyes: 'happy' }),
    char('lib-deer-book', 'Deer reading', { sp: 'deer', body: ['tee', '#fbd677'], neck: 'scarf', held: 'book', pose: 'front' }),
    char('lib-fox-wizard', 'Fox wizard', { sp: 'fox', body: 'starcape', hat: 'starband', held: 'potion', pose: 'side', hold: { grip: 'near' } }),
    char('lib-bunny-story', 'Bunny storyteller', { sp: 'bunny', body: 'stars', hat: 'crown', held: 'wand', pose: 'out-up', mouth: 'open', eyes: 'happy' }),
    obj('lib-books', 'Book stack', prop.bookStack(), [-100, -61, 240, 198], 0.55),
    obj('lib-desk', 'Library desk', prop.libraryDesk(), [-132, -106, 439, 331], 0.62),
    obj('lib-ladder', 'Library ladder', prop.libraryLadder(), [-99, -237, 241, 368], 0.72),
    obj('lib-chair', 'Storyteller’s chair', prop.storytellersChair(), [-168, -147, 324, 336], 0.6),
    obj('lib-lamp', 'Mushroom lamp', prop.mushroomLamp(), [-77, -259, 154, 286], 0.62),
  ],
  extended: {
    place: 'the archives',
    picture: BIG_DOWN,
    stickers: [
      char('lib-mouse-detective', 'Mouse detective', { sp: 'mouse', body: 'waistcoat', held: 'magnifier', pose: 'down-up', hold: { grip: 'near' } }),
      char('lib-turtle-lantern', 'Turtle on the way home', { sp: 'turtle', body: 'jumper', held: 'lantern', pose: 'low-down', hold: { t: 'translate(0 1)', layer: 'back' } }),
      char('lib-squirrel-books', 'Squirrel with too many books', { sp: 'squirrel', body: ['overalls', '#86b7d7'], held: 'bookpile', eyes: 'happy' }),
      char('lib-elephant-map', 'Elephant with a map', { sp: 'elephant', body: ['flannel', '#eaa159'], held: 'map', pose: 'front', eyes: 'happy' }),
      obj('lib-cabinet', 'Card cabinet', prop.cardCabinet(), [-124, -138, 320, 297], 0.62),
      obj('lib-cart', 'Book cart', prop.bookCart(), [-100, -116, 328, 297], 0.64),
    ],
  },
};
