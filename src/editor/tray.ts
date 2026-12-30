// The sticker sheet. Drag a sticker onto the stage (or tap it to drop it in view).
// In the world each sticker can be used once; used slots show an empty "peeled" outline. In creative
// mode (store.copies) the sheet never runs out.

import type { StickerDef } from '../art/types';
import type { SceneStore } from '../state';
import { esc } from '../ui';
import { TOUCH, stickerInner, type Stage } from './stage';

const TAP_SLOP = 8;

export function thumb(def: StickerDef) {
  const [x, y, w, h] = def.box;
  const pad = 8;
  return `<svg viewBox="${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}" aria-hidden="true">
    <g transform="translate(${x + w / 2} ${y + h / 2})">${stickerInner(def)}</g></svg>`;
}

export interface TrayOpts {
  /** the scene's bonus sticker, shown as a mystery until unlocked */
  bonus?: StickerDef;
  /** can the bonus sticker be used yet? */
  unlocked?: () => boolean;
  /** tapping the locked bonus sticker */
  onLocked?: () => void;
}

export function buildTray(el: HTMLElement, stickers: StickerDef[], store: SceneStore, stage: Stage, signal: AbortSignal, opts: TrayOpts = {}) {
  const { bonus, unlocked = () => true, onLocked } = opts;
  /** the bonus slot stays a mystery until unlocked, unless it is already in the scene */
  const isLocked = (sid: string) => sid === bonus?.id && !unlocked() && !store.isUsed(sid);
  let wasLocked = bonus ? isLocked(bonus.id) : false;

  const slots = new Map<string, HTMLButtonElement>();
  let byId = new Map<string, StickerDef>();

  const refresh = () => {
    for (const [sid, b] of slots) {
      const used = !store.copies && store.isUsed(sid);
      b.classList.toggle('used', used);
      if (!store.copies) b.setAttribute('aria-pressed', String(used));
      b.classList.toggle('selected', store.get(store.selected)?.sid === sid);
    }
    if (bonus) {
      const b = slots.get(bonus.id)!, locked = isLocked(bonus.id);
      b.classList.toggle('locked', locked);
      b.title = locked ? 'Mystery bonus sticker' : bonus.name;
      b.setAttribute('aria-label', b.title);
      if (wasLocked && !locked) {
        b.classList.add('fresh');
        b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
      }
      wasLocked = locked;
    }
  };
  const off = store.onChange(refresh);
  signal.addEventListener('abort', off);

  /** Fill the sheet with these stickers. `fresh` ones just arrived: scroll to them and make them wiggle. */
  const show = (list: StickerDef[], fresh: StickerDef[] = []) => {
    if (bonus) list = [...list, bonus];
    el.innerHTML = list
      .map(
        (d) => `<button class="slot${d === bonus ? ' bonus' : ''}" data-sid="${d.id}" title="${esc(d.name)}" aria-label="${esc(d.name)}">
          <span class="peel"></span>${thumb(d)}</button>`,
      )
      .join('');
    slots.clear();
    el.querySelectorAll<HTMLButtonElement>('.slot').forEach((b) => slots.set(b.dataset.sid!, b));
    byId = new Map(list.map((d) => [d.id, d]));
    el.scrollTo(0, 0);
    refresh();
    for (const d of fresh) slots.get(d.id)?.classList.add('fresh');
    slots.get(fresh[0]?.id)?.scrollIntoView({ block: 'start', inline: 'start', behavior: 'smooth' });
  };
  show(stickers);

  let drag: {
    sid: string; pid: number; x0: number; y0: number; ghost?: HTMLDivElement; btn: HTMLButtonElement;
    /** small stickers float this many pixels above a finger, so they stay visible */
    lift: number;
  } | null = null;

  const removeGhost = () => {
    drag?.ghost?.remove();
    drag?.btn.classList.remove('lifting');
    drag = null;
  };

  el.addEventListener('pointerdown', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('.slot');
    if (!btn || (e.button !== 0 && e.pointerType === 'mouse')) return;
    const sid = btn.dataset.sid!;
    if (isLocked(sid)) {
      onLocked?.();
      return;
    }
    if (!store.copies && store.isUsed(sid)) {
      // tapping a used sticker selects it on the stage
      store.select(store.byStickerId(sid)!.id);
      return;
    }
    drag = { sid, pid: e.pointerId, x0: e.clientX, y0: e.clientY, btn, lift: 0 };
    btn.setPointerCapture(e.pointerId);
  }, { signal });

  el.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < TAP_SLOP) return;
      const def = byId.get(drag.sid)!;
      const ppu = stage.pxPerUnit();
      const g = document.createElement('div');
      g.className = 'drag-ghost';
      const w = def.box[2] * def.scale * ppu, h = def.box[3] * def.scale * ppu;
      g.style.width = `${w + 16 * def.scale * ppu}px`;
      g.style.height = `${h + 16 * def.scale * ppu}px`;
      g.innerHTML = thumb(def);
      document.body.appendChild(g);
      if (e.pointerType !== 'mouse' && Math.min(w, h) < TOUCH) drag.lift = h / 2 + 28;
      drag.ghost = g;
      drag.btn.classList.add('lifting');
    }
    const y = e.clientY - drag.lift;
    drag.ghost.style.transform = `translate(${e.clientX}px, ${y}px) translate(-50%, -50%)`;
    drag.ghost.classList.toggle('over', stage.contains(e.clientX, y));
  }, { signal });

  el.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const def = byId.get(drag.sid)!;
    if (!drag.ghost) {
      const { x, y } = stage.dropPoint();
      store.add(def.id, x, y, def.scale);
    } else if (stage.contains(e.clientX, e.clientY - drag.lift)) {
      const { x, y } = stage.toScene(e.clientX, e.clientY - drag.lift);
      store.add(def.id, x, y, def.scale);
    }
    removeGhost();
  }, { signal });

  // the browser took over (e.g. the sheet started scrolling)
  el.addEventListener('pointercancel', removeGhost, { signal });
  signal.addEventListener('abort', removeGhost);

  return { show };
}
