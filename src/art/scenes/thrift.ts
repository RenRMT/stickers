import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/thrift';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const thrift: SceneDef = {
  id: 'thrift',
  name: 'My second-hand shop',
  mat: '#e7b764',
  picture: SMALL,
  background: backdrop('thrift', BIG_UP),
  stickers: [
    char('thrift-hedgehog-pricetag', 'Hedgehog the shopkeeper', { sp: 'hedgehog', body: ['apron', '#eaa159'], mend: true, neck: 'tapemeasure', held: 'pricetag', eyes: 'happy' }),
    char('thrift-cat-hat', 'Cat in a new old hat', { sp: 'cat', body: ['polkadot', '#ec8f98'], hat: 'cloche', held: 'handmirror' }),
    char('thrift-mouse-teapot', 'Mouse with a teapot', { sp: 'mouse', body: ['jumper', '#fbd677'], held: 'teapot', legs: 'sit', eyes: 'happy', mouth: 'open' }),
    char('thrift-raccoon-lamp', 'Raccoon with a lamp', { sp: 'raccoon', body: ['overalls', '#cb7a68'], held: 'lamp' }),
    char('thrift-elephant-alarmclock', 'Elephant with an alarm clock', { sp: 'elephant', body: ['jumper', '#b9a2dd'], held: 'alarmclock', eyes: 'happy', mouth: 'smile' }),
    char('thrift-duck-boots', 'Duck with red boots', { sp: 'duck', body: ['coat', '#6bb9c5'], barefoot: true, held: 'boots' }),
    obj('thrift-counter', 'Swap counter', prop.swapCounter(), [0, 0, 330, 249], 0.93),
    obj('thrift-armchair', 'Patchwork armchair', prop.patchworkArmchair(), [0, 0, 300.5, 270], 0.82),
    obj('thrift-coatstand', 'Coat stand', prop.coatStand(), [0, 4.5, 126, 265.5], 0.98),
    obj('thrift-gramophone', 'Gramophone', prop.gramophone(), [0, 0, 227, 270], 0.7),
    obj('thrift-television', 'Old television', prop.oldTelevision(), [0, 0, 296, 270], 0.66),
    obj('thrift-bargainbin', 'Bargain bin', prop.bargainBin(), [0, 0, 330, 266], 0.56),
    obj('thrift-recordcrate', 'Record crate', prop.recordCrate(), [0, 0, 330, 251], 0.64),
  ],
  extended: {
    place: 'the mending attic',
    picture: BIG_UP,
    stickers: [
      char('thrift-fox-record', 'Fox with a record', { sp: 'fox', body: ['cardigan', '#7fa3cf'], mend: true, held: 'record', eyes: 'happy' }),
      char('thrift-bear-rabbit', 'Bear with a mended rabbit', { sp: 'brownbear', body: ['flannel', '#7fae95'], held: 'rabbit', eyes: 'happy' }),
      char('thrift-sheep-knitting', 'Sheep who knits', { sp: 'sheep', body: ['sweater', '#eaa159'], held: 'knitting' }),
      char('thrift-koala-snowglobe', 'Koala with a snow globe', { sp: 'koala', body: ['sweater', '#e58a92'], mend: true, held: 'snowglobe', eyes: 'happy' }),
      obj('thrift-rockinghorse', 'Rocking horse', prop.rockingHorse(), [0, 0, 226.5, 270], 1.05),
      obj('thrift-mirror', 'Standing mirror', prop.standingMirror(), [0, 1, 175.5, 269], 0.84),
      obj('thrift-sewingtable', 'Sewing table', prop.sewingTable(), [0, 0, 330.5, 223], 0.9),
      obj('thrift-suitcases', 'Suitcase stack', prop.suitcaseStack(), [0, 0, 330.5, 259], 0.57),
    ],
  },
};
