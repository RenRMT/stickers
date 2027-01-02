import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Placed } from '../src/state';

const load = async () => {
  vi.resetModules();
  const tutorial = await import('../src/tutorial');
  return {
    ...tutorial, ...(await import('../src/progress')), ...(await import('../src/avatar')),
    ...(await import('../src/eggs/engine')), ...(await import('../src/world')),
  };
};
const KEY = 'stickers:v3:tutorial';

beforeEach(() => localStorage.clear());

test('a new game starts the tutorial, and it goes on until it ends', async () => {
  const a = await load();
  expect(a.isGuided()).toBe(false);
  a.startTutorial();
  expect(a.isGuided()).toBe(true);
  a.markSeen(a.ROOM);
  const b = await load();
  b.startTutorial();
  expect(b.isGuided()).toBe(true);
  b.endTutorial();
  b.startTutorial();
  expect(b.isGuided()).toBe(false);
});

test('on the map everything is open, and the hand helps until the first place is chosen', async () => {
  const a = await load();
  a.startTutorial();
  expect(a.isFirstChoice()).toBe(false);
  a.reachMap();
  const b = await load();
  b.startTutorial(); // after a reload
  expect([b.isGuided(), b.isFirstChoice()]).toEqual([false, true]);
  b.endTutorial();
  expect([b.isGuided(), b.isFirstChoice()]).toEqual([false, false]);
});

test('whoever played before there was a tutorial does not get it', async () => {
  const a = await load();
  a.saveAvatar({ name: 'Mo', spec: { sp: 'cat' } });
  a.startTutorial();
  expect(localStorage.getItem(KEY)).toBe(null);
  localStorage.clear();
  a.markSeen(a.ROOM);
  a.startTutorial();
  expect(localStorage.getItem(KEY)).toBe(null);
});

test('the mirror opens My sticker, and three wishes open My world', async () => {
  const t = await load();
  expect(t.mayMakeSticker()).toBe(false);
  localStorage.setItem(`stickers:v3:world:${t.ROOM.id}`, JSON.stringify({ placed: [{ id: 'm', sid: t.MIRROR, x: 600, y: 600, r: 0, s: 1, f: false }] }));
  expect(t.mayMakeSticker()).toBe(true);
  const ids = t.ROOM.eggs!.map((e) => e.id);
  t.recordEggs(t.ROOM, ids.slice(0, 2));
  expect(t.mayLeave()).toBe(false);
  t.recordEggs(t.ROOM, ids.slice(2, 3));
  expect(t.mayLeave()).toBe(true);
});

describe('following the hand', () => {
  /** Do what the hand shows, until it points at My world. */
  async function follow(start: (me: string) => Array<Partial<Placed> & { sid: string }> = () => []) {
    const t = await load(), { ROOM } = t, me = t.sampleAvatar();
    const defs = new Map([me, ...ROOM.stickers, ...ROOM.extended!.stickers].map((d) => [d.id, d]));
    const placed: Placed[] = start(t.AVATAR_ID).map((p, i) => ({ id: `s${i}`, x: 660, y: 900, r: 0, s: defs.get(p.sid)!.scale, f: false, ...p }));
    const found = new Set<string>(), did: string[] = [];
    for (let i = 0; i < 20; i++) {
      const big = found.size > 0;
      const m = t.nextMove(placed, defs, found, big ? ROOM.extended!.picture : ROOM.picture);
      did.push(m.do);
      if (m.do === 'world') return { found, did };
      if (m.do === 'place') {
        // only what is in the drawer by now
        expect([me, ...ROOM.stickers, ...(big ? ROOM.extended!.stickers : [])].map((d) => d.id)).toContain(m.sid);
        expect(placed.some((p) => p.sid === m.sid)).toBe(false);
        placed.push({ id: m.sid, sid: m.sid, x: m.x, y: m.y, r: 0, s: defs.get(m.sid)!.scale, f: false });
      } else if (m.do === 'move') Object.assign(placed.find((p) => p.id === m.id)!, { x: m.x, y: m.y });
      else if (m.do === 'front') placed.push(...placed.splice(placed.findIndex((p) => p.id === m.id), 1));
      const world = new t.World(placed.map((p, z) => t.geo(p, defs.get(p.sid)!, z)));
      for (const e of ROOM.eggs!) if (e.test(world)) found.add(e.id);
    }
    throw new Error(`no end: ${did}`);
  }

  test('first the mirror, then My sticker', async () => {
    const t = await load(), defs = new Map(t.ROOM.stickers.map((d) => [d.id, d]));
    const m = t.nextMove([], defs, new Set(), t.ROOM.picture);
    expect(m).toMatchObject({ do: 'place', sid: t.MIRROR });
    expect(t.nextMove([{ id: 'm', sid: t.MIRROR, x: 0, y: 0, r: 0, s: 1, f: false }], defs, new Set(), t.ROOM.picture)).toEqual({ do: 'sticker' });
  });

  test('makes three wishes come true', async () => {
    const { found, did } = await follow();
    expect([...found]).toEqual(['bed', 'hug', 'read']);
    expect(did).toEqual(['place', 'place', 'place', 'place', 'move', 'world']);
  });

  test.each([
    ['the sticker is turned around', (me: string) => [{ sid: me, f: true, x: 200, y: 500 }]],
    ['the sticker is upside down and big', (me: string) => [{ sid: me, r: 170, s: 2 }]],
    ['things stand at the edge', () => [{ sid: 'room-bed', x: 1250, y: 300 }, { sid: 'room-teddy', x: 30, y: 1200 }]],
    ['the sticker was there before the bed', (me: string) => [{ sid: me, x: 300, y: 1000 }, { sid: 'room-bed' , x: 800, y: 700 }]],
  ])('also when %s', async (_, start) => {
    expect((await follow(start)).found.size).toBeGreaterThanOrEqual(3);
  });
});
