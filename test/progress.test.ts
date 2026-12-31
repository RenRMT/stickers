import { beforeEach, expect, test, vi } from 'vitest';

/** Every tab has its own copy of the module, and shares the storage. */
const tab = async () => {
  vi.resetModules();
  const { SCENES } = await import('../src/art/scenes');
  return { ...(await import('../src/progress')), room: SCENES[0], second: SCENES[1] };
};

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
  a.recordEggs(a.room, a.room.eggs!.map((e) => e.id));
  expect(b.isOpen(b.second)).toBe(false);
  expect(b.syncProgress()).toBe(true);
  expect(b.isOpen(b.second)).toBe(true);
  expect(b.syncProgress()).toBe(false);
});

test('a place that was open stays open when an update adds one before it', async () => {
  const { SCENES } = await import('../src/art/scenes');
  // the second place is new: no wishes came true there yet
  localStorage.setItem('stickers:v2:progress', JSON.stringify({
    wishes: { [SCENES[0].id]: SCENES[0].eggs!.map((e) => e.id) }, seen: [SCENES[0].id, SCENES[2].id], revealed: [SCENES[3].id],
  }));
  const a = await tab(), { SCENES: scenes } = await import('../src/art/scenes');
  expect(scenes.slice(0, 5).map(a.isOpen)).toEqual([true, true, true, true, false]);
});
