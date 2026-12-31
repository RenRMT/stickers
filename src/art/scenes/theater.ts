import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/theater';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const theater: SceneDef = {
  id: 'theater',
  name: 'My theater',
  mat: '#d58083',
  picture: SMALL,
  background: backdrop('theater', BIG_DOWN),
  stickers: [
    char('thea-koala-ticket', 'Koala with a ticket', { sp: 'koala', body: ['cardigan', '#fba4b2'], held: 'ticket', pose: 'front', hold: { grip: 'both', t: 'translate(0 -4) scale(1.2)' }, eyes: 'happy' }),
    char('thea-panda-popcorn', 'Panda with popcorn', { sp: 'panda', body: ['hoodie', '#fbd677'], held: 'popcorn', pose: 'front', hold: { grip: 'both', t: 'translate(0 -4)' }, eyes: 'happy' }),
    char('thea-penguin-baton', 'Penguin conductor', { sp: 'penguin', body: ['waistcoat', '#5f545c'], hat: 'tophat', held: 'baton', eyes: 'happy' }),
    char('thea-cat-queen', 'Cat queen', { sp: 'cat', body: ['starcape', '#cb5d56'], hat: 'crown', held: 'theatermask', eyes: 'happy' }),
    char('thea-tiger-knight', 'Tiger knight', { sp: 'tiger', body: 'knight', hat: 'feather', held: 'sword', pose: 'side', hold: { grip: 'near' } }),
    char('thea-sheep-cloud', 'Sheep cloud', { sp: 'sheep', body: 'ballet', pose: 'out-out', eyes: 'happy' }),
    char('thea-frog-star', 'Little star frog', { sp: 'frog', body: ['tee', '#fbd677'], hat: 'starbandOrange', held: 'bouquet', eyes: 'happy' }),
    obj('thea-seats', 'Theater seats', prop.theaterSeats(), [-100, -88, 391, 322], 0.64),
    obj('thea-puppets', 'Puppet theater', prop.puppetTheater(), [-96, -200, 308, 369], 0.74),
    obj('thea-moon', 'Paper moon', prop.paperMoon(), [-105, -232, 199, 245], 0.65),
  ],
  extended: {
    place: 'the workshop under the stage',
    picture: BIG_DOWN,
    stickers: [
      char('thea-redpanda-director', 'Red panda director', { sp: 'redpanda', body: ['sweater', '#5f8f9e'], hat: 'beret', held: 'megaphone', pose: 'out-out', hold: { grip: 'far', layer: 'back' } }),
      char('thea-otter-painter', 'Otter painter', { sp: 'otter', body: ['apron', '#6bc5b2'], held: 'paintbrush' }),
      char('thea-raccoon-wrench', 'Raccoon stagehand', { sp: 'raccoon', body: ['overalls', '#eaa159'], held: 'wrench', pose: 'side', hold: { grip: 'near' } }),
      obj('thea-costumes', 'Costume rack', prop.costumeRack(), [-48, -171, 343, 342], 0.63),
      obj('thea-chair', 'Director’s chair', prop.directorsChair(), [-74, -184, 152, 203], 0.77),
      obj('thea-castle', 'Paper castle', prop.paperCastle(), [-121, -252, 250, 269], 0.64),
      obj('thea-waves', 'Wave machine', prop.waveMachine(), [-168, -80, 455, 330], 0.54),
    ],
  },
};
