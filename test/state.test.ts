import { beforeEach, expect, test } from 'vitest';
import { ROOM, viewOf } from '../src/art/iso';
import { SceneStore, savedStickers } from '../src/state';

const open = () => new SceneStore('world', 'room', new Set(['a', 'b']), viewOf(ROOM));
const saved = () => savedStickers('world', 'room').map((p) => [p.sid, p.x]);

beforeEach(() => localStorage.clear());

test('a sticker added during a drag is saved with it, as one undo step', () => {
  const store = open();
  const a = store.get(store.add('a', 600, 600, 1))!;
  store.begin();
  a.x = 650;
  store.add('b', 500, 600, 1);
  expect(store.busy).toBe(true);
  a.x = 700;
  store.end();
  expect(saved()).toEqual([['a', 700], ['b', 500]]);
  store.undo();
  expect(saved()).toEqual([['a', 600]]);
  store.redo();
  expect(saved()).toEqual([['a', 700], ['b', 500]]);
});

test('a change without a drag is saved right away', () => {
  const store = open();
  store.add('a', 600, 600, 1);
  expect(store.busy).toBe(false);
  expect(saved()).toEqual([['a', 600]]);
});

test('a scene is stale only after another tab saved it', () => {
  const store = open(), other = open();
  expect(store.stale).toBe(false);
  store.add('a', 600, 600, 1);
  expect(store.stale).toBe(false);
  expect(other.stale).toBe(true);
  expect(open().stale).toBe(false);
});
