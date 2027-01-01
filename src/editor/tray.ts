// The stickers in the drawer. Drag one onto the stage, or tap it to drop it in view. The player's own sticker has
// a fixed place at the front. A drawer at the bottom has one row, and shows either the characters or the things. In the world each sticker can be used once, and leaves a faint shape behind. In
// creative mode (store.copies) they are pads that never run out.

import { isCharacter } from '../art/animals/base';
import type { StickerDef } from '../art/types';
import { playSfx } from '../sfx';
import type { SceneStore } from '../state';
import { esc, swallowClick } from '../ui';
import { TOUCH, stickerInner, type Stage } from './stage';

const TAP_SLOP = 8;

export function thumb(def: StickerDef) {
  const [x, y, w, h] = def.box;
  const pad = 8;
  return `<svg viewBox="${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}" aria-hidden="true">
    <g transform="translate(${x + w / 2} ${y + h / 2})">${stickerInner(def)}</g></svg>`;
}

export type Kind = 'characters' | 'things';
const kindOf = (d: StickerDef): Kind => (isCharacter(d) ? 'characters' : 'things');

export interface TrayOpts {
  /** the player's sticker */
  me?: StickerDef;
  /** the scene's bonus sticker, shown as a mystery until unlocked */
  bonus?: StickerDef;
  /** can the bonus sticker be used yet? */
  unlocked?: () => boolean;
  /** tapping the locked bonus sticker */
  onLocked?: () => void;
  /** the drawer now shows this kind, where it has room for only one */
  onKind?: (kind: Kind) => void;
}

export function buildTray(el: HTMLElement, stickers: StickerDef[], store: SceneStore, stage: Stage, signal: AbortSignal, opts: TrayOpts = {}) {
  const { me, bonus, unlocked = () => true, onLocked, onKind } = opts;
  /** the bonus slot stays a mystery until unlocked, unless it is already in the scene */
  const isLocked = (sid: string) => sid === bonus?.id && !unlocked() && !store.isUsed(sid);
  let wasLocked = bonus ? isLocked(bonus.id) : false;

  const slot = (d: StickerDef) => `<button type="button" class="slot${d === bonus ? ' bonus' : ''}" data-kind="${kindOf(d)}" data-sid="${d.id}" title="${esc(d.name)}" aria-label="${esc(d.name)}">
    ${thumb(d)}</button>`;
  el.innerHTML = `${me ? `<div class="me">${slot(me)}</div>` : ''}<div class="tray"></div>`;
  const tray = el.querySelector<HTMLElement>('.tray')!;
  let slots = new Map<string, HTMLButtonElement>();
  let byId = new Map<string, StickerDef>();
  /** a new sticker to scroll to as soon as the sheet can be seen */
  let waiting: string | undefined;

  const refresh = () => {
    if (!store.copies) for (const [sid, b] of slots) {
      const used = store.isUsed(sid);
      b.classList.toggle('used', used);
      b.setAttribute('aria-pressed', String(used));
    }
    if (bonus) {
      const b = slots.get(bonus.id)!, locked = isLocked(bonus.id);
      b.classList.toggle('locked', locked);
      b.title = locked ? 'Mystery bonus sticker' : bonus.name;
      b.setAttribute('aria-label', b.title);
      if (wasLocked && !locked) {
        b.classList.add('fresh');
        waiting = bonus.id;
      }
      wasLocked = locked;
    }
  };
  const off = store.onChange(refresh);
  signal.addEventListener('abort', off);

  /** Both kinds are always in the sheet; the styles hide the other one where there is a choice. */
  const setKind = (kind: Kind) => {
    el.dataset.show = kind;
    el.scrollTo(0, 0);
    onKind?.(kind);
  };

  let drag: {
    sid: string; pid: number; x0: number; y0: number; ghost?: HTMLDivElement; btn: HTMLButtonElement;
    /** small stickers float this many pixels above a finger, so they stay visible */
    lift: number;
    /** the sound of taking it was played */
    taken?: boolean;
  } | null = null;

  /** A finger that moves along the drawer starts a drag too, until the browser sees that it is scrolling. */
  const mayScroll = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return false;
    const dx = Math.abs(e.clientX - drag!.x0), dy = Math.abs(e.clientY - drag!.y0);
    return getComputedStyle(drag!.btn).touchAction === 'pan-y' ? dy >= dx : dx >= dy;
  };

  const removeGhost = () => {
    drag?.ghost?.remove();
    drag?.btn.classList.remove('lifting');
    drag = null;
  };

  /** Fill the drawer with these stickers. `fresh` ones just arrived: they wiggle, and reveal() scrolls to them. */
  const show = (list: StickerDef[], fresh: StickerDef[] = []) => {
    removeGhost(); // the sticker being dragged may not be in the new list
    if (bonus) list = [...list, bonus];
    tray.innerHTML = list.map(slot).join('');
    slots = new Map([...el.querySelectorAll<HTMLButtonElement>('.slot')].map((b) => [b.dataset.sid!, b]));
    byId = new Map([...(me ? [me] : []), ...list].map((d) => [d.id, d]));
    tray.scrollTo(0, 0);
    el.scrollTo(0, 0);
    waiting = undefined;
    refresh();
    for (const d of fresh) slots.get(d.id)?.classList.add('fresh');
    if (fresh.length) waiting = fresh[0].id;
  };
  /** Scroll to a sticker that just arrived, unless the sheet is still hidden. */
  const reveal = () => {
    if (!waiting || !el.clientHeight) return;
    const kind = kindOf(byId.get(waiting)!);
    if (el.dataset.show !== kind) setKind(kind);
    slots.get(waiting)?.scrollIntoView({ block: 'start', inline: 'start', behavior: 'smooth' });
    waiting = undefined;
  };
  // without a sticker of their own, the player finds no characters in My room
  setKind(me || stickers.some(isCharacter) ? 'characters' : 'things');
  show(stickers);

  /** A tap on something that can't be placed (again). */
  const special = (sid: string) => {
    if (isLocked(sid)) onLocked?.();
    else if (!store.copies && store.isUsed(sid)) store.select(store.byStickerId(sid)!.id);
    else return false;
    return true;
  };
  const place = (def: StickerDef, x: number, y: number) => {
    playSfx('place');
    return store.add(def.id, x, y, def.scale);
  };
  const drop = (def: StickerDef) => {
    const { x, y } = stage.dropPoint();
    return place(def, x, y);
  };

  const slotAt = (e: Event) => (e.target as Element).closest<HTMLButtonElement>('.slot');
  el.addEventListener('pointerdown', (e) => {
    const btn = slotAt(e);
    if (!btn || drag || (e.button !== 0 && e.pointerType === 'mouse')) return;
    drag = { sid: btn.dataset.sid!, pid: e.pointerId, x0: e.clientX, y0: e.clientY, btn, lift: 0 };
    btn.setPointerCapture(e.pointerId);
  }, { signal });

  el.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < TAP_SLOP) return;
      if (isLocked(drag.sid) || (!store.copies && store.isUsed(drag.sid))) return removeGhost();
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
    if (!drag.taken && !mayScroll(e)) {
      drag.taken = true;
      playSfx('take');
    }
    const y = e.clientY - drag.lift;
    drag.ghost.style.transform = `translate(${e.clientX}px, ${y}px) translate(-50%, -50%)`;
    drag.ghost.classList.toggle('over', stage.contains(e.clientX, y));
  }, { signal });

  el.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const { sid, ghost, lift } = drag, def = byId.get(sid)!;
    removeGhost();
    if (!ghost) {
      swallowClick(); // the tools or the wishes may appear under the finger
      if (!special(sid)) drop(def);
    } else if (stage.contains(e.clientX, e.clientY - lift)) {
      const { x, y } = stage.toScene(e.clientX, e.clientY - lift);
      place(def, x, y);
    }
  }, { signal });

  // a click without a pointer: Enter, the space bar, or a screen reader. There is no other way to select a copy
  // without a pointer, so the new sticker is selected right away.
  el.addEventListener('click', (e) => {
    const btn = slotAt(e);
    if (btn && e.detail === 0 && !special(btn.dataset.sid!)) store.select(drop(byId.get(btn.dataset.sid!)!));
  }, { signal });

  // the browser took over (e.g. the drawer started scrolling), or the finger was let go outside the drawer's reach
  for (const type of ['pointerup', 'pointercancel'] as const) window.addEventListener(type, (e) => {
    if (e.pointerId === drag?.pid) removeGhost();
  }, { signal });
  signal.addEventListener('abort', removeGhost);

  return { show, reveal, setKind };
}
