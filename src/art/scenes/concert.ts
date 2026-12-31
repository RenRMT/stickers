import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/concert';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const concert: SceneDef = {
  id: 'concert',
  name: 'My rock concert',
  mat: '#8f79ba',
  picture: SMALL,
  background: backdrop('concert', BIG_DOWN),
  stickers: [
    char('rock-tiger-guitar', 'Tiger guitarist', { sp: 'tiger', body: 'leather', face: 'sunglasses', held: 'guitar', mouth: 'open' }),
    char('rock-bunny-mic', 'Bunny singer', { sp: 'bunny', body: ['dress', '#cab4fd'], held: 'mic', mouth: 'open', eyes: 'happy' }),
    char('rock-bear-drums', 'Bear drummer', { sp: 'bear', body: ['tee', '#ef788d'], hat: 'headband', held: 'drumsticks', mouth: 'open' }),
    char('rock-fox-bass', 'Fox bassist', { sp: 'fox', body: 'leather', hat: 'spiky', held: 'guitar' }),
    char('rock-mouse-dj', 'Mouse DJ', { sp: 'mouse', body: ['hoodie', '#848fe8'], hat: 'headphones', held: 'laptop' }),
    char('rock-raccoon-roadie', 'Raccoon roadie', { sp: 'raccoon', body: ['tee', '#3a3540'], hat: 'headset', held: 'clipboard' }),
    obj('rock-drums', 'Drum kit', prop.drumKit(), [-98, -163, 234, 220], 0.95),
    obj('rock-keys', 'Keyboard', prop.keyboard(), [-110, -118, 219, 168], 0.9),
    obj('rock-amp', 'Amplifier', prop.amplifier(), [-66, -114, 131, 155], 0.85),
    obj('rock-mic', 'Mic stand', prop.micStand(), [18, 0, 80, 182], 0.6),
    obj('rock-star-guitar', 'Star guitar', prop.starGuitar(), [-2, -2, 140, 278], 0.77),
    obj('rock-platform', 'Star platform', prop.starPlatform(), [-2, -2, 342, 236], 0.9),
    obj('rock-speakers', 'Speaker stack', prop.speakerStack(), [-2, -2, 262, 351], 0.72),
    obj('rock-spotlight', 'Spotlight', prop.spotlight(), [-2, -2, 183, 258], 0.8),
    obj('rock-swing', 'Moon swing', prop.moonSwing(), [-2, -2, 225, 331], 0.8),
  ],
  extended: {
    place: 'the dance floor',
    picture: BIG_DOWN,
    stickers: [
      char('rock-duck-photo', 'Duck photographer', { sp: 'duck', body: ['tee', '#fbd677'], hat: 'cap', held: 'photo' }),
      char('rock-lion-popcorn', 'Lion with popcorn', { sp: 'lion', body: ['tee', '#86b7d7'], held: 'popcorn', mouth: 'open' }),
      char('rock-panda-glow', 'Panda fan', { sp: 'panda', body: ['tee', '#8eebb9'], held: 'glowsticks', mouth: 'open' }),
      char('rock-sheep-sign', 'Sheep with sign', { sp: 'sheep', body: ['hoodie', '#f797b6'], held: 'sign', eyes: 'happy' }),
      char('rock-penguin-trophy', 'Penguin with award', { sp: 'penguin', neck: 'bowtie', held: 'trophy', eyes: 'happy' }),
      obj('rock-disco', 'Disco ball', prop.discoBall(), [1, -6, 118, 114], 0.55),
      obj('rock-sofa', 'Pink sofa', prop.pinkSofa(), [-2, -2, 433, 341], 0.72),
    ],
  },
};
