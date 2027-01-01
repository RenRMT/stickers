import { describe, expect, test } from 'vitest';
import { THEMES, islandSvg } from '../src/art/ground';
import { ISLANDS, MAP_W, balloonAt, layout, type Island, type Spot } from '../src/art/islands';
import { SPOTS, artUrl } from '../src/art/map';
import { ALL_SCENES, BALLOON, SCENES } from '../src/art/scenes';
import { backdropUrl } from '../src/art/scenes/backdrop';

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
  ['the real map', ISLANDS],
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

test('every scene is on the map once, in the order in which they open, and My room is the first', () => {
  expect(ISLANDS.flatMap((i) => i.places)).toEqual(SCENES.map((s) => s.id));
  expect(ISLANDS[0].places[0]).toBe('myroom');
  // the start of the way: at the bottom, on the left
  const { myroom, ...others } = SPOTS;
  for (const s of Object.values(others)) expect(s.y).toBeLessThan(myroom.y);
  expect(myroom.x).toBe(Math.min(...Object.values(SPOTS).map((s) => s.x)));
});

test('the list of islands makes sense', () => {
  for (const s of ALL_SCENES) expect(artUrl(`place-${s.id}`), s.id).toBeTruthy();
  for (const { places, water = [], theme = 'meadow' } of ISLANDS) {
    expect(places.length).toBeGreaterThan(0);
    for (const id of water) expect(places).toContain(id);
    expect(Object.keys(THEMES)).toContain(theme);
  }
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
  expect(SPOTS[BALLOON.id]).toBeUndefined();
});
