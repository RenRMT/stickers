// Draws the pictures on the tiles of the sticker maker. Every tile shows the whole character with one choice made, so
// drawing all of them at once would hold up a phone. Tiles that look the same as before are left alone; the others
// follow a few at a time, the ones in view first.

import { char, type AnimalSpec } from '../art/animals/base';
import type { StickerDef } from '../art/types';
import { measureStickers } from '../editor/stage';
import { thumb } from '../editor/tray';

export interface Tile {
  button: HTMLElement;
  spec: AnimalSpec;
  /** the part of the sticker to show; all of it if left out */
  box?: StickerDef['box'];
}

/** Tiles drawn before the browser gets a turn. */
const BATCH = 6;
const MAX_CACHE = 300;

const keyOf = ({ spec, box }: Tile) => JSON.stringify([spec, box]);

/** Returns a function that brings these tiles up to date. Calling it again replaces the tiles that still had to be drawn. */
export function tileArtist(panel: HTMLElement, signal: AbortSignal) {
  const cache = new Map<string, string>();
  /** what each tile shows now */
  const shown = new WeakMap<HTMLElement, string>();
  let todo: Array<{ tile: Tile; key: string }> = [];
  let cancel = () => {};

  const draw = (batch: typeof todo) => {
    const defs = batch.filter(({ key }) => !cache.has(key)).map(({ tile, key }) => {
      const def = char('tile', '', tile.spec);
      return { key, def: tile.box ? { ...def, box: tile.box } : def, whole: !tile.box };
    });
    measureStickers(defs.filter((d) => d.whole).map((d) => d.def));
    for (const { key, def } of defs) cache.set(key, thumb(def));
    for (const { tile, key } of batch) {
      tile.button.innerHTML = cache.get(key)!;
      shown.set(tile.button, key);
    }
    for (const key of cache.keys()) {
      if (cache.size <= MAX_CACHE) break;
      cache.delete(key);
    }
  };

  const inView = ({ button }: Tile) => {
    const top = button.offsetTop - panel.scrollTop;
    return top + button.offsetHeight > 0 && top < panel.clientHeight;
  };

  const later = (idle: boolean) => {
    if (idle && 'requestIdleCallback' in window) {
      const id = requestIdleCallback(step, { timeout: 500 });
      cancel = () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(step, idle ? 30 : 0);
      cancel = () => clearTimeout(id);
    }
  };
  const step = () => {
    const near = todo.filter(({ tile }) => inView(tile)), batch = (near.length ? near : todo).slice(0, BATCH);
    todo = todo.filter((t) => !batch.includes(t));
    draw(batch);
    if (todo.length) later(near.length <= BATCH);
  };

  signal.addEventListener('abort', () => cancel());

  return (tiles: Tile[]) => {
    cancel();
    todo = tiles.map((tile) => ({ tile, key: keyOf(tile) })).filter(({ tile, key }) => shown.get(tile.button) !== key);
    if (!todo.length) return;
    // first show what the tap did
    const id = requestAnimationFrame(() => later(false));
    cancel = () => cancelAnimationFrame(id);
  };
}
