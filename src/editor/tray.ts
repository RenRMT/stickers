// The sticker sheet. Drag a sticker onto the stage (or tap it to drop it near the middle).
// Each sticker can be used once; used slots show an empty "peeled" outline.

import type { StickerDef } from '../art/types';
import type { SceneStore } from '../state';
import { FLOOR_CENTER } from '../art/iso';
import { stickerInner, type Stage } from './stage';

const TAP_SLOP = 8;

function thumb(def: StickerDef) {
  const [x, y, w, h] = def.box;
  const pad = 8;
  return `<svg viewBox="${x - pad} ${y - pad} ${w + pad * 2} ${h + pad * 2}" aria-hidden="true">
    <g transform="translate(${x + w / 2} ${y + h / 2})">${stickerInner(def)}</g></svg>`;
}

export function buildTray(el: HTMLElement, stickers: StickerDef[], store: SceneStore, stage: Stage, signal: AbortSignal) {
  el.innerHTML = stickers
    .map(
      (d) => `<button class="slot" data-sid="${d.id}" title="${d.name}" aria-label="${d.name}">
        <span class="peel"></span>${thumb(d)}</button>`,
    )
    .join('');

  const slots = new Map<string, HTMLButtonElement>();
  el.querySelectorAll<HTMLButtonElement>('.slot').forEach((b) => slots.set(b.dataset.sid!, b));
  const byId = new Map(stickers.map((d) => [d.id, d]));

  const refresh = () => {
    for (const [sid, b] of slots) {
      const used = store.isUsed(sid);
      b.classList.toggle('used', used);
      b.setAttribute('aria-pressed', String(used));
      b.classList.toggle('selected', !!store.selected && store.byStickerId(sid)?.id === store.selected);
    }
  };
  const off = store.onChange(refresh);
  signal.addEventListener('abort', off);
  refresh();

  let drag: {
    sid: string; pid: number; x0: number; y0: number; ghost?: HTMLDivElement; btn: HTMLButtonElement;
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
    if (store.isUsed(sid)) {
      // tapping a used sticker selects it on the stage
      store.select(store.byStickerId(sid)!.id);
      return;
    }
    drag = { sid, pid: e.pointerId, x0: e.clientX, y0: e.clientY, btn };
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
      drag.ghost = g;
      drag.btn.classList.add('lifting');
    }
    drag.ghost.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    drag.ghost.classList.toggle('over', stage.contains(e.clientX, e.clientY));
  }, { signal });

  el.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const def = byId.get(drag.sid)!;
    if (!drag.ghost) {
      // tap: drop near the middle of the floor with a little jitter
      const j = () => (Math.random() - 0.5) * 240;
      store.add(def.id, FLOOR_CENTER[0] + j(), FLOOR_CENTER[1] + j() * 0.6, def.scale);
    } else if (stage.contains(e.clientX, e.clientY)) {
      const { x, y } = stage.toScene(e.clientX, e.clientY);
      store.add(def.id, x, y, def.scale);
    }
    removeGhost();
  }, { signal });

  // the browser took over (e.g. the sheet started scrolling)
  el.addEventListener('pointercancel', removeGhost, { signal });
  signal.addEventListener('abort', removeGhost);
}
