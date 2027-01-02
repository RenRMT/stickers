import { describe, expect, test } from 'vitest';
import { THEMES, islandSvg } from '../src/art/ground';
import { EXTRA_SIZE, MAP_W, SLOTS, WATER, balloonAt, emptySpot, islandsFor, layout, type Island, type Spot } from '../src/art/islands';
import { artUrl, landArt, mapFor } from '../src/art/map';
import { ALL_SCENES, BALLOON, SCENES } from '../src/art/scenes';
import { backdropUrl } from '../src/art/scenes/backdrop';

/** How many places fit on the islands in SLOTS. */
const ROOM = SLOTS.reduce((n, s) => n + s.size, 0);

type Hit = Pick<Spot, 'hit'>;
const overlap = ({ hit: a }: Hit, { hit: b }: Hit) =>
  a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

/** An island with `n` places; those with a number in `water` are in the water. */
const make = (name: string, n: number, water: number[] = []): Island => {
  const places = Array.from({ length: n }, (_, i) => `${name}${i}`);
  return { places, water: places.filter((_, i) => water.includes(i)) };
};
const sizes = Array.from({ length: 9 }, (_, i) => i + 1);
const maps: [string, Island[]][] = [
  ...sizes.map((n): [string, Island[]] => [`${n} on land`, [make('a', n)]]),
  ...sizes.map((n): [string, Island[]] => [`${n}, the last in the water`, [make('a', n, [n - 1])]]),
  ['a row in the water', [make('a', 4, [2, 3])]],
  ['many islands', sizes.map((n) => make(`i${n}-`, n, [n >> 1]))],
  ['the real map', islandsFor(SCENES.map((s) => s.id), SCENES.length)],
  ['a new game', islandsFor(['myroom'], SCENES.length)],
  ['a few places', islandsFor(['myroom', 'pirate', 'beach', 'vet', 'underwater'], SCENES.length)],
];

describe.each(maps)('a map with %s', (_, islands) => {
  const { spots, eventSpot, grounds, height } = layout(islands);
  const all = [eventSpot, ...Object.values(spots)];

  test('has room for every place', () => {
    expect(Object.keys(spots)).toEqual(islands.flatMap((i) => i.places));
    for (const { hit: [x, y, w, h] } of all) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(x + w).toBeLessThanOrEqual(MAP_W);
      expect(y + h).toBeLessThanOrEqual(height);
    }
    all.forEach((a, i) => all.slice(i + 1).forEach((b) => expect(overlap(a, b)).toBe(false)));
  });

  test('has room for the balloon at every place, without covering one', () => {
    for (const s of Object.values(spots)) {
      const balloon = balloonAt(s), [x, y, w, h] = balloon.hit;
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(x + w).toBeLessThanOrEqual(MAP_W);
      expect(y + h).toBeLessThanOrEqual(height);
      for (const other of all) expect(overlap(balloon, other)).toBe(false);
    }
  });

  test('has sea between the islands, and the event island at the bottom', () => {
    expect(grounds).toHaveLength(islands.length + 1);
    grounds.slice(1).forEach((g, i) => expect(g.bottom).toBeLessThan(grounds[i].top));
    for (const s of Object.values(spots)) expect(s.y).toBeLessThan(eventSpot.y);
    expect(grounds.map((g) => g.event)).toEqual([true, ...islands.map(() => false)]);
  });

  test('can be drawn, the same every time', () => {
    grounds.forEach((g, i) => {
      const svg = islandSvg(g, i);
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(islandSvg(g, i)).toBe(svg);
    });
  });
});

test('there is a spot for every scene, and My room is the first', () => {
  expect(Object.keys(mapFor([], SCENES.length).spots)).toHaveLength(SCENES.length);
  // fewer scenes than spots would leave clouds that never clear
  expect(ROOM).toBeLessThanOrEqual(SCENES.length);
  expect(SCENES[0].id).toBe('myroom');
  // the start of the way: at the bottom, on the left
  const { myroom, ...others } = mapFor(['myroom'], SCENES.length).spots;
  for (const s of Object.values(others)) expect(s.y).toBeLessThan(myroom.y);
  expect(myroom.x).toBe(Math.min(...Object.values(others).map((s) => s.x), myroom.x));
});

test('scenes that do not fit get new islands above the others', () => {
  const sizes = (total: number) => islandsFor([], total).map((i) => i.places.length), fixed = SLOTS.map((s) => s.size);
  expect(sizes(ROOM)).toEqual(fixed);
  expect(sizes(ROOM + 1)).toEqual([...fixed, 1]);
  expect(sizes(ROOM + EXTRA_SIZE)).toEqual([...fixed, EXTRA_SIZE]);
  expect(sizes(ROOM + EXTRA_SIZE + 2)).toEqual([...fixed, EXTRA_SIZE, 2]);
});

test('the places are in the order of the player, and the rest is empty', () => {
  const ids = Object.keys(mapFor(['myroom', 'school', 'beach'], SCENES.length).spots);
  expect(ids.slice(0, 3)).toEqual(['myroom', 'school', 'beach']);
  expect(ids.slice(3)).toEqual(Array.from({ length: SCENES.length - 3 }, (_, i) => emptySpot(i + 3)));
});

test('the places in the water fit on every combination of spots', () => {
  const overlaps: string[] = [], n = SCENES.length;
  for (let a = 1; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
    const route = Array.from({ length: n }, (_, i) => (i === a ? 'beach' : i === b ? 'pirate' : i === c ? 'underwater' : emptySpot(i)));
    const { spots, eventSpot, height } = layout(islandsFor(route, n)), list = Object.values(spots), all = [eventSpot, ...list];
    const bad = list.some((s, i) => {
      const balloon = balloonAt(s), [x, y, w, h] = s.hit;
      // places further away can't touch
      const near = all.slice(Math.max(0, i - 3), i + 5);
      return x < 0 || y < 0 || x + w > MAP_W || y + h > height || near.some((o) => (o !== s && overlap(o, s)) || overlap(balloon, o));
    });
    if (bad) overlaps.push(`${a},${b},${c}`);
  }
  expect(overlaps).toEqual([]);
});

test('a place in the water can be drawn on every spot', () => {
  for (let i = 1; i < SCENES.length; i++) {
    const route = Array.from({ length: i }, (_, k) => (k ? emptySpot(k) : 'myroom'));
    layout(islandsFor([...route, 'pirate', 'beach'], SCENES.length)).grounds.forEach((g, no) => expect(islandSvg(g, no)).not.toMatch(/NaN|undefined|Infinity/));
  }
});

test('a new place changes only the picture of its own island', () => {
  const images = (route: string[]) => landArt(mapFor(route, SCENES.length)).match(/href="[^"]+"/g)!.slice(1);
  const before = images(['myroom', 'garden']), after = images(['myroom', 'garden', 'beach']);
  expect(before).toHaveLength(islandsFor([], SCENES.length).length + 1);
  expect(after.map((svg, i) => svg === before[i])).toEqual(before.map((_, i) => i !== 1));
});

test('the lists make sense', () => {
  for (const s of ALL_SCENES) expect(artUrl(`place-${s.id}`), s.id).toBeTruthy();
  for (const id of WATER) expect(SCENES.map((s) => s.id)).toContain(id);
  for (const { theme = 'meadow' } of SLOTS) expect(Object.keys(THEMES)).toContain(theme);
});

// also those that no island uses yet
test.each(Object.entries(THEMES))('the %s theme has all its scenery, and can be drawn', (theme, { decorations, parasols }) => {
  const files = Object.keys(import.meta.glob('../src/assets/map/scenery/*.svg')).map((path) => path.replace(/^.*\/|\.svg$/g, ''));
  for (const name of [...decorations.flatMap(([names]) => names), ...parasols]) expect(files).toContain(name);
  layout([{ ...make('a', 5, [4]), theme }]).grounds.forEach((g, i) => expect(islandSvg(g, i)).not.toMatch(/NaN|undefined|Infinity/));
});

test('the balloon is no place: it has a picture, but no wishes and no spot of its own', () => {
  expect(backdropUrl(BALLOON.id, 'small')).toBeTruthy();
  expect(ALL_SCENES).not.toContain(BALLOON);
  expect(SCENES).not.toContain(BALLOON);
});
