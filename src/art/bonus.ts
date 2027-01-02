// Bonus stickers: one per scene, unlocked by making all of that scene's wishes come true.

import { char, obj } from './animals/base';
import { Poly } from './svg';
import { suitcaseFriend } from './objects/props/airport';
import { gingerbreadFriend } from './objects/props/bakery';
import { littleCrab } from './objects/props/beach';
import { nightOwl } from './objects/props/camp';
import { butterfly } from './objects/props/garden';
import { pineappleShopper } from './objects/props/grocery';
import { ghostCat } from './objects/props/haunted';
import { bookworm } from './objects/props/library';
import { babyDino } from './objects/props/museum';
import { moonLight } from './objects/props/myroom';
import { wishingStar } from './objects/props/newyear';
import { duckFamily } from './objects/props/park';
import { clubRobot } from './objects/props/school';
import { puppetDragon } from './objects/props/theater';
import { oddSock } from './objects/props/thrift';
import { seaTurtle } from './objects/props/underwater';

/** Gold star with rounded points. */
const goldStar = (cx: number, cy: number, r: number) =>
  Poly(
    Array.from({ length: 10 }, (_, i): [number, number] => {
      const rr = i % 2 ? r * 0.55 : r, t = -Math.PI / 2 + (i * Math.PI) / 5;
      return [cx + Math.cos(t) * rr, cy + Math.sin(t) * rr];
    }),
    '#fddb8b', { s: '#fddb8b', sw: r / 2 },
  );
/** Marks the character bonuses as special, like the stars drawn into the object ones. */
const shine = goldStar(10, 4, 5.6) + goldStar(110, 14, 4.8) + goldStar(108, 126, 4);

export const BONUS = {
  myroom: obj('room-bonus-moon', 'Sleepy moon light', moonLight(), [2, -18, 116, 152], 0.6),
  underwater: obj('sea-bonus-turtle', 'Sea turtle', seaTurtle(), [-2, -8, 124, 143], 0.7),
  bakery: obj('bake-bonus-ginger', 'Gingerbread friend', gingerbreadFriend(), [-1, -8, 122, 143], 0.6),
  pirate: char('pir-bonus-queen', 'Pirate queen', { sp: 'blackcat', body: ['coat', '#a8424a'], hat: 'tricorn', face: 'eyepatch', held: 'telescope', extra: shine }),
  camp: obj('camp-bonus-owl', 'Night owl', nightOwl(), [-1, -8, 123, 143], 0.6),
  museum: obj('mus-bonus-dino', 'Baby dino', babyDino(), [-1, -8, 122, 144], 0.6),
  train: char('tr-bonus-fox', 'Night guard fox', { sp: 'fox', body: ['uniform', '#345079'], hat: 'conductor', held: 'lantern', extra: shine }),
  vet: char('vet-bonus-hero', 'Super puppy', { sp: 'dog', body: ['leotard', '#6ba8d5'], hat: 'headband', pose: 'cheer', eyes: 'happy', extra: shine }),
  concert: char('rock-bonus-legend', 'Rock legend elephant', { sp: 'elephant', body: 'leather', face: 'sunglasses', held: 'guitar', mouth: 'open', extra: shine }),
  garden: obj('gar-bonus-butterfly', 'Butterfly', butterfly(), [-1, -8, 122, 143], 0.45),
  haunted: obj('hh-bonus-ghostcat', 'Ghost cat', ghostCat(), [1, 2, 121, 124], 0.6),
  thrift: obj('thrift-bonus-sock', 'Odd sock friend', oddSock(), [0, 0, 220, 270], 0.45),
  library: obj('lib-bonus-worm', 'Bookworm', bookworm(), [-108, -106, 268, 280], 0.6),
  park: obj('park-bonus-ducks', 'Duck family', duckFamily(), [-140, -75, 320, 112], 0.56),
  theater: obj('thea-bonus-dragon', 'Puppet dragon', puppetDragon(), [-122, -156, 289, 226], 0.7),
  beach: obj('beach-bonus-crab', 'Little crab', littleCrab(), [-121, -112, 242, 162], 0.6),
  grocery: obj('shop-bonus-pineapple', 'Pineapple shopper', pineappleShopper(), [-89, -211, 205, 248], 0.6),
  school: obj('school-bonus-robot', 'Club robot', clubRobot(), [-87, -244, 179, 259], 0.6),
  airport: obj('airport-bonus-suitcase', 'Suitcase friend', suitcaseFriend(), [-65, -117, 139, 125], 1),
  newyear: obj('ny-bonus-star', 'Wishing star', wishingStar(), [-58, -56, 170, 118], 0.75),
};
