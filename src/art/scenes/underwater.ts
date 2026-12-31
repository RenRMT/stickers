import { char, obj } from '../animals/base';
import { SMALL, BIG_UP } from '../iso';
import * as prop from '../objects/props/underwater';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const underwater: SceneDef = {
  id: 'underwater',
  name: 'My underwater lab',
  mat: '#5fa9b2',
  picture: SMALL,
  background: backdrop('underwater', BIG_UP),
  stickers: [
    char('sea-penguin-flask', 'Penguin scientist', { sp: 'penguin', body: 'labcoat', face: 'goggles', held: 'flask' }),
    char('sea-raccoon-mag', 'Raccoon researcher', { sp: 'raccoon', body: 'labcoat', held: 'magnifier' }),
    char('sea-mouse-tablet', 'Mouse with tablet', { sp: 'mouse', body: 'labcoat', held: 'tablet' }),
    char('sea-koala-notes', 'Koala professor', { sp: 'koala', body: 'labcoat', face: 'glasses', held: 'book' }),
    char('sea-hamster-laptop', 'Hamster at the computer', { sp: 'hamster', body: 'labcoat', held: 'laptop', eyes: 'happy' }),
    char('sea-bear-clip', 'Bear lab chief', { sp: 'bear', body: 'labcoat', face: 'glasses', held: 'clipboard' }),
    char('sea-robot', 'Lab robot', { sp: 'robot', body: ['tee', '#d6e4ea'], held: 'flask' }),
    obj('sea-flasks', 'Lab flasks', prop.labFlasks(), [-39, -42, 60, 49], 1.2),
    obj('sea-tank', 'Fish tank', prop.fishTank(), [-121, -149, 243, 221], 0.9),
    obj('sea-column', 'Bubble column', prop.bubbleColumn(), [-2, -2, 120, 290], 0.85),
    obj('sea-desk', 'Lab desk', prop.labDesk(), [-2, -2, 382, 311], 0.8),
    obj('sea-seat', 'Window seat', prop.windowSeat(), [-2, -2, 398, 284], 0.9),
  ],
  extended: {
    place: 'the reef',
    picture: BIG_UP,
    stickers: [
      char('sea-frog-diver', 'Frog diver', { sp: 'frog', body: 'wetsuit', face: 'mask', held: 'starfish' }),
      char('sea-cat-fish', 'Cat with a fish', { sp: 'cat', body: 'wetsuit', face: 'mask', held: 'fish', eyes: 'happy' }),
      char('sea-turtle-torch', 'Turtle diver', { sp: 'turtle', body: 'wetsuit', hat: 'goggles', held: 'flashlight' }),
      char('sea-otter-shell', 'Otter diver', { sp: 'otter', body: 'wetsuit', face: 'mask', held: 'shell', eyes: 'happy' }),
      char('sea-duck-wave', 'Duck snorkeler', { sp: 'duck', body: 'wetsuit', face: 'mask', pose: 'wave', legs: 'walk' }),
      char('sea-dog-star', 'Dog diver', { sp: 'dog', body: 'wetsuit', face: 'goggles', held: 'crystal' }),
      obj('sea-sub', 'Mini submarine', prop.miniSubmarine(), [-4, 4, 220, 118], 0.85),
      obj('sea-octopus', 'Octopus', prop.octopus(), [2, 6, 116, 111], 0.65),
      obj('sea-jelly', 'Jellyfish', prop.jellyfish(), [4, 6, 92, 112], 0.55),
      obj('sea-coral', 'Coral', prop.coral(), [0, 27, 112, 119], 0.65),
      obj('sea-table-coral', 'Table coral', prop.tableCoral(), [-2, -2, 194, 182], 0.92),
      obj('sea-rocks', 'Rocks and seaweed', prop.rocksAndSeaweed(), [-2, -2, 164, 214], 0.8),
      obj('sea-arch', 'Sunken arch', prop.sunkenArch(), [-2, -2, 394, 430], 0.87),
      obj('sea-dome', 'Shell dome', prop.shellDome(), [-2, -2, 375, 360], 0.95),
      obj('sea-bubbles', 'Bubbles', prop.bubbles(), [0, 2, 68, 78], 0.5),
    ],
  },
};
