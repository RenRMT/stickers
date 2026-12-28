// Pointer handling on the stage: tap-select, drag, rotate/scale handle, two-finger pinch/rotate,
// mouse-wheel scale/rotate. Works the same for mouse, pen and touch via Pointer Events.

import { WORLD } from '../world';
import type { Stage } from './stage';

const MIN_S = 0.2, MAX_S = 3.5;
const clampS = (s: number) => Math.max(MIN_S, Math.min(MAX_S, s));
const deg = (rad: number) => (rad * 180) / Math.PI;

type Pt = { x: number; y: number };

type Mode =
  | { kind: 'none' }
  | { kind: 'drag'; pid: number; dx: number; dy: number }
  | { kind: 'rotate'; a0: number; d0: number; r0: number; s0: number }
  | { kind: 'pinch'; a: number; b: number; v0: Pt; m0: Pt; x0: number; y0: number; r0: number; s0: number };

export function attachGestures(stage: Stage, signal: AbortSignal) {
  const { svg, store } = stage;
  const pointers = new Map<number, Pt>();
  let mode: Mode = { kind: 'none' };

  const startDrag = (pid: number) => {
    const p = store.get(store.selected);
    const pt = pointers.get(pid);
    if (!p || !pt) return (mode = { kind: 'none' });
    mode = { kind: 'drag', pid, dx: p.x - pt.x, dy: p.y - pt.y };
  };

  const startPinch = () => {
    const p = store.get(store.selected);
    const ids = [...pointers.keys()];
    if (!p || ids.length < 2) return;
    const A = pointers.get(ids[0])!, B = pointers.get(ids[1])!;
    mode = {
      kind: 'pinch', a: ids[0], b: ids[1],
      v0: { x: B.x - A.x, y: B.y - A.y }, m0: { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 },
      x0: p.x, y0: p.y, r0: p.r, s0: p.s,
    };
  };

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const pt = stage.toScene(e.clientX, e.clientY);
    pointers.set(e.pointerId, pt);
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();

    if (pointers.size === 2 && store.selected) {
      startPinch();
      return;
    }
    if (pointers.size > 1) return;

    const target = e.target as Element;
    const handle = target.closest<SVGGElement>('[data-handle]')?.dataset.handle;
    const sel = store.get(store.selected);
    if (handle && sel) {
      if (handle === 'delete') {
        store.remove(sel.id);
        mode = { kind: 'none' };
        return;
      }
      store.begin();
      mode = { kind: 'rotate', a0: Math.atan2(pt.y - sel.y, pt.x - sel.x), d0: Math.hypot(pt.x - sel.x, pt.y - sel.y), r0: sel.r, s0: sel.s };
      return;
    }

    const node = target.closest<SVGGElement>('.placed');
    if (node?.dataset.id) {
      store.select(node.dataset.id);
      store.begin();
      startDrag(e.pointerId);
      return;
    }
    store.select(null);
    mode = { kind: 'none' };
  }, { signal });

  svg.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const pt = stage.toScene(e.clientX, e.clientY);
    pointers.set(e.pointerId, pt);
    const p = store.get(store.selected);
    if (!p) return;

    if (mode.kind === 'drag' && e.pointerId === mode.pid) {
      p.x = Math.max(0, Math.min(WORLD, pt.x + mode.dx));
      p.y = Math.max(0, Math.min(WORLD, pt.y + mode.dy));
    } else if (mode.kind === 'rotate') {
      const a = Math.atan2(pt.y - p.y, pt.x - p.x);
      p.r = mode.r0 + deg(a - mode.a0);
      p.s = clampS((mode.s0 * Math.hypot(pt.x - p.x, pt.y - p.y)) / Math.max(1, mode.d0));
      if (e.shiftKey) p.r = Math.round(p.r / 15) * 15;
    } else if (mode.kind === 'pinch') {
      const A = pointers.get(mode.a), B = pointers.get(mode.b);
      if (!A || !B) return;
      const v = { x: B.x - A.x, y: B.y - A.y };
      const m = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
      p.s = clampS((mode.s0 * Math.hypot(v.x, v.y)) / Math.max(1, Math.hypot(mode.v0.x, mode.v0.y)));
      p.r = mode.r0 + deg(Math.atan2(v.y, v.x) - Math.atan2(mode.v0.y, mode.v0.x));
      p.x = mode.x0 + (m.x - mode.m0.x);
      p.y = mode.y0 + (m.y - mode.m0.y);
    } else return;
    store.emit();
  }, { signal });

  const up = (e: PointerEvent) => {
    if (!pointers.delete(e.pointerId)) return;
    if (mode.kind === 'pinch' && pointers.size === 1) {
      // continue as a one-finger drag with the remaining finger
      startDrag([...pointers.keys()][0]);
      return;
    }
    if (pointers.size === 0) {
      mode = { kind: 'none' };
      store.end();
    }
  };
  svg.addEventListener('pointerup', up, { signal });
  svg.addEventListener('pointercancel', up, { signal });

  // Desktop: wheel scales the selected sticker, shift+wheel rotates it.
  let wheelTimer = 0;
  svg.addEventListener('wheel', (e) => {
    const p = store.get(store.selected);
    if (!p) return;
    e.preventDefault();
    store.begin();
    if (e.shiftKey) p.r += e.deltaY > 0 ? 5 : -5;
    else p.s = clampS(p.s * (e.deltaY > 0 ? 0.94 : 1.06));
    store.emit();
    clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(() => store.end(), 300);
  }, { signal, passive: false });
}
