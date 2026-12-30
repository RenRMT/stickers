import { char, obj } from '../animals/base';
import { faceX, faceY, fp, isoBox, onFloorAt, room, stairs, wl, wr } from '../iso';
import { planks } from '../objects/common';
import { C, E, G, L, P, R, star } from '../svg';
import * as prop from '../objects/props/pirate';
import type { SceneDef } from '../types';

// Deck of a ship: the keel runs along the left wall (floor y), the right wall is the front of the
// raised stern castle and the left wall is the starboard rail. The mast stands mid-deck with its
// yards parallel to the stern, so the sails are drawn on a faceY plane.
const MAST_X = 62, MAST_Y = 82;

function pirateBg() {
  const sky = (x0: number, x1: number) =>
    R(x0, 0, x1 - x0, 46, 0, '#bfe6ff', { s: false }) + R(x0, 30, x1 - x0, 16, 0, '#d8f0ff', { s: false });
  const sea = (x0: number, x1: number) =>
    R(x0, 46, x1 - x0, 30, 0, '#4f9fd6', { s: false }) + R(x0, 46, x1 - x0, 3, 0, '#7fc0e6', { s: false });
  /** Ship's rail along a wall: cap, balusters with sea showing between, solid bulwark below. */
  const rail = (x0: number, x1: number, ports: number[]) =>
    R(x0, 74, x1 - x0, 26, 0, '#a8693a', { s: false }) + L(`M${x0} 81 H${x1} M${x0} 88 H${x1} M${x0} 95 H${x1}`, '#8b5a3c', 1.3) +
    Array.from({ length: Math.ceil((x1 - x0) / 6) }, (_, i) => R(x0 + i * 6 + 1.5, 62, 3, 12, 1.2, '#d9a066', { sw: 1.2 })).join('') +
    R(x0, 58, x1 - x0, 4.5, 1, '#8b5a3c', { sw: 1.6 }) + R(x0, 73, x1 - x0, 2.5, 0, '#6e4428', { s: false }) +
    ports.map((x) => R(x, 79, 14, 13, 1.5, '#3a2a22', { sw: 1.6 }) + R(x - 1.5, 77.5, 17, 16, 2, 'none', { s: '#6e4428', sw: 2.4 }) + C(x + 7, 85.5, 3.2, '#4a4552', { sw: 1.2 })).join('');

  const seaWaves = L('M-40 54 q3 -2 6 0 M-14 60 q3 -2 6 0 M8 52 q3 -2 6 0 M34 64 q3 -2 6 0 M58 54 q3 -2 6 0 M80 62 q3 -2 6 0 M-30 68 q3 -2 6 0 M20 70 q3 -2 6 0', '#ffffff', 1.4);
  const island = G(P('M-30 46 Q-22 39 -12 40 Q-4 39 2 46 Z', '#e9c79a', { sw: 1.2 }) + P('M-18 40 Q-17 31 -14 26', 'none', { s: '#a5713f', sw: 2 }) +
    P('M-14 26 q-6 -1 -9 3 M-14 26 q5 -3 9 0 M-14 26 q-2 -5 -6 -6 M-14 26 q3 -5 7 -5', 'none', { s: '#4f9a74', sw: 1.8 }), 'translate(40 0)');
  const boat = P('M74 44 L86 44 L83 47 L77 47 Z', '#8b5a3c', { sw: 1 }) + P('M80 43 L80 32 L86 42 Z', '#ffffff', { sw: 1 });
  const left = sky(-50, 100) + sea(-50, 100) + seaWaves + island + boat + rail(-50, 100, [-30, 30]);

  // right wall is the open stern: sea behind a low rail that stands on the quarterdeck
  const right = sky(0, 150) + sea(0, 150) + L('M10 54 q3 -2 6 0 M46 60 q3 -2 6 0 M92 52 q3 -2 6 0 M128 62 q3 -2 6 0', '#ffffff', 1.4) +
    Array.from({ length: 25 }, (_, i) => R(i * 6 + 1.5, 62, 3, 14, 1.2, '#d9a066', { sw: 1.2 })).join('') + R(0, 58, 150, 4.5, 1, '#8b5a3c', { sw: 1.6 });

  // screen-space sky details (circles would skew if drawn on a wall)
  const [sunX, sunY] = wl(-28, 12);
  const gull = (x: number, y: number, s = 1) => L(`M${x - 9 * s} ${y} q${4.5 * s} ${-6 * s} ${9 * s} 0 q${4.5 * s} ${-6 * s} ${9 * s} 0`, '#3b2f2f', 2);
  const cloud = (x: number, y: number, s = 1) => E(x, y, 34 * s, 12 * s, '#ffffff', { s: false }) + E(x - 12 * s, y - 8 * s, 16 * s, 12 * s, '#ffffff', { s: false }) + E(x + 12 * s, y - 10 * s, 20 * s, 14 * s, '#ffffff', { s: false });
  const back = C(sunX, sunY, 30, '#fff1b8', { s: false }) + C(sunX, sunY, 22, '#ffe58a', { s: false }) +
    cloud(...wl(8, 14), 1.1) + cloud(...wl(-44, 26), 0.7) + cloud(...wr(70, 14), 1) + cloud(...wr(130, 22), 0.7) +
    gull(...wl(-12, 30)) + gull(...wl(-4, 26), 0.7) + gull(...wr(40, 20), 0.8);

  // raised quarterdeck along the stern; its front face is the captain's cabin
  const QD = 38, QH = 110, SX = 118, SW = 24;
  const lattice = (x: number) =>
    R(x, -92, 18, 46, 2, '#ffe9a3', { sw: 1.8 }) + L(`M${x + 6} -92 V-46 M${x + 12} -92 V-46 M${x} -77 H${x + 18} M${x} -61 H${x + 18}`, '#8b5a3c', 1.2) +
    R(x - 1, -95, 20, 52, 2, 'none', { s: '#ffd45c', sw: 2.4 }) + R(x - 2, -44, 22, 5, 1, '#6e4428', { sw: 1.2 });
  const lantern = (x: number) => L(`M${x} -100 V-94`, '#3b2f2f', 1.2) + R(x - 1.6, -94, 3.2, 16, 1, '#ffe066', { sw: 1.3 }) + R(x - 2, -96, 4, 3, 1, '#5b6b7a', { sw: 1 });
  const cabin = faceY(QD, 0,
    [-16, -32, -48, -64, -80, -96].map((y) => L(`M0 ${y} H150`, '#8b5a3c', 1.3)).join('') + R(0, -8, 150, 8, 0, '#6e4428', { s: false }) +
    lattice(20) + lattice(62) +
    G(P('M58 0 L58 -74 Q58 -94 67 -94 Q76 -94 76 -74 L76 0 Z', '#6e4428', { sw: 2 }) + L('M62.5 0 V-80 M67 0 V-88 M71.5 0 V-80', '#5c3820', 1.2) + C(73, -40, 1.6, '#ffd45c', { sw: 0.8 }) +
      P('M56 -74 Q56 -98 67 -98 Q78 -98 78 -74', 'none', { s: '#ffd45c', sw: 2.4 }), 'translate(28 0)') + lantern(80) + lantern(108) +
    // deck rail along the quarterdeck edge, open where the stairs arrive
    Array.from({ length: 30 }, (_, i) => i * 5 + 1).filter((u) => u < SX - 2 || u > SX + SW).map((u) => R(u, -QH - 34, 2, 34, 0.8, '#d9a066', { sw: 1.2 })).join('') +
    R(0, -QH - 38, SX - 1, 5, 1, '#8b5a3c', { sw: 1.6 }) + R(SX + SW, -QH - 38, 150 - SX - SW, 5, 1, '#8b5a3c', { sw: 1.6 }) +
    R(SX - 2, -QH - 46, 2.4, 46, 0.8, '#8b5a3c', { sw: 1.4 }) + R(SX + SW - 0.4, -QH - 46, 2.4, 46, 0.8, '#8b5a3c', { sw: 1.4 }));
  const helm = faceY(18, 74,
    R(-1.6, -QH - 58, 3.2, 58, 1, '#8b5a3c', { sw: 1.6 }) + R(-4, -QH - 6, 8, 6, 1, '#6e4428', { sw: 1.4 }) +
    Array.from({ length: 8 }, (_, i) => {
      const t = (i * Math.PI) / 4;
      return L(`M0 ${-QH - 78} L${(Math.cos(t) * 9.6).toFixed(2)} ${(-QH - 78 + Math.sin(t) * 44).toFixed(2)}`, '#8b5a3c', 3);
    }).join('') +
    E(0, -QH - 78, 7.4, 34, 'none', { s: '#3b2f2f', sw: 7 }) + E(0, -QH - 78, 7.4, 34, 'none', { s: '#b5743f', sw: 4 }) + E(0, -QH - 78, 1.8, 8, '#ffd45c', { sw: 1.4 }));
  const quarterdeck =
    isoBox(0, 0, 150, QD, QH, '#d9a066', '#b5743f', '#a8693a') + onFloorAt(QH, planks('#d9a066', 8, 'y', 7, [0, 0, 150, QD])) +
    cabin + helm +
    stairs(SX, QD, SW, 30, QH, 7, '-y', '#d9a066', '#b5743f', '#a8693a') +
    faceX(SX + SW, QD, L(`M30 -40 L0 ${-QH - 40}`, '#8b5a3c', 3) + [8, 16, 24].map((u) => L(`M${u} ${-40 - (QH * (30 - u)) / 30} V${-(QH * Math.ceil(((30 - u) / 30) * 7)) / 7}`, '#8b5a3c', 2)).join('') + L(`M30 -40 V0`, '#8b5a3c', 3));

  // deck furniture
  const hatch = isoBox(84, 48, 28, 24, 12, '#a8693a', '#8b5a3c', '#7a4c30') +
    onFloorAt(12, Array.from({ length: 5 }, (_, i) => L(`M${88 + i * 5} 51 V69 M87 ${52 + i * 4} H109`, '#5c3820', 1.6)).join(''));
  // round mast step where the mast sticker can stand
  const [mx, my] = fp(MAST_X, MAST_Y);
  const step = E(mx, my, 24, 11, '#8b5a3c', { sw: 2 }) + E(mx, my - 3, 15, 7, '#a8693a', { sw: 1.6 });
  const front = quarterdeck + hatch + step;
  return room({
    outdoor: true, left: '#bfe6ff', right: '#bfe6ff', floor: '#d9a066',
    leftDecor: left, rightDecor: right, back,
    floorDecor: planks('#d9a066', 8, 'y', 5) + [[30, 30], [110, 70], [60, 130]].map(([x, y]) => C(x, y, 1, '#8b5a3c', { s: false, op: 0.5 })).join(''),
    front,
  });
}

export const pirate: SceneDef = {
  id: 'pirate',
  name: 'Pirate Ship',
  mat: '#4f7fbf',
  background: pirateBg,
  stickers: [
    char('pir-bear-captain', 'Bear captain', { sp: 'bear', body: ['coat', '#435b91'], hat: 'tricorn', held: 'telescope' }),
    char('pir-tiger-sword', 'Tiger swashbuckler', { sp: 'tiger', body: ['stripes', '#cb5a61'], hat: 'bandana', held: 'sword', mouth: 'open' }),
    char('pir-raccoon-map', 'Raccoon navigator', { sp: 'raccoon', body: ['stripes', '#5980b3'], face: 'eyepatch', held: 'map' }),
    char('pir-cat-coins', 'Cat with treasure', { sp: 'cat', body: ['vest', '#cb5a61'], hat: 'bandana', held: 'coins', eyes: 'happy' }),
    char('pir-penguin-wave', 'Penguin first mate', { sp: 'penguin', body: ['uniform', '#303b54'], hat: 'captain', pose: 'point' }),
    char('pir-mouse-flag', 'Mouse lookout', { sp: 'mouse', body: ['stripes', '#cb5a61'], held: 'flag' }),
    char('pir-fox-compass', 'Fox with compass', { sp: 'fox', body: ['vest', '#5c3e2e'], hat: 'tricorn', held: 'compass' }),
    char('pir-bunny-rod', 'Bunny fishing', { sp: 'bunny', body: ['stripes', '#6bc5a5'], hat: 'straw', held: 'rod' }),
    char('pir-dog-bino', 'Dog on watch', { sp: 'dog', body: ['stripes', '#5980b3'], hat: 'bandana', held: 'binoculars' }),
    char('pir-otter-fish', 'Otter cook', { sp: 'otter', body: ['apron', '#fff8ee'], hat: 'bandana', held: 'fish', eyes: 'happy' }),
    obj('pir-chest', 'Treasure chest', prop.treasureChest(), [-106, -122, 211, 185], 0.9),
    obj('pir-wheel', "Ship's wheel", prop.shipsWheel(), [-4, -4, 147, 147], 0.6),
    obj('pir-barrel', 'Barrel', prop.barrel(), [-42, -79, 84, 97], 0.9),
    obj('pir-cannon', 'Cannon', prop.cannon(), [-85, -97, 194, 147], 0.9),
    obj('pir-parrot', 'Parrot', prop.parrot(), [8, 4, 104, 148], 0.55),
    obj('pir-anchor', 'Anchor', prop.anchor(), [2, 1, 116, 135], 0.55),
    obj('pir-mast', 'Mast and sails', prop.mastAndSails(), [-217, -779, 434, 785], 1.0),
    obj('pir-rope', 'Coil of rope', prop.coilOfRope(), [-36, -32, 88, 48], 0.9),
    obj('pir-lantern', 'Lantern', prop.lantern(), [-26, -65, 53, 82], 1.4),
  ],
};
