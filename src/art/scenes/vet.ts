import { char, obj } from '../animals/base';
import { isoBox, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, pottedPlant, tiles, windowFrame } from '../objects/common';
import { C, E, L, P, R } from '../svg';
import type { SceneDef } from '../types';

const paw = (x: number, y: number, s: number, c: string) =>
  E(x, y + s * 0.5, s * 0.9, s * 0.7, c, { s: false }) + [-1, -0.35, 0.35, 1].map((k, i) => C(x + k * s * 0.9, y - s * (i === 0 || i === 3 ? 0.3 : 0.75), s * 0.33, c, { s: false })).join('');
const heart = (x: number, y: number, s: number, c: string) =>
  P(`M${x} ${y + s} Q${x - s * 1.4} ${y} ${x - s} ${y - s * 0.6} Q${x - s * 0.5} ${y - s * 1.2} ${x} ${y - s * 0.4} Q${x + s * 0.5} ${y - s * 1.2} ${x + s} ${y - s * 0.6} Q${x + s * 1.4} ${y} ${x} ${y + s} Z`, c, { s: false });

const examTable = () =>
  R(20, 50, 140, 20, 6, '#7fd3e6') + R(14, 44, 152, 10, 5, '#ffffff') + R(30, 70, 10, 50, 3, '#c9ccd6') + R(140, 70, 10, 50, 3, '#c9ccd6') +
  R(26, 118, 128, 8, 3, '#9aa6b2') + R(20, 30, 40, 16, 8, '#ffffff') + L('M60 52 H120', '#5bb7cc', 2);

const scale = () =>
  R(10, 86, 120, 20, 6, '#c9ccd6') + R(14, 78, 112, 12, 5, '#e6ecf2') + R(60, 20, 12, 60, 3, '#9aa6b2') +
  C(66, 24, 20, '#ffffff') + C(66, 24, 14, '#e6f6ff', { sw: 1.6 }) + L('M66 24 L74 16', '#ff6b6b', 2.4) + paw(66, 84, 6, '#9aa6b2');

const carrier = () =>
  R(10, 30, 130, 84, 16, '#ff9fb2') + R(28, 46, 58, 54, 8, '#fff3e6') + L('M38 46 V100 M48 46 V100 M58 46 V100 M68 46 V100 M78 46 V100', '#9aa6b2', 2.5) +
  L('M50 30 Q75 0 100 30', '#3b2f2f', 9) + L('M50 30 Q75 0 100 30', '#e86b98', 5) + heart(112, 70, 10, '#ffffff') +
  C(56, 72, 2.4, '#3b2f2f', { s: false, op: 0.7 }) + C(64, 72, 2.4, '#3b2f2f', { s: false, op: 0.7 });

const lightbox = () =>
  R(10, 10, 120, 90, 6, '#5b6b7a') + R(18, 18, 104, 74, 3, '#1f2a36') +
  C(70, 42, 16, 'none', { s: '#cfe9f7', sw: 3 }) + L('M70 58 V84 M54 66 H86 M58 74 H82 M62 82 H78', '#cfe9f7', 3) +
  C(64, 40, 2, '#cfe9f7', { s: false }) + C(76, 40, 2, '#cfe9f7', { s: false }) + L('M110 24 v6', '#7ff0b8', 3);

const fishbowl = () =>
  R(26, 104, 68, 10, 4, '#c98f55') + C(60, 66, 40, '#bfeaff', { fo: 0.6 }) + P('M24 72 Q60 64 96 72 Q92 100 60 106 Q28 100 24 72 Z', '#7fd3e6', { s: false, op: 0.6 }) +
  P('M44 80 Q54 70 64 78 L72 72 L72 88 L64 82 Q54 90 44 80 Z', '#ffb347', { sw: 2 }) + C(50, 79, 1.6, '#3b2f2f', { s: false }) +
  C(60, 66, 40, 'none') + E(60, 28, 24, 5, '#e6f6ff') + L('M34 52 Q38 40 50 36', '#ffffff', 3);

function vetBg() {
  const left = fill('#d9f2ea', LEFT) + R(-50, 78, 150, 22, 0, '#bfe8dc', { s: false }) + L('M-50 78 H100', '#8fcfc0', 2) +
    picture(-40, 20, 24, 30, C(-28, 32, 6, '#ffd45c', { s: false }) + P('M-36 46 Q-28 38 -20 46 Z', '#7cc96a', { s: false }), '#ff9fb2') +
    R(-12, 30, 10, 14, 2, '#ffffff', { sw: 1.6 }) + L('M-9 35 h4 M-7 33 v4', '#ff6b6b', 1.6) +
    picture(10, 18, 22, 26, heart(21, 30, 6, '#ff8fb8') + paw(21, 40, 2.6, '#ff8fb8'), '#5cc9a7') +
    picture(40, 14, 26, 20, paw(53, 24, 4, '#5cc9a7'), '#ff9fb2') +
    R(70, 46, 26, 32, 2, '#ffffff', { sw: 2 }) + L('M83 46 V78', '#c9ccd6', 1.5) + C(80, 62, 1, '#9aa6b2', { s: false }) + C(86, 62, 1, '#9aa6b2', { s: false }) +
    R(70, 14, 26, 24, 2, '#e6f6ff', { sw: 2 }) + L('M83 14 V38', '#c9ccd6', 1.5) + R(73, 20, 4, 8, 1, '#ffb3c6', { sw: 1 }) + R(78, 22, 4, 6, 1, '#7fd3e6', { sw: 1 });
  const right = fill('#fff3e6', RIGHT) + R(0, 78, 150, 22, 0, '#ffe3d0', { s: false }) + L('M0 78 H150', '#f2b5a7', 2) +
    windowFrame(104, 16, 30, 30, '#ffffff', '#bfe6ff') + P('M102 14 H136 V20 Q128 26 119 20 Q110 26 102 20 Z', '#8fcfc0', { sw: 1.4 }) +
    windowFrame(12, 16, 30, 30, '#ffffff', '#bfe6ff') + P('M10 14 H44 V20 Q36 26 27 20 Q18 26 10 20 Z', '#8fcfc0', { sw: 1.4 }) +
    R(54, 14, 36, 4, 1.5, '#c98f55', { sw: 1.2 }) + R(58, 6, 8, 8, 2, '#7fd3e6', { sw: 1 }) + R(70, 4, 7, 10, 2, '#ffb3c6', { sw: 1 }) + C(84, 10, 4, '#ffe066', { sw: 1 }) +
    P('M60 40 h24 v24 h-24 Z', '#ffffff', { sw: 1.6 }) + P('M68 44 h8 v8 h8 v8 h-8 v-4 h-8 v4 h-8 v-8 h8 Z', '#ff6b6b', { s: false });
  const desk = isoBox(60, 6, 34, 18, 44, '#ffffff', '#e6f2ee', '#cfe6df');
  const front = desk + sprites([
    { x: 10, y: 14, svg: pottedPlant('#ff9fb2', '#7cc96a', 80) },
    { x: 72, y: 12, h: 44, svg: `<g transform="translate(-30 -112) scale(0.5)">${fishbowl()}</g>` },
  ]);
  return room({ mat: '#8fcfc0', left: '#d9f2ea', right: '#fff3e6', floor: '#eef6f8', leftDecor: left, rightDecor: right, floorDecor: tiles('#eef6f8', '#e0eef2', 10) + C(40, 60, 16, '#ffe3ec', { s: false }) + paw(40, 60, 4, '#ffffff'), front });
}

export const vet: SceneDef = {
  id: 'vet',
  name: 'Vet Clinic',
  mat: '#8fcfc0',
  background: vetBg,
  stickers: [
    char('vet-bear-doc', 'Bear doctor', { sp: 'bear', body: 'labcoat', hat: 'mirror', neck: 'stethoscope', held: 'kitten' }),
    char('vet-bunny-nurse', 'Bunny nurse', { sp: 'bunny', body: 'scrubs', hat: 'nurse', held: 'medkit' }),
    char('vet-cat-patient', 'Cat with a bump', { sp: 'cat', body: ['tee', '#ffd45c'], face: 'bandage', pose: 'sit', eyes: 'closed' }),
    char('vet-dog-cone', 'Dog with a cone', { sp: 'dog', body: ['bandage', '#7fb7dd'], neck: 'cone', pose: 'walk', mouth: 'o' }),
    char('vet-raccoon-clip', 'Raccoon vet nurse', { sp: 'raccoon', body: ['scrubs', '#7a8cff'], held: 'clipboard' }),
    char('vet-panda-puppy', 'Panda with puppy', { sp: 'panda', body: 'labcoat', neck: 'stethoscope', held: 'puppy', eyes: 'happy' }),
    char('vet-sheep-wave', 'Sheep doctor', { sp: 'sheep', body: 'labcoat', face: 'glasses', neck: 'stethoscope', pose: 'wave' }),
    char('vet-pig-bottle', 'Pig with medicine', { sp: 'pig', body: ['bandage', '#ff9fb2'], held: 'bottle' }),
    char('vet-mouse-scrubs', 'Mouse helper', { sp: 'mouse', body: ['scrubs', '#ff9fb2'], hat: 'nurse', held: 'bone' }),
    char('vet-koala-gift', 'Koala get-well gift', { sp: 'koala', body: ['sweater', '#7fd3e6'], held: 'gift', mouth: 'open' }),
    obj('vet-table', 'Exam table', examTable(), [10, 26, 160, 104], 0.75),
    obj('vet-scale', 'Pet scale', scale(), [6, 0, 128, 110], 0.55),
    obj('vet-carrier', 'Pet carrier', carrier(), [6, 6, 138, 112], 0.6),
    obj('vet-xray', 'X-ray light box', lightbox(), [6, 6, 128, 98], 0.55),
    obj('vet-fishbowl', 'Fish bowl', fishbowl(), [16, 20, 88, 98], 0.5),
  ],
};
