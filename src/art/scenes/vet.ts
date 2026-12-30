import { char, obj } from '../animals/base';
import { faceX, faceY, isoBox, onFloorAt, room, sprites } from '../iso';
import { LEFT, RIGHT, fill, picture, tiles, windowFrame } from '../objects/common';
import { C, E, G, L, P, R } from '../svg';
import * as prop from '../objects/props/vet';
import type { SceneDef } from '../types';

const paw = (x: number, y: number, s: number, c: string) =>
  E(x, y + s * 0.5, s * 0.9, s * 0.7, c, { s: false }) + [-1, -0.35, 0.35, 1].map((k, i) => C(x + k * s * 0.9, y - s * (i === 0 || i === 3 ? 0.3 : 0.75), s * 0.33, c, { s: false })).join('');
const heart = (x: number, y: number, s: number, c: string) =>
  P(`M${x} ${y + s} Q${x - s * 1.4} ${y} ${x - s} ${y - s * 0.6} Q${x - s * 0.5} ${y - s * 1.2} ${x} ${y - s * 0.4} Q${x + s * 0.5} ${y - s * 1.2} ${x + s} ${y - s * 0.6} Q${x + s * 1.4} ${y} ${x} ${y + s} Z`, c, { s: false });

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
    P('M60 40 h24 v24 h-24 Z', '#ffffff', { sw: 1.6 }) + P('M68 43 h8 v6 h7 v8 h-7 v6 h-8 v-6 h-7 v-8 h7 Z', '#ff6b6b', { s: false });
  const desk = isoBox(60, 6, 34, 18, 44, '#ffffff', '#e6f2ee', '#cfe6df');
  const deskFront =
    faceY(24, 60, R(0, -44, 34, 8, 0, '#5cc9a7', { s: false }) + L('M0 -36 H34', '#3e9c80', 1.4) +
      G(P('M-4 -28 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8 Z', '#ff8fb8', { sw: 1.4 }), `translate(17 0) scale(${1 / 3.98 * 1.2} 1)`)) +
    faceX(94, 6, R(0, -44, 18, 8, 0, '#5cc9a7', { s: false }) + L('M0 -36 H18', '#3e9c80', 1.4));
  const monitor = R(-18, -40, 36, 26, 3, '#3a3540') + R(-14, -36, 28, 18, 1.5, '#7fd3e6', { s: false }) + paw(0, -27, 1.8, '#ffffff') + R(-3, -14, 6, 10, 1, '#9aa6b2') + R(-12, -5, 24, 5, 2, '#9aa6b2');
  // waiting bench along the left wall
  const bench = isoBox(0, 46, 6, 60, 62, '#5cc9a7', '#4fb595', '#3e9c80') + isoBox(6, 46, 14, 60, 30, '#ffffff', '#e6f2ee', '#cfe6df') +
    onFloorAt(30, [0, 1, 2].map((i) => R(7.5, 48 + i * 19.5, 11, 17.5, 3, '#ff9fb2', { sw: 1.4 })).join(''));
  // pet-food shelf under the right window
  const SH0 = 100, SW0 = 38, SD = 10, SHH = 76;
  const goods = (y: number, seed: number) => [0, 1, 2, 3, 4].map((i) => {
    const c = ['#ffd45c', '#ff9fb2', '#7fd3e6', '#9ccf8a', '#c9b3ff'][(i + seed) % 5];
    const h = 14 + ((i * 7 + seed * 3) % 9);
    return R(2 + i * 7.2, y - h, 6, h, 1.5, c, { sw: 1.3 }) + R(3.5 + i * 7.2, y - h + 4, 3, 3, 1, '#ffffff', { s: false, op: 0.8 });
  }).join('');
  const shelf = isoBox(SH0, 0, SW0, SD, SHH, '#c98f55', '#b5743f', '#a5713f') +
    faceY(SD, SH0, R(1, -SHH + 3, SW0 - 2, SHH - 6, 1, '#fff3e6', { s: false }) + [-4, -28, -52].map((y) => R(0, y - 3, SW0, 3, 0, '#b5743f', { s: false })).join('') +
      goods(-7, 0) + goods(-31, 2) + goods(-55, 4));
  const front = desk + deskFront + sprites([{ x: 74, y: 12, h: 44, svg: monitor }]) + bench + shelf;
  return room({ left: '#d9f2ea', right: '#fff3e6', floor: '#eef6f8', leftDecor: left, rightDecor: right, floorDecor: tiles('#eef6f8', '#e0eef2', 10) + R(36, 56, 48, 40, 14, '#ffe3ec', { s: false }) + R(39, 59, 42, 34, 11, 'none', { s: '#ff9fb2', sw: 1.4 }) + paw(60, 76, 5, '#ffffff') +
      [[52, 140], [60, 132], [56, 122], [64, 114], [58, 104]].map(([x, y]) => paw(x, y, 1.6, '#cfe6df')).join(''), front });
}

export const vet: SceneDef = {
  id: 'vet',
  name: 'Vet Clinic',
  mat: '#8fcfc0',
  background: vetBg,
  stickers: [
    char('vet-bear-doc', 'Bear doctor', { sp: 'bear', body: 'labcoat', hat: 'mirror', neck: 'stethoscope', held: 'kitten' }),
    char('vet-bunny-nurse', 'Bunny nurse', { sp: 'bunny', body: 'scrubs', hat: 'nurse', held: 'medkit' }),
    char('vet-cat-patient', 'Cat with a bump', { sp: 'cat', body: ['tee', '#fbd677'], face: 'bandage', pose: 'sit', eyes: 'closed' }),
    char('vet-dog-cone', 'Dog with a cone', { sp: 'dog', body: ['bandage', '#86b7d7'], neck: 'cone', eyes: 'big', mouth: 'o' }),
    char('vet-raccoon-clip', 'Raccoon vet nurse', { sp: 'raccoon', body: ['scrubs', '#848fe8'], held: 'clipboard' }),
    char('vet-panda-puppy', 'Panda with puppy', { sp: 'panda', body: 'labcoat', neck: 'stethoscope', held: 'puppy', eyes: 'happy' }),
    char('vet-sheep-wave', 'Sheep doctor', { sp: 'sheep', body: 'labcoat', face: 'glasses', neck: 'stethoscope', pose: 'wave' }),
    char('vet-pig-bottle', 'Pig with medicine', { sp: 'pig', body: ['bandage', '#fba4b2'], held: 'bottle' }),
    char('vet-mouse-scrubs', 'Mouse helper', { sp: 'mouse', body: ['scrubs', '#fba4b2'], hat: 'nurse', held: 'bone' }),
    char('vet-koala-gift', 'Koala get-well gift', { sp: 'koala', body: ['sweater', '#8bd1df'], held: 'gift', mouth: 'open' }),
    obj('vet-table', 'Exam table', prop.examTable(), [-137, -139, 275, 193], 0.9),
    obj('vet-scale', 'Pet scale', prop.petScale(), [-98, -121, 195, 180], 0.9),
    obj('vet-carrier', 'Pet carrier', prop.petCarrier(), [-102, -95, 203, 156], 0.9),
    obj('vet-xray', 'X-ray light box', prop.xRayLightBox(), [-84, -125, 167, 174], 0.9),
    obj('vet-bed', 'Pet bed', prop.petBed(), [-92, -61, 185, 77], 0.8),
    obj('vet-fishbowl', 'Fish bowl', prop.fishBowl(), [14, 18, 92, 106], 0.5),
  ],
};
