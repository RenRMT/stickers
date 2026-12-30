import { char, obj } from '../animals/base';
import { BIG_DOWN, SMALL, framed } from '../iso';
import * as prop from '../objects/props/camp';
import {
  band, C, clip, CREAM, deck, E, fir, floor, flower, fp, G, INK, L, leaves, opening, P, pitHole, Poly, R, RW, seams, slab, steps, type Trim, tube,
  tufts,
} from '../scenery';
import { rng, shade } from '../svg';
import type { SceneDef } from '../types';

const EARTH = '#cfa782', TURF = '#c9e9ae', TUFT = '#a5d68d';
/** Landscapes use the coordinates of the design pictures, whose first room is 240 px lower. */
const drawn = (inner: string) => G(inner, 'translate(0 -240)');

const stone = (x: number, y: number, rx: number, ry: number, a = 0, k = 0) => G(
  E(0, 0, rx, ry, shade('#c9bdc8', -0.04 * k), { sw: 3 }) + L(`M${-rx * 0.5} ${-ry * 0.35} Q${-rx * 0.2} ${-ry * 0.7} ${rx * 0.15} ${-ry * 0.62}`, '#e6dde5', 4) +
  L(`M${-rx * 0.1} ${ry * 0.6} Q${rx * 0.35} ${ry * 0.62} ${rx * 0.55} ${ry * 0.25}`, '#a596a6', 4), `translate(${x} ${y}) rotate(${a})`);
/** Stones around a cave mouth. */
const stones = () => [[731, 1015, 33, 26, 5], [731, 976, 25, 27, 0], [736, 938, 28, 28, 0], [764, 910, 32, 24, -25], [819, 923, 42, 27, 8], [866, 965, 37, 25, 32], [898, 1020, 29, 28, 0], [907, 1076, 24, 25, 0], [905, 1117, 29, 26, 0]]
  .map(([x, y, rx, ry, a], i) => stone(x, y, rx, ry, a, i % 3)).join('');

const crystal = (x: number, y: number, w: number, h: number, c: string) => {
  const d = shade(c, -0.13), l = shade(c, 0.3), s = y - h * 0.55, k = w / 2, o = { sw: 3 };
  return E(x, y - 6, w * 0.85, w * 0.38, INK, { s: false, op: 0.12 }) + Poly([[x - k, s], [x, s + k * 0.35], [x, y], [x - k, y - k * 0.35]], c, o) + Poly([[x + k, s], [x, s + k * 0.35], [x, y], [x + k, y - k * 0.35]], d, o) +
    Poly([[x - k, s], [x - k * 0.85, s - h * 0.18], [x, s - h * 0.27 + k * 0.2], [x, s + k * 0.35]], l, o) + Poly([[x + k, s], [x + k * 0.85, s - h * 0.18], [x, s - h * 0.27 + k * 0.2], [x, s + k * 0.35]], shade(c, 0.12), o) +
    Poly([[x - k * 0.85, s - h * 0.18], [x, y - h], [x, s - h * 0.27 + k * 0.2]], shade(c, 0.45), o) + Poly([[x + k * 0.85, s - h * 0.18], [x, y - h], [x, s - h * 0.27 + k * 0.2]], l, o);
};

const dusk = () => {
  const stars = [[476, 253, 4], [468, 364, 4], [199, 418, 4], [346, 416, 3.5], [332, 450, 3.5], [140, 430, 2], [750, 240, 3.5], [1074, 442, 3], [674, 434, 2.5], [850, 216, 3.5], [826, 292, 3.5], [1014, 364, 3], [956, 395, 2.5], [880, 414, 2.5]];
  const pines = (list: Array<[number, number, number, string]>) => list.map(([x, y, k, c]) => G(fir(k, c), `translate(${x} ${y})`)).join('');
  return band(0, 1320, 0, 760, '#8c97c9') + [[520, '#9da3d3'], [370, '#b5abdc'], [235, '#d2badd'], [118, '#f5dfcb'], [62, '#fef1c5']].map(([r, c]) => C(905, 330, r as number, c as string, { s: false })).join('') +
    C(885, 316, 10, '#f3e0ad', { s: false }) + C(923, 348, 7.5, '#f3e0ad', { s: false }) + stars.map(([x, y, r]) => C(x, y, r, CREAM, { s: false })).join('') +
    P('M0 580 Q150 480 330 580 L560 700 L780 600 Q990 440 1180 575 L1320 590 V760 H0 Z', '#a8acd8', { s: false }) +
    P('M0 620 L330 600 Q560 580 720 590 Q790 600 840 638 Q990 570 1110 630 L1320 560 V760 H0 Z', '#96b2cb', { s: false }) +
    P('M0 690 Q120 640 300 690 Q520 690 580 668 Q690 610 780 680 Q880 610 990 680 Q1110 610 1320 700 V760 H0 Z', '#93beb0', { s: false }) +
    pines([[90, 712, 1.38, '#a0ccb3'], [250, 716, 1.35, '#a0ccb3'], [170, 700, 1.16, '#8dbda5'], [1100, 692, 1.24, '#8dbda5'], [1180, 716, 1.52, '#a0ccb3'], [1240, 716, 0.96, '#97c5a9']]) +
    P('M0 700 Q100 700 200 716 Q400 692 600 702 Q740 690 780 716 T980 716 T1320 710 V800 H0 Z', '#abd394', { s: false }) +
    P('M0 748 Q140 738 268 752 Q440 730 600 750 T900 748 T1320 748 V1600 H0 Z', '#b9de9f', { s: false });
};

const tree = () =>
  L('M326 660 V870 M403 660 V884', '#d9b992', 6) + Poly([[317, 863], [343, 849], [427, 893], [401, 907]], '#f4d9ae') + Poly([[317, 863], [401, 907], [401, 921], [317, 877]], '#e6bf94') + Poly([[401, 907], [427, 893], [427, 906], [401, 921]], '#c8a47a') +
  P('M462 600 Q474 740 470 820 Q462 920 432 953 Q462 944 492 973 Q520 948 549 970 Q572 944 621 955 Q590 930 582 820 Q574 720 588 600 Z', '#c59f7e') +
  P('M546 640 Q560 800 582 928 Q600 950 621 955 Q590 930 582 820 Q574 720 588 600 L546 600 Z', '#b89177', { s: false }) +
  P('M491 940 V850 Q500 822 523 816 Q548 822 555 850 V940 Q523 950 491 940 Z', '#8b706e', { s: '#e6bf94', sw: 8 }) + P('M496 912 Q523 890 551 912 V938 Q523 946 496 938 Z', '#a88475', { s: false }) +
  tube('M400 646 Q450 652 486 676', '#c59f7e', 29, 3) +
  leaves([[285, 652, 28, -0.13], [390, 648, 28, -0.13], [308, 612, 34, 0], [336, 602, 32, 0.12], [336, 646, 40, 0]], '#a5d190', 4) +
  leaves([[408, 550, 82, -0.09], [628, 548, 83, -0.09], [452, 470, 83, 0], [578, 462, 93, 0], [514, 442, 75, 0.18], [515, 545, 101, 0.02]], '#a5d190', 6) +
  L('M556 442 q14 13 30 0 M440 485 q15 13 31 0 M398 554 q15 13 31 0 M587 551 q15 13 31 0 M496 558 q15 15 31 0', '#82a573', 6);

const boulder = (x: number, y: number, k: number) => G(
  E(4, 52, 100, 62, INK, { s: false, op: 0.13 }) + P('M-82 10 C-86 -40 -50 -70 0 -70 C54 -70 84 -34 82 8 C78 50 44 70 4 68 C-46 68 -80 46 -82 10 Z', '#c9bdc8') +
  P('M36 -62 C70 -44 84 -20 82 8 C78 44 52 62 20 67 C44 30 42 -30 36 -62 Z', '#b2a7b1', { s: false }) + P('M-82 10 C-86 -40 -50 -70 0 -70 C54 -70 84 -34 82 8 C78 50 44 70 4 68 C-46 68 -80 46 -82 10 Z', 'none') +
  P('M-65 -28 Q-40 -76 6 -72 Q48 -70 64 -36 q-10 12 -20 2 q-10 12 -21 2 q-10 13 -22 2 q-10 12 -21 1 q-12 10 -21 -2 q-10 8 -24 3 Z', '#a5d68d') + L('M-57 -12 q4 -12 10 -18', '#e6dde5', 5), `translate(${x} ${y}) scale(${k})`);

function clearing(open: boolean) {
  const tuft: Array<[number, number]> = [[612, 838], [695, 862], [338, 1030], [345, 1062], [258, 1082], [510, 1050], [508, 1082], [545, 1096], [634, 1108], [390, 1146], [414, 1138], [137, 1158], [190, 1174], [195, 1196], [410, 1186], [503, 1158], [642, 1148],
    [568, 1172], [533, 1196], [505, 1240], [545, 1234], [632, 1248], [616, 1264], [770, 1194], [755, 1222], [888, 1196], [420, 1272], [318, 1262], [520, 1300], [588, 1348], [558, 1370], [632, 1406], [652, 1428], [808, 1362], [782, 1390], [908, 1280], [962, 1284]];
  const mouth = opening({
    u: 49, w: 47, sill: 1, h: 26, rise: 17, depth: 20, side: '#6f6190', bottom: '#8c7fae', back: '#7d6d97',
    view: seams(40, 100, -26, 0, 5, '#6b5d85', 3), over: RW.up(44, 17, crystal(0, 0, 36, 78, '#aad8ee')) + RW.up(53, 17, crystal(0, 0, 26, 56, '#f1bbd6')), frame: false,
  });
  const block = { r: 6, left: EARTH, right: '#b18f74', trim: ['grass', TUFT] as Trim };
  const bloom = [[437, 1171, '#f8c8d0'], [580, 1153, '#cfc0ee'], [365, 1231, '#fbc99c'], [843, 1268, CREAM], [946, 1254, '#f8c8d0']].map(([x, y, c]) => flower(x as number, y as number, c as string)).join('');
  return drawn(dusk() + P('M846 1040 C700 1110 652 1180 653 1262 Q656 1340 698 1450 L700 1560 H800 L752 1420 Q714 1330 716 1250 Q720 1180 800 1130 Q850 1112 905 1098 Z', '#edd7ac', { s: false }) + tufts(tuft, '#9cc887') + bloom + tree()) +
    slab(36, -4, 113, 38, 178, TURF, { ...block, r: 17, trim: ['grass', TUFT, 1.25] }) + RW.on(mouth, 34, 0, 0) +
    drawn(tufts([[790, 762], [818, 770], [862, 814], [968, 838], [972, 830], [912, 892], [908, 920], [1078, 918], [1105, 1012]], '#a5cf8d') + flower(891, 816, '#f8c8d0') + flower(1105, 958, CREAM) +
      G(fir(1.42, '#9ccbab'), 'translate(1138 918)') + G(fir(1.05, '#8dbda0'), 'translate(1185 974)') + stones() + (open ? '' : boulder(791, 1035, 1))) +
    slab(119, 33, 30, 28, 82, TURF, block) + drawn(tufts([[1006, 1104]], '#a5cf8d') + (open ? boulder(596, 974, 0.68) : ''));
}

function cave() {
  const r = rng(9);
  const back = band(0, 1320, 900, 2300, '#9386ac') + P('M0 1300 Q100 1240 250 1310 Q420 1250 600 1310 Q900 1250 1060 1310 Q1200 1230 1320 1280 V2300 H0 Z', '#9f8fb7', { s: false }) +
    P('M0 1400 Q70 1430 110 1450 Q200 1400 290 1450 Q370 1380 450 1450 Q560 1400 660 1440 Q800 1400 900 1470 Q1040 1390 1160 1440 L1320 1420 V2300 H0 Z', '#ab9bc0', { s: false });
  const ledgeC = '#ddd0d9', sides = { left: '#ac9fc0', right: '#92849f' }, moss = '#c5dfb1';
  const pebbles = Array.from({ length: 24 }, () => E(55 + r() * 95, 20 + r() * 125, 3 + r() * 2.4, 2.6 + r() * 1.8, '#c2b1c4', { s: false })).join('');
  const stair = seams(90, 165, -80, 0, 6, '#6f6190', 2.5) + [0, 1, 2, 3].map((i) => R(92, -20 - i * 9, 70, 3.4, 1, '#d6cad8', { sw: 2 })).join('');
  const arch = opening({ u: 99, w: 44, sill: 30, h: 32, rise: 20, depth: 10, side: '#7d6fa0', bottom: '#a596b4', back: '#8c7fae', view: stair, frame: false });
  const picture = (inner: string) => G(inner, 'translate(0 -880)');
  return picture(back) + floor(R(0, 0, 330, 330, 0, '#cdbdce', { s: false }) + P('M150 66 L66 66 V330 H330 V66 Z', '#d5c5d4', { s: false }) + pebbles) + RW.on(arch) +
    picture(G(stones(), 'translate(490 666) scale(0.77)')) +
    slab(-20, 62, 55, 87, 84, ledgeC, { r: 17, ...sides, trim: ['icing', moss] }) + picture(crystal(333, 1595, 66, 172, '#a8dfd4') + crystal(389, 1611, 48, 108, '#c4b2ea')) +
    picture(crystal(708, 1690, 78, 210, '#aad8ee') + crystal(771, 1698, 50, 116, '#f1bbd6')) +
    pitHole(55, 91, 46, 42, 34, '#a596b4', '#97d3df', '#ece0e6', L(`M${fp(66, 98).join(' ')} m0 34 q22 0 32 18 M${fp(82, 118).join(' ')} m0 34 q22 0 32 18`, CREAM, 4)) +
    slab(85, -1, 64, 31, 148, ledgeC, { r: 10, ...sides, trim: ['icing', moss] }) + picture(crystal(994, 1530, 50, 100, '#f1bbd6')) +
    steps(98, 30, 39, 40, 130, 4, '-y', '#e4d9e3', { r: 3, ...sides, trim: ['icing', moss, 0.7] });
}

const campBg = (open: boolean) => (open ? G(cave(), 'translate(0 640)') + clip(`<polygon points="${[fp(0, 150), fp(150, 150), fp(150, 0), [1320, -200], [0, -200]].map((p) => p.join(',')).join(' ')}"/>`, clearing(true)) + deck(88, EARTH, '#b18f74', ['grass', TUFT, 1.15]) : clearing(false));

export const camp: SceneDef = {
  id: 'camp',
  name: 'My campsite',
  mat: '#7fb074',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_DOWN : SMALL, campBg(open)),
  stickers: [
    char('camp-bear-lantern', 'Bear with lantern', { sp: 'bear', body: 'flannel', hat: 'beanie', held: 'lantern' }),
    char('camp-fox-mallow', 'Fox toasting marshmallows', { sp: 'fox', body: 'scout', hat: 'scout', held: 'stick', eyes: 'happy' }),
    char('camp-raccoon-rod', 'Raccoon fishing', { sp: 'raccoon', body: ['flannel', '#668fc8'], hat: 'straw', held: 'rod' }),
    char('camp-sheep-sleep', 'Sleepy sheep', { sp: 'sheep', body: ['hoodie', '#cab4fd'], pose: 'sleep' }),
    char('camp-frog-bino', 'Frog birdwatcher', { sp: 'frog', body: 'scout', held: 'binoculars' }),
    char('camp-dog-cocoa', 'Dog with cocoa', { sp: 'dog', body: ['hoodie', '#f9b886'], held: 'cocoa', pose: 'sit', eyes: 'happy' }),
    char('camp-beaver-basket', 'Beaver with a picnic', { sp: 'beaver', body: ['flannel', '#84c670'], held: 'basket' }),
    obj('camp-tent', 'Tent', prop.tent(), [-135, -137, 270, 220], 1.0),
    obj('camp-fire', 'Campfire', prop.campfire(), [-64, -96, 129, 133], 0.8),
    obj('camp-log', 'Log seat', prop.logSeat(), [-108, -106, 215, 161], 0.9),
    obj('camp-pine', 'Pine tree', prop.pineTree(), [-9, 4, 138, 182], 0.8),
  ],
  extended: {
    place: 'the crystal cave',
    picture: BIG_DOWN,
    stickers: [
      char('camp-bunny-guitar', 'Bunny guitarist', { sp: 'bunny', body: ['sweater', '#fba4b2'], held: 'guitar', eyes: 'happy', mouth: 'open' }),
      char('camp-panda-map', 'Panda scout', { sp: 'panda', body: 'scout', hat: 'scout', held: 'map' }),
      char('camp-mouse-torch', 'Mouse with flashlight', { sp: 'mouse', body: ['flannel', '#84c670'], hat: 'beanieRed', held: 'flashlight' }),
      char('camp-hedgehog-book', 'Hedgehog storyteller', { sp: 'hedgehog', body: ['sweater', '#86b7d7'], held: 'book', mouth: 'open' }),
      char('camp-sloth-rest', 'Sloth taking it easy', { sp: 'sloth', body: ['hoodie', '#6bc5a5'], pose: 'sit', eyes: 'happy' }),
      obj('camp-canoe', 'Canoe', prop.canoe(), [-127, -104, 253, 179], 0.9),
      obj('camp-mushroom', 'Mushroom friend', prop.mushroomFriend(), [-1, 2, 102, 96], 0.4),
    ],
  },
};
