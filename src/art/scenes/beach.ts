import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/beach';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const beach: SceneDef = {
  id: 'beach',
  name: 'My beach',
  mat: '#edad8a',
  picture: SMALL,
  background: backdrop('beach', BIG_DOWN),
  stickers: [
    char('beach-hedgehog-bucket', 'Hedgehog by the sea', { sp: 'hedgehog', body: ['hoodie', '#688fc6'], held: 'bucket', pose: 'low-up', hold: { t: 'translate(0 1)' }, eyes: 'happy' }),
    char('beach-cat-juice', 'Cat in a sun hat', { sp: 'cat', body: ['stars', '#8fc7e0'], hat: 'sunhat', held: 'toast', pose: 'side', hold: { grip: 'near' }, eyes: 'happy' }),
    char('beach-koala-ice', 'Koala with shaved ice', { sp: 'koala', body: ['stars', '#cab4fd'], held: 'shavedice', eyes: 'happy' }),
    char('beach-sloth-coconut', 'Sloth on holiday', { sp: 'sloth', body: ['flannel', '#6bc5b2'], face: 'sunglasses', held: 'coconut' }),
    char('beach-tiger-guard', 'Tiger lifeguard', { sp: 'tiger', body: ['tee', '#ec7f78'], hat: 'starcapRed', held: 'rescueboard' }),
    char('beach-penguin-surf', 'Penguin with a surfboard', { sp: 'penguin', body: 'jumper', held: 'surfboard', eyes: 'happy' }),
    obj('beach-parasol', 'Parasol', prop.parasol(), [-155, -332, 350, 365], 0.77),
    obj('beach-chair', 'Deck chair', prop.deckChair(), [-194, -166, 428, 361], 0.56),
    obj('beach-boards', 'Surfboards', prop.surfboards(), [-119, -283, 245, 303], 0.7),
    obj('beach-guard-chair', 'Lifeguard chair', prop.lifeguardChair(), [-238, -209, 476, 457], 0.6),
    obj('beach-coolbox', 'Cool box', prop.coolBox(), [-132, -168, 390, 360], 0.45),
  ],
  extended: {
    place: 'the lagoon',
    picture: BIG_DOWN,
    stickers: [
      char('beach-otter-snorkel', 'Otter with a snorkel', { sp: 'otter', body: ['jumper', '#fbd677'], hat: 'snorkel', held: 'starfish', pose: 'side', hold: {}, eyes: 'happy', mouth: 'open' }),
      char('beach-elephant-photo', 'Elephant photographer', { sp: 'elephant', body: ['flannel', '#ec8f98'], hat: 'sunhatTeal', held: 'photo', pose: 'front', hold: { t: 'translate(0 -4)' } }),
      char('beach-bunny-ring', 'Bunny with a swim ring', { sp: 'bunny', body: ['jumper', '#8fc7e0'], held: 'swimring', eyes: 'happy', mouth: 'open' }),
      char('beach-fox-shell', 'Fox finding shells', { sp: 'fox', body: ['overalls', '#6bc5b2'], held: 'shell', pose: 'side', hold: { grip: 'near' }, eyes: 'happy' }),
      obj('beach-palm', 'Palm tree', prop.palmTree(), [-88, -326, 287, 359], 0.8),
      obj('beach-flamingo', 'Flamingo float', prop.flamingoFloat(), [-143, -202, 288, 255], 0.83),
    ],
  },
};
