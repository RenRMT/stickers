import { char, obj } from '../animals/base';
import { fp, room, sprites, wr } from '../iso';
import { FLOOR, LEFT, RIGHT, bush, fill, pine, rock, scatter, starfield, grass, type Box } from '../objects/common';
import { C, E, G, L, P, R, rng, sparkle } from '../svg';
import { cyl, ip, line, poly, ringX, rodX, rodY, stand } from '../objects/isoprop';
import type { SceneDef } from '../types';

const tent = () => {
  const W = 17, D = 13, H = 82;
  return line([ip(-W, 0, H), ip(-W - 8, 0, 0)], '#5b6b7a', 2) + line([ip(W, 0, H), ip(W + 9, 0, 0)], '#5b6b7a', 2) +
    poly([ip(-W - 1, D + 2, 0), ip(W + 2, D + 2, 0), ip(W + 2, -D - 1, 0), ip(W, -D - 1, 0)], '#8b5a3c', { sw: 1.6 }) +
    poly([ip(-W, D, 0), ip(W, D, 0), ip(W, 0, H), ip(-W, 0, H)], '#ffb347') + line([ip(-W * 0.3, D * 0.98, 2), ip(-W * 0.3, 0.3, H - 2)], '#f0a03c', 1.6) +
    poly([ip(W, -D, 0), ip(W, D, 0), ip(W, 0, H)], '#f08a3c') +
    poly([ip(W, -5, 0), ip(W, 5, 0), ip(W, 0, 50)], '#7a4c30') + poly([ip(W, 0, 50), ip(W, 5, 0), ip(W, 9, 0)], '#ffd28a', { sw: 1.8 }) +
    line([ip(W, 0, H), ip(W, 0, H + 12)], '#5b6b7a', 2.4) + line([ip(-W, 0, H), ip(-W, 0, H + 10)], '#5b6b7a', 2.4);
};

const campfire = () => {
  const stones = Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2).map((t) => ({ t, k: Math.cos(t) + Math.sin(t) }));
  const stone = (t: number) => { const [a, b] = ip(9 * Math.cos(t), 9 * Math.sin(t)); return E(a, b - 3, 9, 6, '#a8a2b0'); };
  const flame = P('M-20 0 Q-36 -32 -16 -58 Q-14 -40 -4 -44 Q-10 -68 4 -84 Q6 -58 20 -52 Q32 -38 20 0 Z', '#ff9f43') +
    P('M-10 0 Q-18 -22 -6 -36 Q-4 -22 4 -26 Q2 -44 12 -52 Q20 -28 14 0 Z', '#ffd45c', { sw: 2 });
  return stones.filter((s) => s.k < 0).map((s) => stone(s.t)).join('') +
    rodY(-8, 8, 0, 9, 1.9, '#a5713f', '#e9c28f') + rodX(-8, 8, 0, 9, 1.9, '#8b5a3c', '#e9c28f') +
    stand(0, 0, 8, flame) + stones.filter((s) => s.k >= 0).map((s) => stone(s.t)).join('') +
    sparkle(30, -86, 5, '#ffd45c') + sparkle(-30, -70, 4, '#ffd45c');
};

const logSeat = () => {
  const r = 5.5, z = r * 4.6;
  return rodX(-20, 20, 0, z, r, '#a5713f', '#e9c28f') + poly(ringX(20, 0, z, 3.6), 'none', { s: '#c98f55', sw: 1.6 }) + poly(ringX(20, 0, z, 1.4), '#c98f55', { s: false }) +
    line([ip(-14, 3.2, z + 18), ip(-2, 3.2, z + 18)], '#8b5a3c', 1.8) + line([ip(2, 4.4, z + 10), ip(14, 4.4, z + 10)], '#8b5a3c', 1.8) +
    stand(-6, 0, z * 2 - 2, P('M0 0 Q2 -12 10 -10 Q6 -4 8 0', '#7cc96a', { sw: 1.6 }));
};

const canoe = () => {
  const xs = Array.from({ length: 25 }, (_, i) => -30 + i * 2.5);
  const w = (x: number) => 8.5 * Math.pow(Math.max(0, 1 - (x / 30) ** 2), 0.6);
  const near = xs.map((x) => ip(x, w(x), 28)), far = xs.map((x) => ip(x, -w(x), 28));
  const keel = xs.map((x) => ip(x, w(x) * 0.7, 0));
  return poly([...far, ...[...near].reverse()], '#a83f3f') +
    [-10, 10].map((x) => line([ip(x, -w(x), 27), ip(x, w(x), 27)], '#c98f55', 4)).join('') +
    line([ip(-6, -9, 26), ip(9, 8, 22)], '#c98f55', 3.4) + E(...ip(11, 10.5, 22), 9, 5, '#c98f55') +
    poly([...near, ...[...keel].reverse()], '#ff6b6b') + line(xs.slice(3, -3).map((x) => ip(x, w(x) * 0.86, 18)), '#ffffff', 3);
};

const mushroom = () =>
  R(36, 50, 28, 40, 10, '#fff3e2') + P('M6 56 Q6 10 50 10 Q94 10 94 56 Q50 64 6 56 Z', '#ff6b6b') +
  C(30, 32, 6, '#ffffff', { s: false }) + C(56, 22, 7, '#ffffff', { s: false }) + C(74, 40, 5, '#ffffff', { s: false }) +
  C(44, 70, 2.6, '#3b2f2f', { s: false }) + C(56, 70, 2.6, '#3b2f2f', { s: false }) + L('M47 76 Q50 79 53 76', '#3b2f2f', 1.6);

function campBg() {
  const r = rng(41);
  const sky = (seed: number, [x0, , x1]: Box) => {
    const w = x1 - x0;
    let ridge = `M${x0} 74`;
    for (let x = x0, i = 0; x < x1; x += 15, i++) ridge += ` L${x + 7} ${i % 2 ? 50 : 58} L${x + 15} ${66 + (i % 3) * 3}`;
    return fill('#3e4a7a', [x0, 0, x1, 100]) + R(x0, 40, w, 60, 0, '#7a6aa6', { s: false, op: 0.7 }) + R(x0, 60, w, 40, 0, '#f2a76b', { s: false, op: 0.6 }) +
      starfield(seed, x0, 0, w, 40, Math.round(w / 6)) +
      P(ridge + ` L${x1} 100 L${x0} 100 Z`, '#4a5a8a', { s: false }) +
      scatter(seed + 1, Math.round(w / 8), () => {
        const x = x0 + r() * w, h = 14 + r() * 14, y = 100;
        return P(`M${x} ${y - h - 10} L${x + 5} ${y - 6} L${x - 5} ${y - 6} Z`, '#2f5a4a', { s: false });
      }) + R(x0, 86, w, 14, 0, '#2f5a4a', { s: false });
  };
  const left = sky(2, LEFT);
  const right = sky(5, RIGHT);
  const [mx, my] = wr(84, 16);
  const moon = C(mx, my, 46, '#fff1b8', { s: false, op: 0.12 }) + C(mx, my, 30, '#fff1b8', { s: false }) + C(mx + 13, my - 8, 26, '#3e4a7a', { s: false });
  const floor = fill('#8cc56f', FLOOR) + P('M150 62 Q100 50 74 66 Q52 80 44 104 Q36 128 22 150 L38 150 Q52 128 60 108 Q70 84 90 76 Q114 66 150 74 Z', '#e9c79a', { s: false }) +
    scatter(7, 50, () => { const x = r() * 150, y = r() * 150; return L(`M${x} ${y} l-1 -2 M${x + 1} ${y} l0 -2.5 M${x + 2} ${y} l1 -2`, '#5aa84a', 1.4); }) +
    E(118, 116, 26, 20, '#5aa8c9', { sw: 2.5 }) + E(116, 114, 20, 14, '#7fc6e0', { s: false }) + L('M106 112 q3 -2 6 0 M118 120 q3 -2 6 0 M122 106 q3 -2 6 0', '#ffffff', 1.4) +
    [[18, 40, '#ff8fb8'], [70, 20, '#ffe066'], [30, 80, '#ffffff'], [84, 88, '#ff8fb8'], [120, 30, '#ffe066'], [20, 130, '#ffffff'], [130, 96, '#ffffff']].map(([x, y, c]) => C(x as number, y as number, 1.4, c as string, { sw: 1 })).join('');
  // grassy rise hugging the back walls: a curved crest and a soft sloping bank down to the meadow
  const HH = 58, BANK = 15;
  const crest: Array<[number, number]> = [[134, -4], [126, 8], [110, 19], [90, 24], [68, 23], [50, 29], [36, 41], [29, 58], [25, 77], [18, 94], [8, 104], [-4, 110]];
  const smooth = (pts: Array<[number, number]>, k = 6) => {
    const out: Array<[number, number]> = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let j = 0; j < k; j++) {
        const t = j / k, t2 = t * t, t3 = t2 * t;
        const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  };
  const topLine = smooth(crest);
  const rb = rng(17);
  const footLine = topLine.map(([x, y], i) => {
    const [ax, ay] = topLine[Math.max(0, i - 1)], [bx, by] = topLine[Math.min(topLine.length - 1, i + 1)];
    let nx = by - ay, ny = -(bx - ax);
    const len = Math.hypot(nx, ny) || 1;
    if (nx + ny < 0) { nx = -nx; ny = -ny; }
    const o = BANK + Math.sin(i * 0.7) * 2.5 + rb() * 1.5;
    return [x + (nx / len) * o, y + (ny / len) * o] as [number, number];
  });
  const pt = (p: [number, number], h = 0) => fp(p[0], p[1], h).map((v) => v.toFixed(1)).join(' ');
  const bankPath = `M${topLine.map((p) => pt(p, HH)).join(' L')} L${[...footLine].reverse().map((p) => pt(p)).join(' L')} Z`;
  const plateau = `M${pt([0, 0], HH)} L${pt([150, 0], HH)} L${topLine.map((p) => pt(p, HH)).join(' L')} L${pt([0, 150], HH)} Z`;
  const lerp = (i: number, t: number) => {
    const [ax, ay] = fp(topLine[i][0], topLine[i][1], HH), [bx, by] = fp(footLine[i][0], footLine[i][1]);
    return [ax + (bx - ax) * t, ay + (by - ay) * t] as [number, number];
  };
  const tufts = topLine.map((_, i) => i).filter((i) => i % 3 === 1).map((i) => {
    const [x, y] = lerp(i, 0.35 + rb() * 0.4);
    return L(`M${x - 5} ${y} l-2 -8 M${x} ${y} l0 -10 M${x + 5} ${y} l3 -8`, '#5aa84a', 2);
  }).join('');
  const stones = [0.2, 0.48, 0.76].map((t, k) => { const [x, y] = lerp(19 + k, t); return E(x, y, 15, 6.5, '#b9b3c0', { sw: 2 }) + E(x - 3, y - 1.5, 7, 2.4, '#d6d1dc', { s: false }); }).join('');
  const rise =
    P(bankPath, '#6aa852', { s: false }) +
    P(`M${topLine.map((p) => pt(p, HH)).join(' L')} L${[...topLine.keys()].reverse().map((i) => lerp(i, 0.45).map((v) => v.toFixed(1)).join(' ')).join(' L')} Z`, '#7dbb62', { s: false }) +
    P(`M${footLine.map((p) => pt(p)).join(' L')}`, 'none', { s: '#6fa856', sw: 6, op: 0.45 }) +
    P(plateau, '#8cc56f', { s: false }) +
    P(`M${topLine.map((p) => pt(p, HH)).join(' L')}`, 'none', { s: '#a6d98a', sw: 5 }) + P(`M${topLine.map((p) => pt(p, HH)).join(' L')}`, 'none', { s: '#5d9a48', sw: 2 }) +
    tufts + stones +
    G(rock(34, '#a8a2b0'), `translate(${lerp(40, 0.6).map((v) => v.toFixed(1)).join(' ')})`) +
    G(rock(26, '#b9b3c0'), `translate(${lerp(60, 0.5).map((v) => v.toFixed(1)).join(' ')})`);
  const top = (x: number, y: number) => ({ x, y, h: HH });
  const front = rise + sprites([
    { ...top(8, 20), svg: pine(220, '#3f8a64') },
    { ...top(20, 6), svg: pine(180, '#4f9a74') },
    { ...top(8, 54), svg: pine(160, '#4f9a74') },
    { ...top(46, 8), svg: pine(150, '#3f8a64') },
    { ...top(64, 10), svg: bush(28) },
    { ...top(12, 84), svg: bush(24, '#6fb85e') },
    { x: 52, y: 52, svg: rock(40) },
    { x: 74, y: 44, svg: grass() },
    { x: 6, y: 118, svg: pine(190, '#3f8a64') },
    { x: 8, y: 140, svg: bush(22) },
    { ...top(108, 8), svg: pine(200, '#4f9a74') },
    { x: 136, y: 8, svg: pine(150, '#3f8a64') },
    { ...top(94, 12), svg: rock(30, '#b9b3c0') },
  ]);
  return room({ outdoor: true, mat: '#5f8f5a', left: '#3e4a7a', right: '#3e4a7a', floor: '#8cc56f', leftDecor: left, rightDecor: right, back: moon, floorDecor: floor, front });
}

export const camp: SceneDef = {
  id: 'camp',
  name: 'Forest Campsite',
  mat: '#5f8f5a',
  background: campBg,
  stickers: [
    char('camp-bear-lantern', 'Bear with lantern', { sp: 'bear', body: 'flannel', hat: 'beanie', held: 'lantern' }),
    char('camp-fox-mallow', 'Fox toasting marshmallows', { sp: 'fox', body: 'scout', hat: 'scout', held: 'stick', eyes: 'happy' }),
    char('camp-bunny-guitar', 'Bunny guitarist', { sp: 'bunny', body: ['sweater', '#fba4b2'], held: 'guitar', eyes: 'happy', mouth: 'open' }),
    char('camp-raccoon-rod', 'Raccoon fishing', { sp: 'raccoon', body: ['flannel', '#668fc8'], hat: 'straw', held: 'rod' }),
    char('camp-panda-map', 'Panda scout', { sp: 'panda', body: 'scout', hat: 'scout', held: 'map' }),
    char('camp-sheep-sleep', 'Sleepy sheep', { sp: 'sheep', body: ['hoodie', '#cab4fd'], pose: 'sleep' }),
    char('camp-frog-bino', 'Frog birdwatcher', { sp: 'frog', body: 'scout', held: 'binoculars' }),
    char('camp-dog-cocoa', 'Dog with cocoa', { sp: 'dog', body: ['hoodie', '#f9b886'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    char('camp-mouse-torch', 'Mouse with flashlight', { sp: 'mouse', body: ['flannel', '#84c670'], hat: 'beanieRed', held: 'flashlight' }),
    char('camp-hedgehog-book', 'Hedgehog storyteller', { sp: 'hedgehog', body: ['sweater', '#86b7d7'], held: 'book', mouth: 'open' }),
    obj('camp-tent', 'Tent', tent(), [-120, -200, 240, 240], 1.0),
    obj('camp-fire', 'Campfire', campfire(), [-120, -200, 240, 240], 0.8),
    obj('camp-log', 'Log seat', logSeat(), [-120, -200, 240, 240], 0.9),
    obj('camp-canoe', 'Canoe', canoe(), [-120, -200, 240, 240], 0.9),
    obj('camp-pine', 'Pine tree', `<g transform="translate(60 180)">${pine(170, '#4f9a74')}</g>`, [0, 0, 120, 184], 0.8),
    obj('camp-mushroom', 'Mushroom friend', mushroom(), [2, 6, 96, 88], 0.4),
  ],
};
