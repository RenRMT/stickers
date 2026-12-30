// Easter eggs in the editor, called "wishes" in the app: evaluates the scene's eggs after every finished
// change, draws their effects on the stage, records which ones came true, and announces what that unlocks.

import type { SceneDef, StickerDef } from '../art/types';
import { World, geo, type Geo, type Kind } from '../eggs/engine';
import { WISHES_NEEDED, foundEggs, isExtended, nextScene, recordEggs, secretWish } from '../progress';
import type { SceneStore } from '../state';
import { SVGNS, type Stage } from './stage';
import { icon } from '../ui';
import { thumb } from './tray';

const KIND: Record<Kind, string> = {
  near: 'Close together',
  facing: 'Looking at something',
  inside: 'In or on something',
  group: 'All together',
};

/** Gift box: the toolbar, toast and card icon for wishes. Box and lid take the CSS fill. */
export const SURPRISE_ICON =
  '<svg class="gift" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11 H19.5 V20.5 H4.5 Z"/><path d="M3 7.5 H21 V11 H3 Z"/>' +
  '<path style="fill:none" d="M12 7.5 V20.5 M12 7.5 C10.5 3.5 6 3.5 7 6 C7.6 7.3 10 7.5 12 7.5 C14 7.5 16.4 7.3 17 6 C18 3.5 13.5 3.5 12 7.5"/></svg>';

export interface EggsHandle {
  /** every wish came true, so the bonus sticker is available */
  unlocked(): boolean;
  /** show the list of wishes */
  open(): void;
}

export function mountEggs(
  root: HTMLElement, scene: SceneDef, store: SceneStore, stage: Stage, defs: Map<string, StickerDef>,
  signal: AbortSignal,
  /** the secret wish came true: show the extended scene */
  onExtend: () => void,
): EggsHandle {
  const eggs = scene.eggs ?? [];
  if (!eggs.length) return { unlocked: () => false, open: () => {} };

  const found = foundEggs(scene);
  const unlocked = () => found.size === eggs.length;
  const next = nextScene(scene);
  const enough = () => found.size >= WISHES_NEEDED;
  /** the last wish stays a secret until the others came true */
  const secret = secretWish(scene)!;
  const more = scene.extended;
  let extended = isExtended(scene);

  // --- header button + panel ---------------------------------------------------------
  root.querySelector('.bar h1')!.insertAdjacentHTML('afterend', `
    <div class="eggs">
      <button class="btn egg-btn" aria-expanded="false" aria-haspopup="dialog" title="My wishes" aria-label="My wishes">${SURPRISE_ICON}<span class="n"></span></button>
      <div class="egg-panel" role="dialog" aria-label="My wishes" hidden></div>
    </div>`);
  const wrap = root.querySelector<HTMLElement>('.eggs')!;
  const btn = wrap.querySelector<HTMLButtonElement>('.egg-btn')!;
  const panel = wrap.querySelector<HTMLElement>('.egg-panel')!;

  const renderButton = () => {
    btn.querySelector('.n')!.textContent = `${found.size}/${eggs.length}`;
    btn.classList.toggle('done', unlocked());
  };

  const renderPanel = () => {
    const b = scene.bonus;
    panel.innerHTML = `
      <h2>My wishes</h2>
      <p class="sub">${next && !enough() ? `Make any ${WISHES_NEEDED} come true to open the next place on the map.` : 'Place stickers in just the right way to make them come true.'}</p>
      <ul>${eggs.map((e) => found.has(e.id)
        ? `<li class="found"><span class="mark">✓</span><span><b>${e.title}</b><small>${KIND[e.kind]}</small></span></li>`
        : e === secret && !enough()
          ? '<li><span class="mark">?</span><span>???<small>A secret wish</small></span></li>'
          : `<li><span class="mark">?</span><span>${e.hint}<small>${KIND[e.kind]}</small></span></li>`).join('')}
      </ul>
      ${more ? `<div class="more-row${extended ? ' open' : ''}">${icon(extended ? 'fit' : 'lock')}<span>${extended
        ? `You found <b>${more.place}</b>!`
        : 'The secret wish opens a <b>hidden part</b> of this place, with new stickers.'}</span></div>` : ''}
      ${b ? `<div class="bonus-row${unlocked() ? ' open' : ''}">${thumb(b)}<span>${unlocked()
        ? `<b>${b.name}</b> is waiting in <b>My stickers</b>!`
        : `Make all ${eggs.length} wishes come true for a bonus sticker.`}</span></div>` : ''}
      ${next && enough() ? `<a class="btn primary to-map" href="#/world">${next.name} is open! Go to the map</a>` : ''}`;
  };

  const setOpen = (open: boolean) => {
    if (open) renderPanel();
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(panel.hidden !== false), { signal });
  window.addEventListener('pointerdown', (e) => {
    if (!panel.hidden && !wrap.contains(e.target as Node)) setOpen(false);
  }, { signal });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  }, { signal });

  // --- toasts ------------------------------------------------------------------------
  const toasts = document.createElement('div');
  toasts.className = 'toasts';
  toasts.setAttribute('role', 'status');
  root.querySelector('.stage-wrap')!.appendChild(toasts);
  const queue: Array<{ html: string; ms: number }> = [];
  let showing = false;
  const nextToast = () => {
    const item = queue.shift();
    showing = !!item;
    if (!item || signal.aborted) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = item.html;
    toasts.appendChild(t);
    setTimeout(() => {
      t.classList.add('out');
      setTimeout(() => { t.remove(); nextToast(); }, 300);
    }, item.ms);
  };
  const toast = (html: string, ms = 2800) => {
    queue.push({ html, ms });
    if (!showing) nextToast();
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
    const before = found.size, wasExtended = extended;
    for (const e of fresh) {
      found.add(e.id);
      toast(`${SURPRISE_ICON}<span>A wish came true: <b>${e.title}</b> <small>${found.size} of ${eggs.length}</small></span>`);
    }
    recordEggs(scene, fresh.map((e) => e.id));
    extended = isExtended(scene);
    if (more && extended && !wasExtended) {
      toast(`${icon('fit')}<span>You found <b>${more.place}</b>, and ${more.stickers.length} new stickers!</span>`, 5000);
      queueMicrotask(() => !signal.aborted && onExtend()); // after the page is complete
    }
    renderButton();
    if (!panel.hidden) renderPanel();
    if (next && before < WISHES_NEEDED && enough()) {
      toast(`${SURPRISE_ICON}<span><b>${next.name}</b> is open!</span><a class="btn primary" href="#/world">Go to the map</a>`, 9000);
    }
    if (unlocked() && scene.bonus) {
      toast(`${thumb(scene.bonus)}<span>All wishes came true! <b>${scene.bonus.name}</b> is now in <b>My stickers</b>.</span>`);
      queueMicrotask(() => store.emit()); // let the tray show the new sticker
    }
  };

  /** While a sticker is being dragged, hide the effects attached to it until it is let go. */
  const hideMoving = () => {
    const sel = store.selected;
    for (const s of shown.values()) s.node.style.display = sel && s.ids.includes(sel) ? 'none' : '';
  };

  const off = store.onChange(() => (store.busy ? hideMoving() : evaluate()));
  signal.addEventListener('abort', () => off());
  renderButton();
  evaluate();

  return { unlocked, open: () => setOpen(true) };
}
