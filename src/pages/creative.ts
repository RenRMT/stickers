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

  /** The frame of a photo. The picture itself comes later, because drawing all of them takes a phone too long. */
  const frame = (s: SceneDef) => `<a class="photo tap" href="#/creative/${s.id}" aria-label="${s.name}" title="${s.name}" draggable="false">
      <svg class="gingham" data-scene="${s.id}" style="--mat:${s.mat}" viewBox="${viewBox({ x: CX - CROP / 2, y: CY - CROP * 0.42, w: CROP, h: CROP })}" aria-hidden="true"></svg></a>`;
  const picture = (s: SceneDef) => {
    const placed = savedStickers('creative', s.id).filter((p) => defs.has(p.sid));
    measureStickers(placed.map((p) => defs.get(p.sid)!));
    return lookOf(s).background + placed.map((p) => `<g transform="${stickerTransform(p)}">${stickerInner(defs.get(p.sid)!)}</g>`).join('');
  };
  const scenes = unlockedScenes();
  const items = scenes.map(frame);
  if (openScenes().length < SCENES.length) items.push(moreCloud('More places to find in My world'));

  root.innerHTML = `
    <div class="page creations gingham">
      <main><h1 class="sr-only">My creations</h1><div class="lines"></div></main>
      ${shelf('creations')}
    </div>`;
  const lines = root.querySelector('.lines')!;
  const pegged = items.map((p) => {
    const el = document.createElement('div');
    el.className = 'pegged';
    el.innerHTML = PEG + p;
    return el;
  });
  const wide = matchMedia('(min-width: 700px)');
  const hang = () => {
    const n = wide.matches ? 4 : 2;
    lines.innerHTML = Array.from({ length: Math.ceil(pegged.length / n) }, () => `<div class="hanging" style="--n:${n}">${LINE}</div>`).join('');
    pegged.forEach((p, i) => lines.children[Math.floor(i / n)].append(p));
  };
  hang();
  wide.addEventListener('change', hang, { signal });
  developPhotos(root.querySelector('main')!, [...lines.querySelectorAll<SVGSVGElement>('[data-scene]')],
    (svg) => (svg.innerHTML = picture(scenes.find((s) => s.id === svg.dataset.scene)!)), signal);
}

/** Draw the photos that are in view or close to it, one at a time, so the page keeps responding. */
function developPhotos(main: HTMLElement, photos: SVGSVGElement[], draw: (svg: SVGSVGElement) => void, signal: AbortSignal) {
  const near = new Set<SVGSVGElement>();
  let timer = 0;
  const next = () => {
    timer = 0;
    const svg = photos.find((p) => near.has(p));
    if (!svg) return;
    near.delete(svg);
    watcher.unobserve(svg);
    draw(svg);
    timer = window.setTimeout(next);
  };
  const watcher = new IntersectionObserver((seen) => {
    for (const { target, isIntersecting } of seen) near[isIntersecting ? 'add' : 'delete'](target as SVGSVGElement);
    timer ||= window.setTimeout(next);
  }, { root: main, rootMargin: '200px 0px' });
  photos.forEach((p) => watcher.observe(p));
  signal.addEventListener('abort', () => {
    watcher.disconnect();
    clearTimeout(timer);
  });
}
