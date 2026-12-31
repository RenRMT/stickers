import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/vet';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const vet: SceneDef = {
  id: 'vet',
  name: 'My vet clinic',
  mat: '#6db99f',
  picture: SMALL,
  background: backdrop('vet', BIG_UP),
  stickers: [
    char('vet-raccoon-clip', 'Raccoon vet nurse', { sp: 'raccoon', body: ['scrubs', '#848fe8'], held: 'clipboard' }),
    char('vet-panda-puppy', 'Panda with puppy', { sp: 'panda', body: 'labcoat', neck: 'stethoscope', held: 'puppy', eyes: 'happy' }),
    char('vet-cat-patient', 'Cat with a bump', { sp: 'cat', body: ['tee', '#fbd677'], face: 'bandage', pose: 'sit', eyes: 'closed' }),
    char('vet-pig-bottle', 'Pig with medicine', { sp: 'pig', body: ['bandage', '#fba4b2'], held: 'bottle' }),
    char('vet-koala-gift', 'Koala get-well gift', { sp: 'koala', body: ['sweater', '#8bd1df'], held: 'gift', mouth: 'open' }),
    char('vet-deer-balloon', 'Deer with a bandage', { sp: 'deer', body: ['bandage', '#9ccf8a'], held: 'balloon' }),
    obj('vet-desk', 'Reception desk', prop.receptionDesk(), [-2, -2, 510, 380], 0.84),
    obj('vet-chairs', 'Waiting chairs', prop.waitingChairs(), [-2, -2, 433, 333], 0.76),
    obj('vet-carrier', 'Pet carrier', prop.petCarrier(), [-102, -95, 203, 156], 0.9),
    obj('vet-bed', 'Pet bed', prop.petBed(), [-92, -61, 185, 77], 0.8),
    obj('vet-cat-tree', 'Cat tree', prop.catTree(), [-2, -2, 194, 306], 0.8),
    obj('vet-cushions', 'Paw cushions', prop.pawCushions(), [-96, -149, 192, 191], 0.6),
    obj('vet-fishbowl', 'Fish bowl', prop.fishBowl(), [14, 18, 92, 106], 0.5),
  ],
  extended: {
    place: 'the patient rooms',
    picture: BIG_UP,
    stickers: [
      char('vet-bear-doc', 'Bear doctor', { sp: 'bear', body: 'labcoat', hat: 'mirror', neck: 'stethoscope', held: 'kitten' }),
      char('vet-sheep-wave', 'Sheep doctor', { sp: 'sheep', body: 'labcoat', face: 'glasses', neck: 'stethoscope', pose: 'wave' }),
      char('vet-bunny-nurse', 'Bunny nurse', { sp: 'bunny', body: 'scrubs', hat: 'nurse', held: 'medkit' }),
      char('vet-mouse-scrubs', 'Mouse helper', { sp: 'mouse', body: ['scrubs', '#fba4b2'], hat: 'nurse', held: 'bone' }),
      char('vet-dog-cone', 'Dog with a cone', { sp: 'dog', body: ['bandage', '#86b7d7'], neck: 'cone', eyes: 'big', mouth: 'o' }),
      obj('vet-table', 'Exam table', prop.examTable(), [-137, -139, 275, 193], 0.9),
      obj('vet-lamp', 'Exam lamp', prop.examLamp(), [-2, -2, 162, 259], 0.75),
      obj('vet-xray', 'X-ray light box', prop.xRayLightBox(), [-84, -125, 167, 174], 0.9),
      obj('vet-scale', 'Pet scale', prop.petScale(), [-98, -121, 195, 180], 0.9),
      obj('vet-bath', 'Bubble bath', prop.bubbleBath(), [-107, -175, 214, 188], 0.82),
    ],
  },
};
