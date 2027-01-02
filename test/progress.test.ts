import { beforeEach, expect, test, vi } from 'vitest';

/** Every tab has its own copy of the module, and shares the storage. */
const tab = async () => {
  vi.resetModules();
  const { SCENES } = await import('../src/art/scenes');
  return { ...(await import('../src/progress')), SCENES, room: SCENES[0], second: SCENES[1] };
};

type Tab = Awaited<ReturnType<typeof tab>>;
type Scene = Tab['room'];
const ids = (scenes: Scene[]) => scenes.map((s) => s.id);
const finish = (t: Tab, s: Scene) => t.recordEggs(s, s.eggs!.slice(0, t.WISHES_NEEDED).map((e) => e.id));

beforeEach(() => localStorage.clear());

test('a tab keeps the progress that another tab saved', async () => {
  const a = await tab(), b = await tab();
  const [one, two] = a.room.eggs!.map((e) => e.id);
  a.recordEggs(a.room, [one]);
  a.markSeen(a.room);
  b.recordEggs(b.room, [two]);
  b.markSeen(b.second);
  const later = await tab();
  expect(later.foundEggs(later.room)).toEqual(new Set([one, two]));
  expect([later.room, later.second].every(later.isSeen)).toBe(true);
});

test('syncProgress catches up, and tells only once that something is new', async () => {
  const a = await tab(), b = await tab();
  expect(b.syncProgress()).toBe(false);
  finish(a, a.room);
  const chosen = a.offer()[0];
  expect(a.choosePlace(chosen)).toBe(true);
  expect(ids(b.openScenes())).toEqual(['myroom']);
  expect(b.syncProgress()).toBe(true);
  expect(ids(b.openScenes())).toEqual(['myroom', chosen.id]);
  expect(b.syncProgress()).toBe(false);
});

test('a new game has only My room, and three wishes give a choice', async () => {
  const t = await tab();
  expect(ids(t.openScenes())).toEqual(['myroom']);
  for (const e of t.room.eggs!.slice(0, 2)) t.recordEggs(t.room, [e.id]);
  expect(t.canChoose()).toBe(false);
  expect(t.offer()).toEqual([]);
  expect(t.choosePlace(t.second)).toBe(false);
  t.recordEggs(t.room, [t.room.eggs![2].id]);
  expect(t.canChoose()).toBe(true);
  expect(new Set(ids(t.offer())).size).toBe(3);
  expect(ids(t.offer())).not.toContain('myroom');
  // nothing opens by itself
  expect(ids(t.openScenes())).toEqual(['myroom']);
});

test('the choice stays the same after a reload, and only those places can be chosen', async () => {
  const a = await tab();
  finish(a, a.room);
  const offered = ids(a.offer()), b = await tab();
  expect(ids(b.offer())).toEqual(offered);
  const other = b.SCENES.find((s) => s !== b.room && !offered.includes(s.id))!;
  expect(b.choosePlace(other)).toBe(false);
  const [first, second] = b.offer();
  expect(b.choosePlace(first)).toBe(true);
  expect(b.nextPlace(b.room)).toBe(first);
  expect(b.nextPlace(first)).toBeUndefined();
  // one at a time
  expect(b.choosePlace(second)).toBe(false);
  expect(ids((await tab()).openScenes())).toEqual(['myroom', first.id]);
});

test('every place can be opened, and the ones that were not chosen come back', async () => {
  const t = await tab(), sizes: number[] = [], seen = new Map<string, number>();
  for (let s: Scene | undefined = t.room; s; ) {
    finish(t, s);
    const offered = t.offer();
    sizes.push(offered.length);
    for (const id of ids(offered)) seen.set(id, (seen.get(id) ?? 0) + 1);
    s = offered[0];
    if (s) expect(t.choosePlace(s)).toBe(true);
  }
  expect(sizes).toEqual([...Array(t.SCENES.length - 3).fill(3), 2, 1, 0]);
  expect(new Set(ids(t.openScenes()))).toEqual(new Set(ids(t.SCENES)));
  expect(t.canChoose()).toBe(false);
  expect(Math.max(...seen.values())).toBeGreaterThan(1);
});

test('another game gets another choice', async () => {
  const offers = new Set<string>();
  for (let seed = 0; seed < 20; seed++) {
    localStorage.setItem('stickers:v3:progress', JSON.stringify({ seed }));
    const t = await tab();
    finish(t, t.room);
    offers.add(ids(t.offer()).join());
  }
  expect(offers.size).toBeGreaterThan(10);
});

test('when two tabs choose, the second one sees what the first one chose', async () => {
  const a = await tab();
  finish(a, a.room);
  a.offer();
  const b = await tab(), [one, two] = ids(b.offer());
  expect(a.choosePlace(a.SCENES.find((s) => s.id === one)!)).toBe(true);
  expect(b.choosePlace(b.SCENES.find((s) => s.id === two)!)).toBe(false);
  expect(ids(b.openScenes())).toEqual(['myroom', one]);
});

test('a damaged save, or one with an unknown place, still starts in My room', async () => {
  localStorage.setItem('stickers:v3:progress', JSON.stringify({ route: ['gone', 'vet', 'vet', 3], seed: 'x' }));
  expect(ids((await tab()).openScenes())).toEqual(['myroom', 'vet']);
  localStorage.setItem('stickers:v3:progress', '{');
  expect(ids((await tab()).openScenes())).toEqual(['myroom']);
});

test('saves from before the choice are removed, and nothing else', async () => {
  for (const k of ['stickers:v1:x', 'stickers:v2:progress', 'stickers:v3:avatar', 'other']) localStorage.setItem(k, '1');
  (await tab()).dropOldSaves();
  expect(['stickers:v1:x', 'stickers:v2:progress', 'stickers:v3:avatar', 'other'].map((k) => localStorage.getItem(k))).toEqual([null, null, '1', '1']);
});
