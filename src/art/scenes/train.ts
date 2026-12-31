import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/train';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const train: SceneDef = {
  id: 'train',
  name: 'My train station',
  mat: '#879cd0',
  picture: SMALL,
  background: backdrop('train', BIG_UP),
  stickers: [
    char('tr-bear-conductor', 'Bear conductor', { sp: 'bear', body: 'uniform', hat: 'conductor', held: 'flag' }),
    char('tr-bunny-case', 'Bunny traveller', { sp: 'bunny', body: ['dress', '#86b7d7'], hat: 'bow', held: 'suitcase' }),
    char('tr-cat-ticket', 'Cat with ticket', { sp: 'greycat', body: ['sweater', '#fba4b2'], held: 'ticket' }),
    char('tr-sheep-coffee', 'Sheep with coffee', { sp: 'sheep', body: ['hoodie', '#6bc5a5'], held: 'coffee' }),
    char('tr-tiger-wave', 'Tiger backpacker', { sp: 'tiger', body: 'safari', hat: 'cap', pose: 'wave', legs: 'walk', mouth: 'open' }),
    char('tr-pig-gift', 'Pig with a gift', { sp: 'pig', body: ['sweater', '#cab4fd'], held: 'gift', eyes: 'happy' }),
    char('tr-giraffe-book', 'Giraffe with a book', { sp: 'giraffe', body: ['coat', '#668fc8'], held: 'book' }),
    obj('tr-board', 'Departure board', prop.departureBoard(), [-2, -2, 362, 402], 0.8),
    obj('tr-clock', 'Station clock', prop.stationClock(), [16, -11, 88, 248], 0.6),
    obj('tr-bench', 'Station bench', prop.stationBench(), [-125, -137, 253, 209], 0.9),
    obj('tr-cart', 'Luggage cart', prop.luggageCart(), [-141, -121, 306, 193], 0.9),
    obj('tr-carpet', 'Red carpet', prop.redCarpet(), [-2, -2, 536, 318], 0.8),
    obj('tr-pillar', 'Station pillar', prop.stationPillar(), [-2, -2, 203, 369], 0.85),
    obj('tr-hanging-lamp', 'Hanging lamp', prop.hangingLamp(), [-2, -2, 148, 284], 0.8),
  ],
  extended: {
    place: 'the platform',
    picture: BIG_UP,
    stickers: [
      char('tr-dog-paper', 'Dog reading the news', { sp: 'dog', body: ['vest', '#85808a'], face: 'glasses', held: 'newspaper' }),
      char('tr-duck-balloon', 'Duck with balloon', { sp: 'duck', body: ['tee', '#f797b6'], held: 'balloon' }),
      char('tr-panda-map', 'Panda tourist', { sp: 'panda', body: ['hoodie', '#fbd677'], neck: 'camera', held: 'map' }),
      char('tr-mouse-umbrella', 'Mouse with umbrella', { sp: 'mouse', body: ['coat', '#6bc5a5'], held: 'umbrella' }),
      obj('tr-engine', 'Steam engine', prop.steamEngine(), [-205, -198, 416, 322], 1.0),
      obj('tr-carriage', 'Carriage', prop.carriage(), [-205, -192, 410, 298], 1.0),
      obj('tr-tunnel', 'Hillside tunnel', prop.hillsideTunnel(), [-2, -2, 413, 378], 0.97),
      obj('tr-signal', 'Signal', prop.signal(), [-2, -2, 199, 396], 0.6),
      obj('tr-lamp', 'Platform lamp', prop.platformLamp(), [-2, -2, 104, 367], 0.75),
    ],
  },
};
