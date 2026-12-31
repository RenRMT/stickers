import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/school';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const school: SceneDef = {
  id: 'school',
  name: 'My school',
  mat: '#93a4d0',
  picture: SMALL,
  background: backdrop('school', BIG_DOWN),
  stickers: [
    char('school-deer-teacher', 'Deer the teacher', { sp: 'deer', body: ['cardigan', '#688fc6'], face: 'glassesBrown', held: 'pointer', eyes: 'happy' }),
    char('school-turtle-bag', 'Turtle with a backpack', { sp: 'turtle', body: 'backpack', held: 'schoolbooks', eyes: 'happy' }),
    char('school-mouse-laptop', 'Mouse at the laptop', { sp: 'mouse', body: ['sweater', '#6fae9a'], face: 'glassesBlue', held: 'laptop', pose: 'front' }),
    char('school-raccoon-lab', 'Raccoon in the lab', { sp: 'raccoon', body: 'labcoat', hat: 'labgoggles', held: 'flask', pose: 'side', hold: { grip: 'near' } }),
    char('school-fox-diploma', 'Fox at graduation', { sp: 'fox', body: 'graduation', hat: 'mortarboard', held: 'diploma', eyes: 'happy', mouth: 'open' }),
    obj('school-desk', 'School desk', prop.schoolDesk(), [-132, -168, 403, 330], 0.48),
    obj('school-bench', 'Science bench', prop.scienceBench(), [-148, -155, 495, 412], 0.55),
    obj('school-lockers', 'Lockers', prop.lockers(), [-100, -210, 368, 421], 0.65),
    obj('school-skeleton', 'Study skeleton', prop.studySkeleton(), [-64, -315, 160, 347], 0.58),
    obj('school-board', 'Whiteboard', prop.whiteboard(), [-52, -201, 375, 388], 0.58),
  ],
  extended: {
    place: 'the schoolyard',
    picture: BIG_DOWN,
    stickers: [
      char('school-lion-ball', 'Lion on the team', { sp: 'lion', body: 'jersey', held: 'basketball', eyes: 'happy', mouth: 'open' }),
      char('school-redpanda-music', 'Red panda with headphones', { sp: 'redpanda', body: ['hoodie', '#b9a2dd'], hat: 'headphonesBlue', held: 'phone', eyes: 'happy' }),
      char('school-monkey-skate', 'Monkey with a skateboard', { sp: 'monkey', body: ['flannel', '#6fae9a'], hat: 'bobbleOrange', held: 'skateboard' }),
      char('school-cat-guitar', 'Black cat in the band', { sp: 'blackcat', body: ['jumper', '#5d6f8f'], held: 'guitar', pose: 'front' }),
      char('school-frog-track', 'Frog on the track team', { sp: 'frog', body: ['jersey', '#688fc6'], hat: 'starbandRed', held: 'waterbottle', eyes: 'happy' }),
      obj('school-hoop', 'Basketball hoop', prop.basketballHoop(), [-65, -355, 153, 384], 0.73),
      obj('school-bleachers', 'Bleachers', prop.bleachers(), [-212, -114, 599, 442], 0.58),
    ],
  },
};
