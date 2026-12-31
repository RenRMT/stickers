import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/newyear';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const newyear: SceneDef = {
  id: 'newyear',
  name: 'My New Year',
  mat: '#6d78b8',
  picture: SMALL,
  background: backdrop('newyear', BIG_UP),
  stickers: [
    char('ny-cat-sparkler', 'Cat with sparkler', { sp: 'greycat', body: ['puffer', '#fbd677'], hat: 'beanieRed', held: 'sparkler', eyes: 'happy', mouth: 'open' }),
    char('ny-bear-cocoa', 'Bear with cocoa', { sp: 'polar', body: ['sweater', '#cb5d56'], hat: 'beanie', held: 'cocoa' }),
    char('ny-fox-horn', 'Fox with party horn', { sp: 'fox', body: ['puffer', '#86b7d7'], hat: 'party', held: 'partyhorn', eyes: 'happy' }),
    char('ny-penguin-toast', 'Penguin raising a glass', { sp: 'penguin', hat: 'tophat', neck: 'bowtie', held: 'toast' }),
    char('ny-bunny-dance', 'Dancing bunny', { sp: 'bunny', body: ['dress', '#cab4fd'], hat: 'crown', pose: 'dance' }),
    char('ny-panda-star', 'Panda with star glasses', { sp: 'panda', body: ['puffer', '#f896ab'], face: 'stars', pose: 'cheer' }),
    obj('ny-clock', 'Countdown clock', prop.partyClock(), [-55, -101, 110, 242], 0.95),
    obj('ny-stall', 'Cocoa stall', prop.cocoaStall(), [-2, -2, 428, 466], 0.66),
    obj('ny-table', 'Snack table', prop.snackTable(), [-126, -118, 252, 192], 0.95),
    obj('ny-blanket', 'Cosy blanket', prop.blanket(), [-182, -110, 364, 220], 0.85),
    obj('ny-fire', 'Fire basket', prop.fireBasket(), [-52, -100, 104, 175], 0.85),
    obj('ny-balloons', 'Party balloons', prop.balloonBunch(), [-67, -131, 138, 225], 0.95),
    obj('ny-fountain', 'Firework fountain', prop.fountain(), [-71, -115, 142, 204], 0.85),
  ],
  extended: {
    place: 'the night sky',
    picture: BIG_UP,
    stickers: [
      char('ny-mouse-rocket', 'Mouse with rocket', { sp: 'mouse', body: ['puffer', '#6bc5a5'], neck: 'scarf', held: 'rocket' }),
      char('ny-dog-countdown', 'Dog counting down', { sp: 'dog', body: ['hoodie', '#848fe8'], hat: 'beanieRed', held: 'megaphone' }),
      obj('ny-rocket', 'Rocket', prop.rocket(), [-40, -64, 80, 198], 0.75),
      obj('ny-burst', 'Golden firework', prop.burst(), [-91, -91, 182, 182], 0.92),
      obj('ny-blossom', 'Blue firework', prop.blossom(), [-87, -87, 174, 174], 0.85),
      obj('ny-heart', 'Heart firework', prop.heartBurst(), [-98, -82, 196, 180], 0.87),
      obj('ny-willow', 'Golden rain', prop.willow(), [-105, -102, 210, 230], 0.8),
      obj('ny-star', 'Star firework', prop.starFirework(), [-2, -2, 216, 207], 0.85),
      obj('ny-cat', 'Cat firework', prop.catFirework(), [-96, -103, 193, 183], 0.86),
      obj('ny-pinwheel', 'Pinwheel firework', prop.pinwheelFirework(), [-2, -2, 222, 222], 0.84),
      obj('ny-planet', 'Planet firework', prop.planetFirework(), [-2, -2, 212, 202], 0.86),
      obj('ny-rainbow', 'Rainbow firework', prop.rainbowFirework(), [-2, -2, 242, 189], 0.79),
      obj('ny-flower', 'Flower firework', prop.flowerFirework(), [-2, -2, 220, 218], 0.76),
      obj('ny-snowflake', 'Snowflake firework', prop.snowflakeFirework(), [-2, -2, 202, 228], 0.7),
      obj('ny-palm', 'Palm firework', prop.palmFirework(), [-2, -2, 228, 226], 0.72),
    ],
  },
};
