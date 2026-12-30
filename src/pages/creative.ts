// My creations: photos of the unlocked scenes on a washing line. Pick one to decorate it.

import { CX, CY, viewBox } from '../art/iso';
import { SCENES } from '../art/scenes';
import type { SceneDef } from '../art/types';
import { avatarSticker } from '../avatar';
import { measureStickers, stickerInner, stickerTransform } from '../editor/stage';
import { lookOf, openScenes, unlockedScenes } from '../progress';
import { moreCloud, shelf } from '../shelf';
import { savedStickers } from '../state';
import { unlockedStickers } from '../unlocks';

/** The part of a scene on its photo: the middle of the room. */
const CROP = 1040;
const PEG = '<svg class="peg" viewBox="0 0 20 38" aria-hidden="true"><rect x="3" y="2" width="14" height="34" rx="5" fill="#e3bd90" stroke="#5e4238" stroke-width="2.8"/><path d="M10 3v32" stroke="#b98a5e" stroke-width="2.4"/><path d="M3 14h14" stroke="#5e4238" stroke-width="2.6"/></svg>';
const LINE = `<svg class="line" viewBox="0 0 390 48" preserveAspectRatio="none" aria-hidden="true">${[['#5e4238', 7], ['#fff3df', 3.2]].map(([c, w]) =>
  `<path d="M-6 6Q195 44 396 6" fill="none" stroke="${c}" stroke-width="${w}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>`;

export function mountCreative(root: HTMLElement, signal: AbortSignal) {
  const me = avatarSticker();
  const defs = new Map([...(me ? [me] : []), ...unlockedStickers().flatMap((g) => g.stickers)].map((d) => [d.id, d]));

  const photo = (s: SceneDef) => {
    const placed = savedStickers('creative', s.id).filter((p) => defs.has(p.sid));
    measureStickers(placed.map((p) => defs.get(p.sid)!));
    return `<a class="photo tap" href="#/creative/${s.id}" aria-label="${s.name}" title="${s.name}" draggable="false">
      <svg class="gingham" style="--mat:${s.mat}" viewBox="${viewBox({ x: CX - CROP / 2, y: CY - CROP * 0.42, w: CROP, h: CROP })}" aria-hidden="true">${lookOf(s).background}${placed.map((p) =>
        `<g transform="${stickerTransform(p)}">${stickerInner(defs.get(p.sid)!)}</g>`).join('')}</svg></a>`;
  };
  const items = unlockedScenes().map(photo);
  if (openScenes().length < SCENES.length) items.push(moreCloud('More places to find in My world'));

  root.innerHTML = `
    <div class="page creations gingham">
      <main><h1 class="sr-only">My creations</h1><div class="lines"></div></main>
      ${shelf('creations')}
    </div>`;
  const lines = root.querySelector('.lines')!;
  const wide = matchMedia('(min-width: 700px)');
  const hang = () => {
    const n = wide.matches ? 4 : 2;
    lines.innerHTML = Array.from({ length: Math.ceil(items.length / n) }, (_, i) =>
      `<div class="hanging" style="--n:${n}">${LINE}${items.slice(i * n, (i + 1) * n).map((p) => `<div class="pegged">${PEG}${p}</div>`).join('')}</div>`).join('');
  };
  hang();
  wide.addEventListener('change', hang, { signal });
}
