import { char, obj } from '../animals/base';
import { CX, TOPY, faceX, isoBox, onFloorAt, room, sprites, stairs } from '../iso';
import { LEFT, RIGHT, fill, picture, planks, windowFrame, type Box } from '../objects/common';
import { C, E, L, P, R, sparkle, star } from '../svg';
import * as prop from '../objects/props/haunted';
import type { SceneDef } from '../types';

const spiderWeb = () =>
  [0, 22.5, 45, 67.5, 90].map((a) => L(`M0 0 L${Math.cos((a * Math.PI) / 180) * 100} ${Math.sin((a * Math.PI) / 180) * 100}`, '#ffffff', 1.4)).join('') +
  [30, 55, 80].map((r) => L([0, 22.5, 45, 67.5, 90].map((a, i) => `${i ? 'L' : 'M'}${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r}`).join(' '), '#ffffff', 1.2)).join('') +
  L('M60 60 V90', '#ffffff', 1) + C(60, 96, 7, '#3a3540', { sw: 1.4 }) + C(57.6, 95, 1.4, '#ffffff', { s: false }) + C(62.4, 95, 1.4, '#ffffff', { s: false });

function hauntedBg() {
  const paper = (bg: string, c: string, [x0, , x1]: Box) =>
    fill(bg, [x0, 0, x1, 100]) + Array.from({ length: Math.round((x1 - x0) / 10) }, (_, i) => R(x0 + i * 10 + 4, 0, 2, 82, 0, c, { s: false })).join('') +
    R(x0, 80, x1 - x0, 20, 0, '#3e2c52', { s: false }) + L(`M${x0} 80 H${x1}`, '#2b1f3a', 2.5);
  const left = paper('#4a3566', '#55407a', LEFT) +
    picture(-40, 22, 22, 28, E(-29, 34, 6, 7, '#c9e6b9', { s: false }) + P('M-38 50 Q-29 40 -20 50 Z', '#5aa84a', { s: false }) + C(-31, 33, 0.9, '#3b2f2f', { s: false }) + C(-27, 33, 0.9, '#3b2f2f', { s: false }), '#c9a46a') +
    windowFrame(14, 16, 32, 44, '#3e2c52', '#26304f') + C(34, 28, 6, '#fff1b8', { s: false }) + C(32, 26, 5, '#26304f', { s: false, op: 0 }) +
    P('M18 44 l4 -3 l4 3 l-4 -1 Z M38 50 l3 -2 l3 2 l-3 -1 Z', '#1f1a2e', { s: false }) + sparkle(20, 22, 1.6, '#ffffff') +
    picture(60, 18, 26, 32, E(73, 32, 7, 8, '#b9aadb', { s: false }) + P('M64 50 Q73 38 82 50 Z', '#7a5aa6', { s: false }) + C(70, 31, 1, '#3b2f2f', { s: false }) + C(76, 31, 1, '#3b2f2f', { s: false }), '#c9a46a');
  const right = paper('#3e2c52', '#4a3566', RIGHT) +
    windowFrame(104, 16, 30, 44, '#3e2c52', '#26304f') + sparkle(112, 24, 1.6, '#ffffff') + sparkle(126, 40, 1.2, '#ffffff') + P('M114 34 l4 -3 l4 3 l-4 -1 Z', '#1f1a2e', { s: false }) +
    R(30, 46, 46, 34, 2, '#5c4a4a', { sw: 2 }) + R(26, 42, 54, 6, 2, '#7a6262', { sw: 1.6 }) + R(38, 56, 30, 24, 10, '#1f1a2e', { sw: 1.6 }) +
    P('M44 80 Q46 64 52 70 Q54 58 58 70 Q62 62 64 80 Z', '#ffb347', { s: false }) + P('M48 80 Q50 70 54 74 Q56 66 60 80 Z', '#ffe066', { s: false }) +
    R(36, 34, 6, 8, 1, '#fff8ee', { sw: 1 }) + E(39, 32, 1.2, 2, '#ffb347', { s: false }) + R(64, 36, 6, 6, 1, '#fff8ee', { sw: 1 }) + E(67, 34, 1.2, 2, '#ffb347', { s: false }) +
    picture(10, 14, 14, 18, star(17, 23, 4, '#ffe066', { s: false }), '#c9a46a') + picture(82, 14, 12, 16, C(88, 22, 3, '#7ff0b8', { s: false }), '#c9a46a');
  const clock =
    R(-22, -36, 44, 36, 3, '#4a3838') + R(-16, -122, 32, 88, 3, '#5c4a4a') + R(-10, -114, 20, 70, 9, '#26304f', { sw: 2 }) +
    L('M0 -112 V-62', '#c9a46a', 2) + C(0, -60, 7, '#ffd45c', { sw: 1.6 }) +
    R(-24, -176, 48, 56, 5, '#4a3838') + P('M-24 -170 Q0 -196 24 -170 Z', '#5c4a4a') + C(0, -148, 17, '#fff8ee', { sw: 2 }) +
    L('M0 -148 V-160 M0 -148 L8 -144', '#3b2f2f', 2.4) + [0, 90, 180, 270].map((a) => C(Math.cos((a * Math.PI) / 180) * 12, -148 + Math.sin((a * Math.PI) / 180) * 12, 1.4, '#3b2f2f', { s: false })).join('') +
    E(-14, -186, 8, 3, '#2b1f3a', { op: 0.4, s: false });
  // grand staircase up the left wall to a landing in the back corner
  const LW = 24, LD = 34, LH = 140, SW = 22, SL = 80, SN = 10;
  const banister = (pts: Array<[number, number]>, posts: number[]) =>
    L(`M${pts.map(([u, h]) => `${u} ${-h - 40}`).join(' L')}`, '#2b1f3a', 5) + L(`M${pts.map(([u, h]) => `${u} ${-h - 40}`).join(' L')}`, '#7a5240', 3) +
    posts.map((u) => {
      const [u0, h0] = pts[0], [u1, h1] = pts[pts.length - 1];
      const h = h0 + ((h1 - h0) * (u - u0)) / (u1 - u0);
      return L(`M${u} ${-h - 40} V${-h}`, '#7a5240', 2);
    }).join('');
  const underDoor =
    R(9, -82, 16, 82, 2, '#2b1f3a', { sw: 2 }) + R(10.5, -78, 13, 78, 1.5, '#1a1424', { s: false }) +
    E(15, -40, 1.1, 4, '#ffe066', { s: false }) + E(19, -40, 1.1, 4, '#ffe066', { s: false }) + R(8, -86, 18, 5, 1.5, '#5c4a4a', { sw: 1.4 });
  const staircase =
    isoBox(0, 0, LW, LD, LH, '#6b4f45', '#5c4a4a', '#4a3838') + onFloorAt(LH, planks('#6b4f45', 6, 'y', 4, [0, 0, LW, LD])) +
    faceX(LW, 0, underDoor + banister([[0, LH], [LD, LH]], [4, 10, 16, 22, 28])) +
    stairs(0, LD, SW, SL, LH, SN, '-y', '#7a3e5c', '#5c4a4a', '#4a3838') +
    faceX(SW, LD, banister([[0, LH], [SL, LH / SN]], [8, 16, 24, 32, 40, 48, 56, 64, 72]) +
      R(SL - 2, -LH / SN - 52, 4, 52, 1, '#7a5240', { sw: 1.6 }) + R(SL - 3, -LH / SN - 58, 6, 7, 2, '#c9a46a', { sw: 1.4 }) +
      R(-2, -LH - 52, 4, 52, 1, '#7a5240', { sw: 1.6 }) + R(-3, -LH - 58, 6, 7, 2, '#c9a46a', { sw: 1.4 }));
  const front = staircase + sprites([
    { x: 92, y: 5, svg: clock },
  ]);
  return room({
    left: '#4a3566', right: '#3e2c52', floor: '#6b4f45',
    leftDecor: left, rightDecor: right,
    floorDecor: planks('#6b4f45', 8, 'y', 13) + E(66, 66, 26, 22, '#7a3e5c', { s: false }) + E(66, 66, 22, 18, 'none', { s: '#ffd45c', sw: 1.5 }),
    back: `<g transform="translate(${CX} ${TOPY}) scale(0.8)">${spiderWeb()}</g>`,
    front,
  });
}

export const haunted: SceneDef = {
  id: 'haunted',
  name: 'Haunted House',
  mat: '#5b3f7a',
  background: hauntedBg,
  stickers: [
    char('hh-cat-witch', 'Witch cat', { sp: 'blackcat', body: 'robe', hat: 'witch', held: 'broom' }),
    char('hh-bear-vampire', 'Vampire bear', { sp: 'brownbear', body: 'cape', pose: 'raise', legs: 'walk', mouth: 'open' }),
    char('hh-bunny-pumpkin', 'Pumpkin bunny', { sp: 'bunny', body: 'pumpkin', held: 'candy', eyes: 'happy' }),
    char('hh-fox-wizard', 'Fox wizard', { sp: 'fox', body: ['robe', '#435b91'], hat: 'witch', held: 'wand' }),
    char('hh-raccoon-torch', 'Raccoon explorer', { sp: 'raccoon', body: ['hoodie', '#6bc5a5'], held: 'flashlight', mouth: 'o' }),
    char('hh-panda-mummy', 'Mummy panda', { sp: 'panda', body: 'mummy', face: 'bandage', pose: 'raise', legs: 'walk', mouth: 'o' }),
    char('hh-mouse-lantern', 'Mouse with lantern', { sp: 'mouse', body: 'cape', held: 'lantern' }),
    char('hh-frog-potion', 'Frog with potion', { sp: 'frog', body: ['robe', '#62a550'], hat: 'witch', held: 'potion', eyes: 'happy' }),
    char('hh-dog-skull', 'Skeleton costume dog', { sp: 'dog', body: 'mummy', held: 'skull', mouth: 'open' }),
    char('hh-sheep-candy', 'Sheep trick-or-treater', { sp: 'sheep', body: 'pumpkin', hat: 'ears', held: 'candy' }),
    obj('hh-ghost', 'Friendly ghost', prop.friendlyGhost(), [2, 6, 116, 120], 0.6),
    obj('hh-pumpkin', "Jack-o'-lantern", prop.jackOLantern(), [1, 10, 118, 101], 0.45),
    obj('hh-cauldron', 'Cauldron', prop.cauldron(), [-60, -132, 120, 142], 0.6),
    obj('hh-candles', 'Candelabra', prop.candelabra(), [2, 4, 116, 161], 0.5),
    obj('hh-bat', 'Bat', prop.bat(), [-2, 8, 124, 60], 0.45),
    obj('hh-web', 'Spider web', prop.spiderWeb(), [-6, -6, 108, 119], 0.6),
  ],
};
