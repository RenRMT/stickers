import { char, obj } from '../animals/base';
import { BIG_DOWN, SMALL, framed } from '../iso';
import * as prop from '../objects/props/garden';
import {
  band, barrier, boards, C, clip, cloud, CREAM, deck, E, floor, flower, fp, G, INK, L, leaves, lights, LW, P, path, Poly, R, RW, skirt, slab, steps,
  type Trim, tube, tufts, uprights, wbox,
} from '../scenery';
import { shade } from '../svg';
import type { SceneDef } from '../types';

const TURF = '#c6e6ae', TUFT = '#a5d68d', BEAM = '#fff6e7';
/** Landscapes use the coordinates of the design pictures, whose first room is 240 px lower. */
const drawn = (inner: string) => G(inner, 'translate(0 -240)');

const outside = () => {
  const tree = (x: number, y: number, k: number, c: string) => G(leaves([[-42, 16, 28, -0.1], [42, 14, 30, -0.12], [-22, -14, 34, 0], [24, -14, 36, 0.04], [0, -20, 34, 0.14], [0, 14, 40, 0]], c, 3.5, 0.75), `translate(${x} ${y}) scale(${k})`);
  return band(0, 1320, 0, 900, '#c4e9f4') + P('M0 420 Q660 300 1320 420 V900 H0 Z', '#e3f3f7', { s: false }) + C(400, 330, 96, '#fdf2c8', { s: false, op: 0.7 }) + C(400, 330, 60, '#fde8a6', { s: false }) +
    cloud(780, 329, 1.08) + cloud(1080, 429, 0.86) + cloud(180, 467, 0.7) + P('M0 590 Q170 560 330 620 Q560 570 790 640 Q990 490 1190 630 L1320 590 V900 H0 Z', '#cfe8c5', { s: false }) +
    P('M0 660 Q150 640 260 690 Q400 600 540 690 Q700 620 850 680 Q1000 640 1320 700 V900 H0 Z', '#bfe0ae', { s: false }) + tree(125, 672, 0.98, '#b5d8a4') + tree(305, 648, 0.98, '#aad3a5') + tree(980, 662, 1.02, '#b5d8a4') + tree(1180, 678, 1.02, '#a0d1a0') +
    P('M0 742 Q100 740 200 752 Q400 730 660 750 Q900 720 1320 750 V1300 H0 Z', '#afdb9c', { s: false });
};

function greenhouse(open: boolean) {
  const H = 420, M = 225;
  const beam = (d: string, w = 14) => tube(d, BEAM, w);
  const post = (x: number, y: number) => beam(path([fp(x, y, 70), fp(x, y, H)]));
  const frame = beam(path([fp(0, 160, M), fp(0, 0, M), fp(160, 0, M)])) + post(0, 0) + post(50, 0) + post(100, 0) + post(0, 50) + post(0, 100) + beam(path([fp(0, 160, H), fp(0, 0, H), fp(160, 0, H)]), 15) +
    [[fp(0, 100, H), [428, -10]], [fp(0, 50, H), [580, -100]], [fp(50, 0, H), [740, -100]], [fp(100, 0, H), [892, -10]]].map((q) => beam(path(q as Array<[number, number]>), 15)).join('');
  const glare = Poly([[500, 215], [560, 205], [446, 508], [390, 540]], CREAM, { s: false, op: 0.35 }) + Poly([[978, 338], [1034, 370], [916, 542], [866, 512]], CREAM, { s: false, op: 0.3 });
  const low = band(0, 150, -14, 0, '#f3c0a5') + band(0, 150, -4, 0, BEAM) + L('M0 -4 H150', INK, 2);
  const sill = (front: string) => wbox(8, -12.6, 160, 3.6, 8, BEAM, front);
  const wood = '#ecc89c';
  const tier = (y: number, h: number) => slab(50, y, 99, 13.5, h, wood, { r: 1.5, left: '#cda078', right: '#b0895f', decor: G(boards(wood, [y, -148.4, y + 13.5, -50.6], 5, 13.5), 'matrix(0 1 -1 0 0 0)') + uprights(50.6, 148.4, y + 0.6, y + 13, 7, '#d9b387', 2) });
  const shrub = (i: number) => {
    const [x, y] = fp(18, 17 + i * 17, 50), c = '#b5dea0', bud = [['#f49fa6', '#f49fa6'], null, ['#f7cf7a', '#f7cf7a'], null, ['#cbb7ea', '#cbb7ea'], null, ['#f49fa6', '#f49fa6'], null][i];
    return C(x - 14, y - 12, 18, shade(c, -0.07)) + C(x + 14, y - 13, 18, shade(c, -0.07)) + C(x, y - 28, 20, c) + (bud ? [[-10, -23], [8, -37], [16, -17]].map(([a, b]) => C(x + a, y + b, 6, bud[0], { sw: 2.5 })).join('') : '');
  };
  const slabs = [[42, 71], [59, 72], [77, 75], [94, 80], [111, 84], [128, 86], [146, 87]].map(([x, y]) => { const [a, b] = fp(x, y); return E(a, b, 38, 21, '#e2c7a7', { s: false, t: `rotate(8 ${a} ${b})` }); }).join('');
  const grass: Array<[number, number]> = [[500, 1074], [440, 1122], [455, 1142], [548, 1134], [618, 1144], [630, 1158], [497, 1184], [784, 1126], [848, 1150], [815, 1202], [842, 1222], [972, 1180], [490, 1262], [367, 1292], [610, 1298], [666, 1270], [661, 1316], [482, 1334], [510, 1354], [625, 1354], [622, 1370], [634, 1424], [772, 1340], [772, 1380]];
  return drawn(outside()) + glare + frame + LW.on(low) + RW.on(low) + floor(R(0, 0, 150, 150, 0, TURF, { s: false })) + skirt() + LW.on(sill('#c9beb2')) + RW.on(sill('#eadfd2')) +
    Poly([fp(0, 0, 74.5), fp(8, 0, 74.5), fp(8, 8, 74.5), fp(0, 8, 74.5)], BEAM, { s: false }) + L(path([fp(0, 8, 74.5), fp(0, 0, 74.5), fp(8, 0, 74.5)]), INK, 2) +
    drawn(tufts(grass, '#a5d68d')) + clip(`<polygon points="${[fp(0, 0), fp(150, 0), fp(150, 150), fp(0, 150)].map((p) => p.join(',')).join(' ')}"/>`,
      drawn(P('M500 1042 C500 1000 560 990 620 1026 C700 1060 740 1130 800 1200 Q850 1250 960 1310 L880 1350 Q780 1300 710 1220 C650 1140 600 1090 540 1076 Q502 1066 500 1042 Z', '#f2dcbb', { s: false })) + slabs) +
    slab(6, 8, 26, 137, 50, '#bb8f77', { r: 6, left: '#ebae90', right: '#c8957e', trim: ['icing', BEAM] }) + Array.from({ length: 8 }, (_, i) => shrub(i)).join('') +
    tier(5, 135) + tier(18.5, 90) + tier(32, 45) + lights([181, 400], [1138, 400], 68, 10) + barrier(62, 108, BEAM, '#9fce8a', open);
}

function pondGarden() {
  const picture = (inner: string) => G(inner, 'translate(0 -370)');
  const hedge = { r: 6, left: '#99c982', right: '#84ab70', trim: ['grass', '#a9d690', 0.9] as Trim };
  const pond = 'M384 1830 C378 1770 470 1740 560 1700 C640 1650 760 1665 850 1700 C930 1730 924 1780 908 1830 C925 1900 900 1950 820 1965 Q700 1980 610 1965 C540 1940 400 1890 384 1830 Z';
  const pool = 'M418 1830 C414 1786 500 1760 580 1716 C650 1676 760 1690 830 1718 C896 1742 892 1780 876 1830 C892 1890 870 1930 810 1948 Q700 1958 618 1948 C560 1926 430 1880 418 1830 Z';
  const lily = (x: number, y: number, k: number) => P(`M${x + 38 * k} ${y - 4 * k} C${x + 36 * k} ${y - 30 * k} ${x - 40 * k} ${y - 30 * k} ${x - 40 * k} ${y} C${x - 38 * k} ${y + 26 * k} ${x + 4 * k} ${y + 26 * k} ${x + 16 * k} ${y + 20 * k} Z`, '#b7e19f', { sw: 2.5 });
  const water = P(pond, '#e6dce0', { sw: 3 }) + P(pool, '#b9adc0', { s: false }) + clip(`<path d="${pool}"/>`, P(pool, '#97d3dd', { s: false, t: 'translate(0 22)' })) + P(pool, 'none', { sw: 2.5 }) + lily(580, 1832, 1) + lily(572, 1884, 0.85) + lily(708, 1880, 1.15) + L('M620 1782 q24 0 32 20 M620 1902 q24 0 32 20', CREAM, 4.5);
  const n = 13, X = 159, W = 86, arch = (t: number) => 14 + Math.sin(Math.PI * Math.min(1, t * 0.94 + 0.04)) * 74;
  const planks = Array.from({ length: n }, (_, i) => slab(X + (i * W) / n, 182, W / n + 0.6, 23, 15, i % 2 ? '#f3aba6' : '#f7b9b0', { r: 0.8, base: arch((i + 0.5) / n), left: '#dc948f', right: '#ba7f7a' })).join('');
  const at = (t: number, z: number) => fp(X + 1 + t * (W - 2), 183, arch(t) + 15 + z);
  const posts = [0.03, 0.27, 0.51, 0.75, 0.98].map((t) => { const [x, y] = at(t, 0); return R(x - 5.5, y - 44, 11, 46, 4, BEAM); }).join('') + tube(path(Array.from({ length: 15 }, (_, i) => at(0.02 + (i / 14) * 0.97, 43))), BEAM, 9);
  return floor(R(0, 0, 340, 340, 0, '#bde4a7', { s: false })) +
    picture(P('M1020 1560 Q1130 1590 1150 1690 Q1160 1770 1230 1860 L1330 1860 Q1230 1770 1222 1690 Q1200 1570 1090 1510 Z', '#f2dcbb', { s: false }) +
      tufts([[260, 1446], [258, 1494], [684, 1650], [746, 1656], [800, 1686], [828, 1686], [1112, 1786], [252, 1828], [625, 2080]], '#a5d68d') + flower(405, 1752, '#cbb7ea') + flower(397, 1894, CREAM) + flower(556, 1980, '#fbd98c') + water) +
    planks + posts + slab(84, 198, 62, 19, 88, '#bde4a7', hedge) + slab(121, 217, 25, 42, 70, '#bde4a7', hedge);
}

const gardenBg = (open: boolean) => (open ? G(pondGarden(), 'translate(0 130)') : '') + greenhouse(open) +
  (open ? deck(130, '#dbb59e', '#b99c85', ['grass', TUFT, 1.15]) + G(steps(150.5, 60, 33, 48, 98, 3, '-x', '#e6dce0', { left: '#c6b9c2', right: '#a9a0a8' }), 'translate(0 130)') : '');

export const garden: SceneDef = {
  id: 'garden',
  name: 'My garden',
  mat: '#8dbf7b',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_DOWN : SMALL, gardenBg(open)),
  stickers: [
    char('gar-bear-water', 'Bear gardener', { sp: 'bear', body: 'overalls', hat: 'straw', held: 'watering' }),
    char('gar-mouse-seeds', 'Mouse planting seeds', { sp: 'mouse', body: ['apron', '#9ccf8a'], hat: 'straw', held: 'seeds' }),
    char('gar-panda-trowel', 'Panda digging', { sp: 'panda', body: ['overalls', '#84c670'], held: 'trowel' }),
    char('gar-cat-net', 'Cat butterfly catcher', { sp: 'cat', body: ['tee', '#cab4fd'], hat: 'straw', held: 'net' }),
    char('gar-hedgehog-sun', 'Hedgehog with sunflower', { sp: 'hedgehog', body: ['overalls', '#86b7d7'], held: 'sunflower' }),
    char('gar-duck-water', 'Duck watering', { sp: 'duck', body: ['tee', '#8bd1df'], hat: 'flower', held: 'watering' }),
    char('gar-cow-plant', 'Cow with a plant', { sp: 'cow', body: ['overalls', '#f8a590'], held: 'plant', eyes: 'happy' }),
    obj('gar-barrow', 'Wheelbarrow', prop.wheelbarrow(), [-157, -129, 246, 178], 0.9),
    obj('gar-sunflower', 'Sunflower', prop.sunflower(), [9, 1, 102, 201], 0.6),
    obj('gar-bee', 'Bumblebee', prop.bumblebee(), [8, -6, 96, 96], 0.4),
    obj('gar-pot-blue', 'Little blue pot', prop.littleBluePot(), [-34, -64, 67, 70], 1.0),
    obj('gar-plant', 'Big plant', prop.bigPlant(), [4, 8, 113, 118], 0.7),
  ],
  extended: {
    place: 'the pond garden',
    picture: BIG_DOWN,
    stickers: [
      char('gar-bunny-carrot', 'Bunny with carrot', { sp: 'bunny', body: ['overalls', '#fba4b2'], held: 'carrot', eyes: 'happy' }),
      char('gar-frog-flower', 'Frog with flower', { sp: 'frog', body: ['tee', '#fbd677'], held: 'flower', mouth: 'open' }),
      char('gar-sheep-basket', 'Sheep with harvest', { sp: 'sheep', body: ['apron', '#f5b864'], hat: 'flower', held: 'basket' }),
      char('gar-pig-mud', 'Pig in boots', { sp: 'pig', body: ['overalls', '#fbd677'], held: 'carrot', pose: 'sit', eyes: 'happy' }),
      char('gar-squirrel-seeds', 'Squirrel sowing seeds', { sp: 'squirrel', body: ['apron', '#86b7d7'], held: 'seeds' }),
      obj('gar-box', 'Flower box', prop.flowerBox(), [-117, -111, 235, 181], 0.85),
      obj('gar-birdhouse', 'Birdhouse', prop.birdhouse(), [-84, -187, 154, 204], 0.8),
      obj('gar-pot-pink', 'Little pink pot', prop.littlePinkPot(), [-41, -79, 82, 85], 1.0),
    ],
  },
};
