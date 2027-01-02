// Easter eggs in the editor, called "wishes" in the app: evaluates the scene's eggs after every finished
// change, draws their effects on the stage, records which ones came true, and tells the player in pictures:
// with buttons on the ribbon at the top, on the card behind it, and in short news under it.

import { artUrl } from '../art/map';
import { SCENES } from '../art/scenes';
import type { SceneDef, StickerDef } from '../art/types';
import { World, geo, type EggDef, type Geo, type Kind } from '../eggs/engine';
import { WISHES_NEEDED, canChoose, foundEggs, isAvailable, isExtended, nextPlace, offer, openScenes, recordEggs } from '../progress';
import { object } from '../shelf';
import type { SceneStore } from '../state';
import { isGuided } from '../tutorial';
import { felt, icon, sewn } from '../ui';
import { SVGNS, type Stage } from './stage';
import { thumb } from './tray';

const KIND: Record<Kind, string> = {
  near: 'Close together',
  facing: 'Looking at something',
  inside: 'In or on something',
  group: 'All together',
};

const button = (on: boolean, size: number) => `<svg width="${size}" height="${size}" viewBox="-12.5 -12.5 25 25" aria-hidden="true">${sewn(on, 0, 0)}</svg>`;
const mystery = '<span class="mystery">?</span>';

export interface EggsHandle {
  /** every wish came true, so the bonus sticker is available */
  unlocked(): boolean;
  /** show the card with the wishes */
  open(): void;
}

export function mountEggs(
  root: HTMLElement, scene: SceneDef, store: SceneStore, stage: Stage, defs: Map<string, StickerDef>,
  signal: AbortSignal,
  /** the first wish came true: show the extended scene */
  onExtend: () => void,
): EggsHandle {
  const eggs = scene.eggs ?? [];
  if (!eggs.length) return { unlocked: () => false, open: () => {} };

  const found = foundEggs(scene);
  const unlocked = () => found.size === eggs.length;
  /** a wish that needs stickers of the extended scene has no hint until that is there */
  const isLater = (e: EggDef) => !found.has(e.id) && !isAvailable(scene, e);
  const more = scene.extended;
  let extended = isExtended(scene);

  root.querySelector('.stage-wrap')!.insertAdjacentHTML('beforeend', `
    <button type="button" class="veil" aria-label="Close my wishes" tabindex="-1" hidden></button>
    <button type="button" class="ribbon tap" aria-haspopup="dialog" aria-expanded="false" title="My wishes"></button>
    <div class="news" role="status"></div>
    <div class="wishes" role="dialog" aria-label="My wishes" tabindex="-1" hidden></div>`);
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const ribbon = $<HTMLButtonElement>('.ribbon'), card = $('.wishes'), veil = $('.veil'), news = $('.news');

  // --- ribbon ------------------------------------------------------------------------
  const renderRibbon = () => {
    // two buttons on each side of the gift
    const at = eggs.map((_, i) => (i < eggs.length / 2 ? 31 + i * 30 : 165 - (eggs.length - 1 - i) * 30));
    ribbon.setAttribute('aria-label', `My wishes: ${found.size} of ${eggs.length} came true`);
    ribbon.innerHTML = `<svg viewBox="0 0 196 66" aria-hidden="true"><g filter="url(#stk)">
        <path d="M5 17H191L182 33 191 49H5L14 33Z" fill="#fbe6c2" stroke="#5e4238" stroke-width="3" stroke-linejoin="round"/></g>
        ${at.map((x, i) => sewn(i < found.size, x, 33, 9)).join('')}</svg>${object('gift', 50)}`;
  };

  // --- card --------------------------------------------------------------------------
  let chosen: EggDef | undefined;
  const tile = (sid: string | null) => {
    const def = sid && defs.get(sid);
    return `<span class="tile">${def ? thumb(def) : mystery}</span>`;
  };
  const renderCard = () => {
    const rows = eggs.map((e, i) => {
      const done = found.has(e.id), later = isLater(e);
      const seen = (n: 0 | 1) => (done || (!later && e.clue === n) ? e.cast[n] : null);
      return `<button type="button" class="wish tap" data-wish="${i}" aria-pressed="${e === chosen}" aria-label="${done ? `${e.title}, came true` : later ? 'A wish for later' : `${KIND[e.kind]}: ${e.hint}`}">
        ${tile(seen(0))}${later ? '<b class="dots">…</b>' : icon(e.kind)}${tile(seen(1))}${button(done, 44)}</button>`;
    }).join('');
    // what comes after this place is up to the player
    const next = nextPlace(scene), isOpenEnded = !next && !scene.event && openScenes().length < SCENES.length;
    const place = next && artUrl(`place-${next.id}`) ? `<img src="${artUrl(`place-${next.id}`)}" alt="">` : isOpenEnded ? mystery : '';
    const count = (i: number): string => button(i < found.size, 28);
    const last = Array.from({ length: Math.max(0, eggs.length - WISHES_NEEDED) }, (_, i) => count(WISHES_NEEDED + i)).join('');
    const bonus = scene.bonus && (unlocked() ? thumb(scene.bonus) : mystery);
    const told = `${more && !extended ? 'The first wish makes this place bigger. ' : ''}${next ? `${next.name} is open.` : isOpenEnded ? 'Three wishes let you choose the next place.' : ''} All four give a bonus sticker.`;
    card.innerHTML = `<svg class="tip" width="40" height="22" viewBox="0 0 40 22" aria-hidden="true"><path d="M2 22 20 3 38 22" fill="#fbe6c2" stroke="#5e4238" stroke-width="3" stroke-linejoin="round"/></svg>
      <div class="patch"><div class="scroll">${rows}
        <p class="riddle" aria-live="polite">${!chosen ? '' : isLater(chosen) ? 'First make another wish come true.' : found.has(chosen.id) ? chosen.title : chosen.hint}</p>
        <div class="track" role="img" aria-label="${told.trim()}">${[0, 1, 2].map((i) => count(i)).join('')}${place}${last}<span class="tile bonus">${bonus ?? ''}</span></div>
      </div></div>`;
  };

  const setOpen = (open: boolean) => {
    if (open === !card.hidden) return;
    if (open) {
      store.select(null);
      chosen = eggs.find((e) => !found.has(e.id) && !isLater(e)) ?? eggs[0];
      renderCard();
    }
    card.hidden = veil.hidden = !open;
    ribbon.setAttribute('aria-expanded', String(open));
    (open ? card : ribbon).focus({ preventScroll: true });
    // the ids in a hidden copy of a sticker would break the clip paths of the copy in the drawer
    if (!open) card.innerHTML = '';
  };
  ribbon.addEventListener('click', () => setOpen(!!card.hidden), { signal });
  veil.addEventListener('click', () => setOpen(false), { signal });
  card.addEventListener('click', (e) => {
    const i = (e.target as Element).closest<HTMLElement>('[data-wish]')?.dataset.wish;
    if (!i) return;
    chosen = eggs[+i];
    renderCard();
    card.querySelector<HTMLElement>(`[data-wish="${i}"]`)!.focus({ preventScroll: true });
  }, { signal });
  window.addEventListener('keydown', (e) => {
    if (card.hidden) return;
    if (e.key === 'Escape') setOpen(false);
    // the shortcuts of the editor wait until the card is closed
    if (e.key !== 'Tab') e.stopImmediatePropagation();
  }, { signal });

  // --- news --------------------------------------------------------------------------
  const queue: Array<{ html: string; ms: number }> = [];
  let showing = false;
  const nextNews = () => {
    const item = queue.shift();
    showing = !!item;
    if (!item || signal.aborted) return;
    news.innerHTML = item.html;
    const el = news.firstElementChild!;
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => { el.remove(); nextNews(); }, 300);
    }, item.ms);
  };
  const tell = (html: string, text: string, ms = 2800) => {
    queue.push({ html: `<div class="patch">${html}<span class="sr-only">${text}</span></div>`, ms });
    if (!showing) nextNews();
  };

  const tellWish = (e: EggDef, hit: Geo[], also = '') => {
    // of a big group, show the stickers that stand for it on the card
    const [a, b] = [...hit].sort((x, y) => +e.cast.includes(y.p.sid) - +e.cast.includes(x.p.sid));
    tell(`<span class="tile">${thumb(a.def)}</span>${icon(e.kind)}<span class="tile">${thumb(b.def)}</span>${button(true, 48)}`, `A wish came true: ${e.title}.${also}`);
  };

  // --- evaluation + effects ------------------------------------------------------------
  const layer = stage.svg.querySelector<SVGGElement>('#fx')!;
  const shown = new Map<string, { svg: string; ids: string[]; node: SVGGElement }>();
  /** eggs active after the previous evaluation: only a fresh activation counts as a discovery */
  let wasActive = new Set<string>();

  const evaluate = () => {
    const geos: Geo[] = [];
    store.placed.forEach((p, i) => {
      const d = defs.get(p.sid);
      if (d) geos.push(geo(p, d, i));
    });
    const world = new World(geos);
    const now = new Map<string, Geo[]>();
    for (const e of eggs) {
      const hit = e.test(world);
      if (hit) now.set(e.id, hit);
    }

    for (const [id, s] of shown) if (!now.has(id)) { s.node.remove(); shown.delete(id); }
    for (const e of eggs) {
      const hit = now.get(e.id);
      if (!hit) continue;
      const svg = e.fx(hit), ids = hit.map((g) => g.p.id);
      const cur = shown.get(e.id);
      if (cur && cur.svg === svg) {
        cur.ids = ids;
        cur.node.style.display = '';
        continue;
      }
      cur?.node.remove();
      const node = document.createElementNS(SVGNS, 'g');
      node.setAttribute('class', 'egg');
      node.innerHTML = svg;
      layer.appendChild(node);
      shown.set(e.id, { svg, ids, node });
    }

    const fresh = eggs.filter((e) => now.has(e.id) && !wasActive.has(e.id) && !found.has(e.id));
    wasActive = new Set(now.keys());
    if (!fresh.length) return;
    const couldChoose = canChoose();
    for (const e of fresh) found.add(e.id);
    recordEggs(scene, fresh.map((e) => e.id));
    renderRibbon();
    const grows = more && !extended && isExtended(scene);
    fresh.forEach((e, i) => tellWish(e, now.get(e.id)!, grows && !i ? ` You found ${more.place}, with new stickers.` : ''));
    if (grows) {
      extended = true;
      queueMicrotask(() => !signal.aborted && onExtend()); // after the page is complete
    }
    if (unlocked() && scene.bonus) {
      tell(`${eggs.map(() => button(true, 38)).join('')}<span class="tile bonus">${thumb(scene.bonus)}</span>`,
        `All wishes came true! Your bonus sticker is ${scene.bonus.name}.`, 5000);
      queueMicrotask(() => store.emit()); // let the drawer show the new sticker
    }
    // in the tutorial the balloon brings this news
    if (!couldChoose && canChoose() && !isGuided()) {
      tell(`<span class="offer">${offer().map((s) => `<img src="${artUrl(`place-${s.id}`)}" alt="">`).join('')}</span><a class="tap" href="#/world" aria-label="Choose a new place on the map" title="Go to the map">${felt('go', 'green', 78)}</a>`,
        'You can choose a new place!', 9000);
    }
  };

  /** While a sticker is being changed, hide the effects attached to it until it is let go. */
  const hideMoving = () => {
    const id = store.moving ?? store.selected;
    for (const s of shown.values()) s.node.style.display = id && s.ids.includes(id) ? 'none' : '';
  };

  const off = store.onChange(() => (store.busy ? hideMoving() : evaluate()));
  signal.addEventListener('abort', () => off());
  renderRibbon();
  evaluate();

  return { unlocked, open: () => setOpen(true) };
}
