// The town of "My world": an island with one landmark per scene.

import { C, E, G, L, OUT, P, R, scallop, shade, star } from './svg';
import { bush, grass, pine, rock } from './objects/common';
import { blkC, cyl, ip, onL, poly, stand, type Pt } from './objects/isoprop';
import { partyCake } from './objects/props/bakery';
import { campfire, tent } from './objects/props/camp';
import { discoBall, drumKit } from './objects/props/concert';
import { sunflower } from './objects/props/garden';
import { friendlyGhost } from './objects/props/haunted';
import { dinoSkeleton } from './objects/props/museum';
import { mastAndSails } from './objects/props/pirate';
import { steamEngine } from './objects/props/train';
import { coral, miniSubmarine } from './objects/props/underwater';

export const MAP_W = 1000, MAP_H = 1040;

export interface Spot {
  /** short name under the landmark */
  label: string;
  /** middle of the landmark's base */
  x: number;
  y: number;
  art: () => string;
}

const NO = { s: false } as const;
const put = (x: number, y: number, s: number, svg: string) => G(svg, `translate(${x} ${y}) scale(${s})`);
/** Rectangle on a right-facing plane x = X. */
const onR = (X: number, y0: number, y1: number, z0: number, z1: number, fill: string, sw = 2) =>
  poly([ip(X, y0, z0), ip(X, y1, z0), ip(X, y1, z1), ip(X, y0, z1)], fill, { sw });

/** Hipped roof over a w x d footprint, sticking out by 1.5 units. */
function roof(w: number, d: number, z: number, h: number, c: string) {
  const x = w / 2 + 1.5, y = d / 2 + 1.5, top = ip(0, 0, z + h);
  return poly([ip(-x, y, z), ip(x, y, z), top], c) + poly([ip(x, y, z), ip(x, -y, z), top], shade(c, -0.14));
}
/** Little house: walls, roof, a door and two windows. */
function house(w: number, h: number, wall: string, top: string, doorC = '#a9714b', glass = '#bfe6ff') {
  const e = w / 2;
  return blkC(0, 0, w, w, h, wall) + onL(e, -e * 0.62, -e * 0.08, 0, h * 0.6, doorC, { sw: 2 }) + onL(e, e * 0.22, e * 0.74, h * 0.32, h * 0.68, glass, { sw: 2 }) +
    onR(e, -e * 0.3, e * 0.3, h * 0.32, h * 0.68, glass) + roof(w, w, h, h * 0.75, top);
}
const sign = (x: number, y: number, inner: string) => C(x, y, 17, '#fff8ec', { sw: 2.5 }) + G(inner, `translate(${x} ${y})`);

/** Landmarks by scene id. A new scene needs a spot here. */
export const SPOTS: Record<string, Spot> = {
  myroom: {
    label: 'My room', x: 190, y: 890,
    art: () => house(17, 56, '#fff1c9', '#ee7773') + sign(0, -70, P('M0 9 Q-13 0 -7 -7 Q-2 -10 0 -4 Q2 -10 7 -7 Q13 0 0 9 Z', '#ee7773', NO)),
  },
  garden: {
    label: 'My garden', x: 430, y: 900,
    art: () => blkC(0, 0, 17, 17, 8, '#c98f55') + put(-16, 0, 0.3, bush(60)) + dots3() +
      G(blkC(0, 0, 16, 16, 50, '#d8f3ee', '#d8f3ee', '#bfe6e0', 8) + roof(16, 16, 58, 32, '#c6ece4'), undefined, 'opacity="0.78"') +
      [-4, 0, 4].map((k) => onLine(k)).join('') + put(48, -46, 0.42, sunflower()),
  },
  bakery: {
    label: 'My bakery', x: 670, y: 890,
    art: () => house(17, 58, '#ffd9e0', '#c98f63') + awning() + put(0, -104, 0.42, partyCake()),
  },
  train: {
    label: 'My station', x: 830, y: 690,
    art: () => blkC(0, -5, 32, 12, 48, '#f6d9b0') + [-11, 0, 11].map((x) => onL(1, x - 3, x + 3, 0, 30, '#8a5a44', { sw: 2 })).join('') + roof2(32, 12, 48, 30, '#5b7fb5') +
      sign(0, -78, L('M0 -9 V0 L6 4', OUT, 3)) + put(-14, 26, 0.42, steamEngine()),
  },
  vet: {
    label: 'My vet', x: 590, y: 690,
    art: () => house(17, 58, '#ffffff', '#6bc5b2', '#8fcfc0') + sign(0, -76, P('M-4 -11 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7 Z', '#ee7773', NO)),
  },
  museum: {
    label: 'My museum', x: 350, y: 690,
    art: () => blkC(0, 0, 26, 18, 8, '#e9e2d4') + blkC(0, -1, 22, 14, 52, '#f6f0e2', undefined, undefined, 8) +
      [-9, -3, 3, 9].map((x) => cyl(x, 7.5, 1.1, 8, 48, '#fffaf0')).join('') + onL(6, -1.9, 1.9, 8, 40, '#8a6a50', { sw: 1.6 }) +
      blkC(0, 0, 26, 18, 9, '#e9e2d4', undefined, undefined, 60) + put(0, -76, 0.34, dinoSkeleton()),
  },
  camp: {
    label: 'My camp', x: 150, y: 580,
    art: () => put(-62, -26, 0.8, pine(170)) + put(58, -34, 0.72, pine(170, '#3f8a64')) + put(-4, -6, 0.52, tent()) + put(48, 14, 0.34, campfire()),
  },
  concert: {
    label: 'My concert', x: 380, y: 470,
    art: () => blkC(0, 0, 26, 18, 16, '#6c5a9e') + poly([ip(-13, -9, 16), ip(13, -9, 16), ip(13, -9, 110), ip(-13, -9, 110)], '#4b3d78') +
      stand(0, -9, 92, G(star(-22, 6, 9, '#fbd677', NO) + star(24, 30, 9, '#f797b6', NO), '')) + put(-4, -20, 0.42, drumKit()) + put(-28, -150, 0.42, discoBall()) +
      poly([ip(-13, -9, 104), ip(13, -9, 104), ip(13, -9, 112), ip(-13, -9, 112)], '#c9ccd6'),
  },
  pirate: {
    label: 'My pirate ship', x: 690, y: 474,
    art: () => put(-4, -30, 0.17, mastAndSails()) + P('M-78 -44 Q-60 -36 -40 -34 H40 Q62 -38 82 -58 Q80 -4 44 12 H-36 Q-72 0 -78 -44 Z', '#b5743f') +
      L('M-72 -22 Q0 -10 76 -30 M-60 -4 Q0 6 62 -8', '#8a5230', 2.5) + C(-24, -6, 6, '#fbd677', { sw: 2 }) + C(4, -5, 6, '#fbd677', { sw: 2 }) + C(32, -8, 6, '#fbd677', { sw: 2 }) +
      L('M-92 14 q12 -9 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0', '#ffffff', 4),
  },
  underwater: {
    label: 'My sea lab', x: 850, y: 330,
    art: () => E(0, 4, 84, 26, '#4f9fc4', NO) + put(-66, -44, 0.4, coral()) + P('M-56 0 C-56 -76 56 -76 56 0 Q0 20 -56 0 Z', '#d6f1fb', { fo: 0.8, sw: 3 }) +
      L('M-19 -54 Q-26 -20 -19 7 M19 -54 Q26 -20 19 7 M-51 -26 Q0 -14 51 -26', '#7fb6cc', 2.4) + R(-9, -70, 18, 14, 4, '#fbd677') + put(-8, -36, 0.42, miniSubmarine()),
  },
  haunted: {
    label: 'My haunted house', x: 480, y: 235,
    art: () => put(-6, 0, 1, house(15, 72, '#8b7bb0', '#4d3f73', '#3a3340', '#ffe38a')) + put(44, -4, 1, G(blkC(0, 0, 8, 8, 92, '#7c6ca2') + roof(8, 8, 92, 44, '#4d3f73') + onL(4, -1.6, 1.6, 56, 74, '#ffe38a', { sw: 2 }), 'scale(0.8)')) +
      put(-92, -64, 0.42, friendlyGhost()),
  },
};

function dots3() {
  return put(-34, 4, 0.7, grass()) + put(30, 8, 0.7, grass());
}
/** Glazing bar of the greenhouse. */
function onLine(k: number) {
  const [a, b] = ip(k, 8, 8), [c, d] = ip(8, k, 8);
  return L(`M${a} ${b} V${b - 50} M${c} ${d} V${d - 50}`, '#ffffff', 2.5);
}
function awning() {
  const y = 8.5, n = 6;
  return Array.from({ length: n }, (_, i) => {
    const x0 = -y + (i * 17) / n, x1 = x0 + 17 / n;
    return poly([ip(x0, y, 50), ip(x1, y, 50), ip(x1, y + 4, 36), ip(x0, y + 4, 36)] as Pt[], i % 2 ? '#fff8ec' : '#ee7773', { sw: 1.6 });
  }).join('');
}
/** Ridged roof running along x. */
function roof2(w: number, d: number, z: number, h: number, c: string) {
  const x = w / 2 + 1.5, y0 = -5 - d / 2 - 1.5, y1 = -5 + d / 2 + 1.5;
  return poly([ip(-x, y1, z), ip(x, y1, z), ip(x, -5, z + h), ip(-x, -5, z + h)], c) + poly([ip(x, y1, z), ip(x, y0, z), ip(x, -5, z + h)], shade(c, -0.2));
}

const COAST = 'M60 900 C10 820 40 740 40 660 C30 560 20 440 90 360 C150 290 230 300 290 220 C340 130 440 90 540 110 C640 130 680 210 650 300 C640 350 610 380 560 400 C500 440 520 520 600 560 C700 590 800 540 890 580 C990 630 990 800 900 900 C820 1000 620 1000 480 990 C320 1000 130 1010 60 900 Z';
const PATH = 'M190 905 Q310 960 430 915 T670 905 Q900 880 850 720 Q720 760 590 710 T350 710 Q180 730 160 600 Q240 500 380 490 Q470 512 540 492 M380 490 Q500 400 480 260 M484 330 Q560 346 660 334';

/** Sea, island, path and greenery. The landmarks are drawn on top, see pages/map.ts. */
export const mapBackground = () => {
  const wave = (x: number, y: number) => L(`M${x} ${y} q9 -8 18 0 t18 0`, '#ffffff', 4, { op: 0.6 });
  const trees: Array<[number, number, string]> = [
    [70, 760, pine(100)], [106, 800, bush(26)], [262, 400, pine(110, '#3f8a64')], [226, 430, pine(90)], [330, 330, bush(28)], [620, 220, pine(100, '#3f8a64')], [350, 235, pine(110)], [590, 170, rock(40)],
    [500, 790, bush(24)], [240, 790, pine(90)], [760, 790, bush(26, '#6fb85e')], [930, 800, pine(100)], [320, 980, bush(24)], [560, 975, bush(22, '#6fb85e')], [800, 940, rock(36)], [470, 610, bush(24)], [250, 660, rock(28)],
  ];
  return R(-1000, -1000, 3000, 3040, 0, '#8fd3e6', NO) +
    P(COAST, '#6fbfd8', { s: '#6fbfd8', sw: 74, op: 0.35 }) + P(COAST, '#f7e3b0', { s: '#f7e3b0', sw: 34 }) + P(COAST, '#a8d98a', { sw: 0, s: '#a8d98a' }) +
    G(scallop(480, 250, 120, 62, 12, 4, '#8fc57c', NO)) + E(480, 240, 110, 52, '#9ad084', NO) +
    L(PATH, '#e2bf85', 30) + L(PATH, '#f6dfae', 22) +
    // pier to the sea lab
    L('M640 332 L775 340', '#8a5230', 20) + L('M640 330 L775 338', '#d8a877', 14) + L('M665 322 V340 M690 323 V341 M715 325 V343 M740 326 V344', '#a9714b', 2.4) +
    [[700, 90], [860, 160], [90, 130], [200, 210], [930, 460], [620, 440], [40, 300], [830, 60], [300, 60], [930, 250]].map(([x, y]) => wave(x, y)).join('') +
    trees.sort((a, b) => a[1] - b[1]).map(([x, y, s]) => put(x, y, 1, s)).join('');
};
