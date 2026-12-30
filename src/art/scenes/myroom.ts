import { char, obj } from '../animals/base';
import { BIG_UP, SMALL, UX, UY, framed } from '../iso';
import * as prop from '../objects/props/myroom';
import {
  band, boards, books, C, clip, CREAM, CX, curtains, E, edge, floor, fp, G, heart, INK, L, ladder, ledge, lights, LW, opening, P, path, pitHole, Poly,
  R, rail, RW, skirt, slab, star, TALL, tube, uprights, walls, wbox,
} from '../scenery';
import { shade } from '../svg';
import type { SceneDef } from '../types';

const PINK = '#f7afc2', MINT = '#a8dcc4', PEACH = '#f9bd92', GOLD = '#fde29a', LILAC = '#b1bbf0', WOOD = '#dcae82', NIGHT = '#7686c8', MOON = '#fdf0c0';
const NO = { s: false } as const;

/** Star with soft points. */
const soft = (x: number, y: number, r: number, c: string, sw = r * 0.4) => star(x, y, r, c, { s: c, sw });

/** Where the loft ladder stands. It goes through the hatch in the loft at the same floor point. */
const LX = 56, LY = 8;

function bedroom(open: boolean) {
  const wallOf = (paper: string, dots: string, dark: string, block: string) => {
    let s = band(0, 150, -TALL, 0, paper) + band(0, 4, -TALL, 0, shade(paper, 0.25));
    for (let v = -30, i = 0; v > -TALL; v -= 11, i++) for (let u = 7 + ((i * 11) % 28); u < 150; u += 28) s += soft(u, v, 1.7, dots, 3);
    return s + band(0, 150, -20, 0, dark) + Array.from({ length: 7 }, (_, i) => R(4 + i * 23, -15.5, 17, 7.5, 3.5, block, NO)).join('') +
      rail(0, 150, -23, 3.4) + band(0, 150, -4, 0, CREAM);
  };
  const frame = (u: number, sill: number, w: number, h: number, c: string, view: string) =>
    opening({ u, w, sill, h, shape: 'rect', depth: 2, side: shade(c, -0.15), bottom: shade(c, 0.2), back: CREAM, view, frame: c, fw: 7 });
  const sky = band(50, 102, -64, -20, NIGHT) + P('M50 -20 V-29 Q64 -38 78 -31 T102 -31 V-20 Z', '#6a79ba', NO) + C(64.5, -41, 4.6, MOON, NO) +
    [[56, -47], [72, -36], [58, -35], [91, -44]].map(([u, v]) => C(u, v, 0.8, CREAM, NO)).join('') + L('M76 -20 V-64 M50 -43 H102', CREAM, 7);
  const left = wallOf('#dce0f7', '#c6cdf3', '#c2c9ef', '#d3d9f6') +
    opening({ u: 53, w: 47, sill: 22, h: 40, shape: 'rect', depth: 9, side: '#c9cdea', bottom: '#fef7ea', back: NIGHT, view: sky }) +
    ledge(51, 53, -20) + curtains(52, 50, -62, -28, PINK, '#f9c3d1') +
    frame(117, 28, 27, 22, MINT, P('M114 -28 V-36 Q121 -44 129 -38 Q137 -45 146 -39 V-28 Z', '#a9d58d', NO) + C(134.5, -43.5, 3.4, GOLD, NO)) +
    frame(20, 39.5, 21.5, 11.5, PINK, soft(31, -44.8, 4, GOLD)) + frame(20, 23, 21.5, 11.5, PEACH, heart(31, -28.6, 3.6, '#ec938f'));

  const panel = (v: number, h: number) => R(114.5, v, 22.5, h, 3.5, '#fbceae', { s: '#c98d6d', sw: 2.5 });
  const doorway = opening({
    u: 111.5, w: 33.5, h: 50, shape: 'rect', depth: 3, side: '#c9977a', bottom: '#ecd3b0', back: PEACH,
    view: panel(-46, 21) + panel(-22, 18) + soft(125.7, -35.5, 4.8, '#fdeebb') + C(139.3, -23.5, 1.4, GOLD, { sw: 2 }),
  });
  const pot = [[-13, -45], [13, -45], [0, -56]].map(([x, y]) => C(x, y, 14, '#a9d58d')).join('') + P('M-21 -34 V-8 Q-20 3 0 3 Q20 3 21 -8 V-34 Z', '#d9a184') + E(0, -34, 21, 9, '#b98468');
  const shelf = wbox(98, -22, 3, 4, 3, WOOD) + wbox(74, -26.5, 33, 2.5, 6, WOOD) +
    [['#ec9d98', 11], ['#a3cbe6', 12.5], ['#f3d480', 9]].map(([c, h], i) => wbox(78.5 + i * 4.8, -29.5, 4.6, h as number, 4, shade(c as string, 0.45), c as string)).join('') + RW.up(96.5, -26, pot);
  const right = wallOf('#e6e8fc', '#d3d8f6', '#c9d0f3', '#d9def8') + shelf + doorway;

  const at = (t: number): [number, number] => [6 + 144 * t, -122 * (1 - t) * (1 - t) - 177 * t * (1 - t) - 101 * t * t];
  const flags = Array.from({ length: 11 }, (_, i) => {
    const [a, b] = at(0.015 + i * 0.093), [c, d] = at(0.075 + i * 0.093);
    return P(`M${a} ${b} L${c} ${d} Q${c - 0.8} ${d + 7} ${(a + c) / 2} ${(b + d) / 2 + 12} Q${a + 0.8} ${b + 7} ${a} ${b} Z`, [PINK, GOLD, MINT, LILAC][i % 4]);
  }).join('');
  const bunting = L('M6 -122 Q78 -88.5 150 -101', INK, 3) + flags;

  const leaf = (u: number, knob: number) => R(u, -36.5, 19, 34, 2.5, '#eccdb9') + R(u + 1.4, -35, 16.2, 31, 2, CREAM, { sw: 2 }) +
    R(u + 4, -32.5, 11, 13.5, 3, '#dfe3f9', { sw: 2 }) + L(`M${u + 6.5} -29.5 l3 6`, '#ffffff', 5) + heart(u + 9.5, -11.5, 2.6, PINK) + C(knob, -17, 1.5, '#f3cd7a', { sw: 2 });
  const wardrobe = slab(5.5, 1, 43.5, 21.5, 196, CREAM, { r: 4, left: '#fae6d8', right: '#d6c7b8', trim: ['icing', CREAM], sides: RW.on(leaf(7.3, 24.3) + leaf(27.3, 29.3), 22.5, 0, 0) });

  // the cord hangs from the middle of the lowest rung
  const [px, py] = fp(LX + 8.5, LY, 348);
  return walls(left, right, false) + floor(boards('#f1cfa2')) + skirt() + cloudRug() +
    (open ? ladder(LX, LY, 'x', 0, 700, WOOD, 17)
      : ladder(LX, LY, 'x', 330, 700, WOOD, 17) + RW.on(bunting) + L(`M${px} ${py} v84`, '#c99a6c', 4) + star(px, py + 96, 21, GOLD, { s: '#f0c878', sw: 9 }) + soft(px, py + 96, 21, GOLD, 5)) +
    wardrobe;
}

function cloudRug() {
  const puffs: Array<[number, number, number, number]> = [[486, 954, 84, 48], [585, 938, 92, 52], [700, 930, 118, 58], [780, 966, 94, 58], [806, 1012, 78, 46], [716, 1030, 104, 52], [545, 994, 100, 50], [640, 1010, 110, 56]];
  const all = (c: string, sw: number) => puffs.map(([x, y, rx, ry]) => E(x, y, rx, ry, c, sw ? { s: c, sw } : NO)).join('');
  return all('#cdd4f8', 24) + all('#f3f4ff', 0) + E(602, 991, 15, 6.5, '#f9c6d3', NO) + E(718, 991, 15, 6.5, '#f9c6d3', NO) +
    L('M609 973 q15 9 30 0 M681 973 q15 9 30 0 M652 985 q8 6 16 0', '#918bc4', 3.5);
}

/** The floor above the bedroom, drawn at the height of the first floor. */
function loft() {
  const T = 83, S = 34;
  const wallOf = (c: string) => band(0, 150, -65, 0, c) + band(0, 4, -65, 0, shade(c, 0.3)) + uprights(0, 150, -65, 0, 14, shade(c, -0.07), 2.5) + rail(0, 150, -68, 6) + band(0, 150, -3, 0, CREAM);
  const bed = wbox(38, -3, 62, 4, 16, CREAM, '#ddd6cb') + wbox(53, -7, 48, 4.5, 17, '#f9c3d1', '#d597aa') + wbox(39, -7, 12, 3, 12, CREAM, '#e6dfd6');
  const nook = opening({ u: 36, w: 64, sill: 3, h: 41, rise: 27, depth: 18, side: '#7f8bc8', bottom: '#fef7ea', back: '#95a1dc', over: bed });

  // night sky behind the glass, in the angle of the picture
  const [mx, my] = [395, 270];
  const moon = [[300, 0.07], [200, 0.1], [110, 0.35]].map(([r, op], i) => C(mx, my, r, i === 2 ? '#f3cfe0' : '#ffffff', { s: false, op })).join('') +
    C(mx, my, 66, MOON, NO) + C(mx - 17, my - 16, 11, '#f3e2ab', NO) + C(mx + 19, my + 18, 8, '#f3e2ab', NO);
  const signs: Array<[number, number]> = [[800, 110], [880, 68], [955, 110], [1036, 164], [1138, 195], [1120, 282], [1020, 250]];
  const sky = R(0, -160, 1320, 800, 0, '#808bc6', NO) + moon +
    [[129, 325], [222, 336], [285, 388], [522, 62], [583, 112], [581, 132], [646, 20], [631, 105], [389, 84], [692, 58], [786, -14], [791, 77], [805, 195], [832, 206], [843, 264], [891, 295], [711, 236], [778, 291], [983, 316], [888, 334], [1088, 233], [1130, 319]]
      .map(([x, y], i) => C(x, y, 2.4 + (i % 3) * 0.9, CREAM, NO)).join('') +
    [[190, 247], [389, 166], [444, 348], [328, 368], [735, -40], [940, 215], [1045, 212]].map(([x, y]) => soft(x, y, 10, '#fdf3cf')).join('') +
    L(path([...signs, signs[3]]), '#c5cdf5', 3.5) + signs.map(([x, y]) => soft(x, y, 14, '#fde9a9')).join('');
  const glazing = [[21, 35], [47, 76], [72, 117], [98, 152]].flatMap(([a, b]) => [-1, 1].map((k) =>
    tube(`M${CX + k * a * UX} ${-105 + a * UY} L${CX + k * b * UX} ${232 + b * UY}`, CREAM, 13))).join('') + tube(`M${CX} -105 V232`, CREAM, 13);

  // round step in the corner
  const arc = (r: number, h: number) => Array.from({ length: 19 }, (_, i) => { const t = ((90 - i * 5) * Math.PI) / 180; return fp(r * Math.cos(t), r * Math.sin(t), h); });
  const lip = arc(38, 26), step = Poly([...lip, ...arc(38, 0).reverse()], '#98a3da', { sw: 3 }) + Poly([fp(0, 0, 26), ...lip], '#dbe0fb', { sw: 3 }) + edge(lip, ['icing', CREAM]);

  const cubby = (u: number, colors: string[], from: number) => opening({
    u, w: 16.5, sill: 1.8, h: 9.6, shape: 'rect', depth: 4, side: '#b98d68', bottom: '#e3bd92', back: '#d6aa7e', frame: '#e9c398', fw: 4,
    over: colors.map((c, i) => R(u + from + i * 2.8, -8.8 - (i % 2) * 0.7, 2.8, 7 + (i % 2) * 0.7, 0.4, c, { sw: 2 })).join(''),
  });
  const bookcase = slab(90, 1, 66, 19, 64, '#f1cfa2', {
    r: 5, left: '#dfb589', right: '#c49e76', trim: ['icing', CREAM],
    sides: RW.on(cubby(93, ['#ec9d98', MINT, GOLD, '#a3cbe6'], 1) + cubby(112.5, [], 0) + cubby(132, ['#c9b3e6', PINK, '#a3cbe6'], 1), 20, 0, 0),
  });

  const [hx, hy, hw, hd] = [LX - 5, LY - 6, 27, 20];
  const hatch = pitHole(hx, hy, hw, hd, 34, '#c4977c', '#a8836d', WOOD) +
    clip(`<polygon points="${[fp(hx, hy + hd), fp(hx + hw, hy + hd), fp(hx + hw, hy), fp(hx + hw, hy, 200), fp(hx, hy + hd, 200)].map((p) => p.join(',')).join(' ')}"/>`, ladder(LX, LY, 'x', -60, 66, WOOD, 17));

  // the floor leaves the front of the bedroom open
  const rim = [fp(T, 330), ...Array.from({ length: 15 }, (_, i) => fp(T + S * (i / 14) ** 2, T + S * (1 - i / 14) ** 2)), fp(330, T)];
  const under = (pts: typeof rim, c: string) => Poly([...pts, ...pts.map(([x, y]): [number, number] => [x, y + 46]).reverse()], c, NO);
  const top = path([fp(0, 0), fp(0, 330), ...rim, fp(330, 0)]);
  return sky + glazing + LW.on(wallOf('#f3e4ea') + nook) + RW.on(wallOf('#faeaef')) +
    lights([CX, 262], [62, 610], 14, 8) + lights([CX, 262], [1258, 610], 14, 8) +
    under(rim.slice(0, 9), '#b88a9d') + under(rim.slice(8), '#d8a0b1') + L(path(rim.map(([x, y]): [number, number] => [x, y + 46])), INK, 3) +
    clip(`<path d="${top} Z"/>`, floor(boards('#f5dec0', [0, 0, 330, 330], 9))) + L(path([fp(0, 330), fp(0, 0), fp(330, 0)]), INK, 2.5) + edge(rim, ['icing', CREAM]) +
    step + hatch + bookcase +
    ([[453, 476, 17, MINT], [588, 545, 22, GOLD], [755, 485, 17, PINK]] as const).map(([x, y, r, c]) => L(`M${x} -160 V${y - r}`, '#c9aaa5', 3) + soft(x, y, r, c, 5)).join('');
}

const myroomBg = (open: boolean) => bedroom(open) + (open ? G(loft(), 'translate(0 -680)') : '');

export const myroom: SceneDef = {
  id: 'myroom',
  name: 'My room',
  mat: '#8f9be0',
  picture: SMALL,
  background: (open = false) => framed(open ? BIG_UP : SMALL, myroomBg(open)),
  stickers: [
    obj('room-bed', 'Bed', prop.bed(), [-150, -140, 300, 220], 1.05),
    obj('room-teddy', 'Teddy bear', prop.teddy(), [14, 6, 92, 136], 0.75),
    obj('room-lamp', 'Bedside lamp', prop.bedsideLamp(), [-70, -110, 140, 150], 0.9),
    obj('room-shelf', 'Bookshelf', prop.bookshelf(), [-95, -210, 190, 270], 0.95),
    obj('room-toys', 'Toy chest', prop.toyChest(), [-106, -110, 212, 170], 0.85),
    obj('room-blocks', 'Building blocks', prop.buildingBlocks(), [-60, -110, 120, 150], 0.75),
    obj('room-desk', 'Desk', prop.desk(), [-135, -110, 270, 190], 0.95),
    obj('room-beanbag', 'Beanbag', prop.beanbag(), [2, 2, 118, 96], 1.2),
    obj('room-rug', 'Star rug', prop.rug(), [-138, -80, 276, 160], 1.1),
    obj('room-cactus', 'Cactus friend', prop.cactus(), [2, -4, 114, 152], 0.6),
  ],
  // only props: the player's own character is the one who lives here
  extended: {
    place: 'the star loft',
    picture: BIG_UP,
    stickers: [
      obj('room-telescope', 'Telescope', prop.telescope(), [2, 14, 122, 162], 0.85),
      obj('room-tent', 'Play tent', prop.playTent(), [-104, -228, 208, 264], 1),
      obj('room-chair', 'Desk chair', prop.deskChair(), [-68, -152, 136, 200], 0.9),
      obj('room-cushions', 'Star cushions', prop.starCushions(), [6, 1, 108, 142], 0.85),
      obj('room-rocket', 'Toy rocket', prop.toyRocket(), [4, 2, 112, 156], 0.8),
      obj('room-planet', 'Toy planet', prop.toyPlanet(), [-1, 16, 122, 136], 0.75),
    ],
  },
  extras: [
    char('room-cat', 'Cat waving', { sp: 'cat', body: ['hoodie', '#6bc5a5'], hat: 'bow', pose: 'wave' }),
    char('room-dog', 'Dog with a balloon', { sp: 'dog', body: ['tee', '#fbd677'], hat: 'cap', held: 'balloon' }),
  ],
};
