import { beforeEach, describe, expect, test, vi } from 'vitest';
import { isCharacter } from '../src/art/animals/base';
import { ALL_SCENES } from '../src/art/scenes';
import { World, geo } from '../src/eggs/engine';
import { AVATAR_ID } from '../src/world';
import { sampleAvatar } from '../src/avatar';

beforeEach(() => localStorage.clear());

test('only animals that act like people are characters', () => {
  const defs = new Map(ALL_SCENES.flatMap((s) => [...s.stickers, ...s.extended!.stickers]).map((d) => [d.id, d]));
  const things = ['gar-bee', 'hh-bat', 'hh-ghost', 'pir-parrot', 'sea-jelly', 'sea-octopus', 'sea-robot', 'mus-robot-wave', 'room-teddy'];
  for (const id of things) expect(isCharacter(defs.get(id)!), id).toBe(false);
  expect(isCharacter(defs.get('gar-cat-net')!)).toBe(true);
  expect(isCharacter(sampleAvatar())).toBe(true);
});

describe.each(ALL_SCENES.map((s) => [s.id, s] as const))('the wishes of %s', (id, scene) => {
  const eggs = scene.eggs!;
  // the only character of My room is the player's own: it may take part in every wish
  const alone = id === 'myroom';
  const small = new Set([AVATAR_ID, ...scene.stickers.map((d) => d.id)]);
  const large = new Set(scene.extended!.stickers.map((d) => d.id));
  const defs = new Map([sampleAvatar(), ...scene.stickers, ...scene.extended!.stickers].map((d) => [d.id, d]));

  test('two need the small scene, one the large scene, and one both', () => {
    const needs = eggs.map((e) => [...new Set(e.ways.map((all) => {
      const way = alone ? all.filter((sid) => sid !== AVATAR_ID) : all;
      for (const sid of way) expect(small.has(sid) || large.has(sid), sid).toBe(true);
      return [way.some((s) => small.has(s)) && 'small', way.some((s) => large.has(s)) && 'large'].filter(Boolean).join('+');
    }))]);
    expect(needs).toEqual([['small'], ['small'], ['large'], ['small+large']]);
  });

  test('each needs a character, and no sticker is in two', () => {
    for (const e of eggs) for (const way of e.ways) expect(way.some((sid) => isCharacter(defs.get(sid)!)), `${e.id}: ${way}`).toBe(true);
    const used = eggs.flatMap((e) => [...new Set(e.ways.flat())]).filter((sid) => !alone || sid !== AVATAR_ID);
    expect(used.filter((sid, i) => used.indexOf(sid) !== i)).toEqual([]);
  });

  test('each comes true when its stickers are arranged for it', () => {
    for (const e of eggs) {
      const placed = e.demo((sid) => {
        const d = defs.get(sid)!;
        return [(d.box[2] * d.scale) / 2, (d.box[3] * d.scale) / 2];
      }, 660, 900);
      const world = new World(placed.map((d, i) => geo({ id: `${i}`, sid: d.sid, x: d.x, y: d.y, r: 0, s: defs.get(d.sid)!.scale, f: !!d.f }, defs.get(d.sid)!, i)));
      const hit = e.test(world);
      expect(hit, e.id).not.toBeNull();
      expect(e.fx(hit!)).not.toBe('');
    }
  });

  test('one makes the scene bigger, three give a choice of places, and four give the bonus sticker', async () => {
    vi.resetModules(); // start without progress
    // a game in which this is the newest place, and everything before it is finished
    const room = ALL_SCENES[0], event = id === 'newyear' || id === 'haunted';
    if (!alone && !event) localStorage.setItem('stickers:v3:progress', JSON.stringify({ route: ['myroom', id], wishes: { myroom: room.eggs!.map((e) => e.id) } }));
    const { canChoose, isAvailable, isComplete, isExtended, recordEggs } = await import('../src/progress');
    const { ALL_SCENES: scenes } = await import('../src/art/scenes');
    const scene = scenes.find((s) => s.id === id)!, eggs = scene.eggs!;
    const state = () => ({ available: eggs.filter((e) => isAvailable(scene, e)).length, big: isExtended(scene), bonus: isComplete(scene) });
    const seen = [state()], choice = [canChoose()];
    for (const e of eggs) {
      recordEggs(scene, [e.id]);
      seen.push(state());
      choice.push(canChoose());
    }
    expect(seen).toEqual([
      { available: 2, big: false, bonus: false },
      { available: 4, big: true, bonus: false },
      { available: 4, big: true, bonus: false },
      { available: 4, big: true, bonus: false },
      { available: 4, big: true, bonus: true },
    ]);
    // an event is not on the way
    expect(choice).toEqual(event ? [false, false, false, false, false] : [false, false, false, true, true]);
  });
});
