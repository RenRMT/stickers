import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { AnimalSpec } from '../src/art/animals/base';
import { tileArtist, type Tile } from '../src/studio/tiles';

const HATS = ['bow', 'cap'];
const box: Tile['box'] = [0, 0, 100, 100];
let buttons: HTMLElement[];
/** The tiles of a character with each hat. */
const tiles = (s: AnimalSpec) => buttons.map((button, i): Tile => ({ button, box, spec: { ...s, hat: HATS[i] } }));

beforeEach(() => {
  vi.useFakeTimers();
  buttons = HATS.map(() => document.createElement('button'));
});
afterEach(() => vi.useRealTimers());

test('only tiles that look different are drawn again', () => {
  const draw = tileArtist(document.createElement('div'), new AbortController().signal);
  draw(tiles({ sp: 'cat' }));
  expect(buttons[0].innerHTML).toBe(''); // the tap comes first
  vi.runAllTimers();
  const before = buttons.map((b) => b.firstElementChild);
  expect(before.every(Boolean)).toBe(true);
  draw(tiles({ sp: 'cat', hat: 'cap' }));
  vi.runAllTimers();
  expect(buttons.map((b) => b.firstElementChild)).toEqual(before);
  draw(tiles({ sp: 'bear' }));
  vi.runAllTimers();
  expect(buttons[0].firstElementChild).not.toBe(before[0]);
});

test('a new tap replaces the tiles that still had to be drawn', () => {
  const draw = tileArtist(document.createElement('div'), new AbortController().signal);
  draw(tiles({ sp: 'cat' }));
  vi.runAllTimers();
  const cat = buttons[0].innerHTML;
  draw(tiles({ sp: 'bear' }));
  draw(tiles({ sp: 'cat' }));
  vi.runAllTimers();
  expect(buttons[0].innerHTML).toBe(cat);
});

test('nothing is drawn after leaving the page', () => {
  const ctrl = new AbortController();
  tileArtist(document.createElement('div'), ctrl.signal)(tiles({ sp: 'cat' }));
  ctrl.abort();
  vi.runAllTimers();
  expect(buttons[0].innerHTML).toBe('');
});
