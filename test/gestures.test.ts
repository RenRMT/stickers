import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { ROOM, viewOf } from '../src/art/iso';
import { attachGestures } from '../src/editor/gestures';
import type { Stage } from '../src/editor/stage';
import { SceneStore, savedStickers } from '../src/state';

/** A stage where one scene unit is one pixel. */
function setup() {
  const store = new SceneStore('world', 'room', new Set(['a']), viewOf(ROOM));
  const sticker = () => store.placed[0];
  store.add('a', 600, 600, 1);
  const svg = Object.assign(document.createElement('div'), { setPointerCapture() {} });
  const stage = {
    svg, store, zoom: 1, onHandle: () => false, grab: sticker, pick: sticker, lift() {}, lockHandle() {},
    toScene: (x: number, y: number) => ({ x, y }), clamp: (x: number, y: number) => ({ x, y }),
  } as unknown as Stage;
  const ctrl = new AbortController();
  const finish = attachGestures(stage, document.createElement('div'), ctrl.signal);
  const send = (type: string, x: number) =>
    svg.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { pointerId: 1, pointerType: 'touch', button: 0, clientX: x, clientY: 600 }));
  const wheel = () => svg.dispatchEvent(Object.assign(new Event('wheel', { cancelable: true }), { deltaY: -100 }));
  return { store, sticker, finish, send, wheel, ctrl };
}
const saved = () => savedStickers('world', 'room')[0];

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

test('undo during a drag goes back to where the drag started', () => {
  const { store, sticker, finish, send } = setup();
  send('pointerdown', 600);
  send('pointermove', 620);
  send('pointermove', 700);
  finish();
  store.undo();
  send('pointermove', 750); // the finger is still down
  send('pointerup', 750);
  expect(sticker().x).toBe(600);
  expect(saved().x).toBe(600);
});

test('turns of the wheel are one undo step', () => {
  const { store, sticker, wheel } = setup();
  store.select(sticker().id);
  wheel();
  wheel();
  wheel();
  expect(store.busy).toBe(true);
  vi.advanceTimersByTime(300);
  expect(store.busy).toBe(false);
  expect(saved().s).toBeCloseTo(1.06 ** 3);
  store.undo();
  expect(saved().s).toBe(1);
});

test('a drag right after the wheel, and the wheel during a drag, are saved', () => {
  const { store, sticker, send, wheel } = setup();
  store.select(sticker().id);
  wheel();
  send('pointerdown', 600);
  send('pointermove', 620);
  wheel();
  vi.advanceTimersByTime(400);
  expect(store.busy).toBe(true);
  send('pointermove', 700);
  send('pointerup', 700);
  expect(saved().x).toBe(sticker().x);
  expect(saved().x).toBeGreaterThan(660);
});

test('leaving the page saves the gesture in progress', () => {
  const { store, sticker, wheel, ctrl } = setup();
  store.select(sticker().id);
  wheel();
  ctrl.abort();
  expect(saved().s).toBeCloseTo(1.06);
});
