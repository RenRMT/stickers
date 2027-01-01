// Pointer handling on the stage. One finger: tap to select, drag to move, drag the handle to
// resize + rotate, drag empty space to pan. Two fingers: zoom + pan the scene. Mouse wheel: resize
// or rotate the selected sticker, else zoom. Mouse, pen and touch all go through Pointer Events.

import { playSfx } from '../sfx';
import { swallowClick } from '../ui';
import type { Stage } from './stage';

const MIN_S = 0.2, MAX_S = 3.5;
const clampS = (s: number) => Math.max(MIN_S, Math.min(MAX_S, s));
const deg = (rad: number) => (rad * 180) / Math.PI;
/** Movement (px) before a press becomes a drag. */
const SLOP = 6;
/** The handle snaps to upright within this many degrees. */
const SNAP = 5;

/** Rotation in -180..180, snapped to upright. */
function snap(r: number) {
  r = ((((r + 180) % 360) + 360) % 360) - 180;
  return Math.abs(r) < SNAP ? 0 : r;
}

type Pt = { x: number; y: number };

/** Pointer positions are kept in client pixels, because the camera can move under them. */
type Mode =
  | { kind: 'none' }
  | { kind: 'press'; pid: number; at: Pt; type: string; id?: string }
  | { kind: 'drag'; pid: number; id: string; dx: number; dy: number }
  | { kind: 'handle'; pid: number; d0: number; a0: number; r0: number; s0: number }
  | { kind: 'pan'; pid: number; pt: Pt }
  | { kind: 'zoom'; a: number; b: number; d0: number; z0: number; pt: Pt };

/** Dropping a sticker on the `drawer` puts it back. Returns a function that finishes the gesture in progress. */
export function attachGestures(stage: Stage, drawer: HTMLElement, signal: AbortSignal) {
  const { el, store } = stage;
  const pointers = new Map<number, Pt>();
  let mode: Mode = { kind: 'none' };

  const overDrawer = (c: Pt) => {
    const r = drawer.getBoundingClientRect();
    return c.x >= r.left && c.x <= r.right && c.y >= r.top && c.y <= r.bottom;
  };

  /** Finish whatever is going on; records undo if a sticker changed. `away`: put the dragged sticker back. */
  const stop = (away = false) => {
    const was = mode;
    mode = { kind: 'none' };
    if (was.kind === 'handle') stage.lockHandle(false);
    if (was.kind === 'drag') {
      stage.lift(null);
      drawer.classList.remove('catching');
      if (away) store.remove(was.id);
    }
    if (was.kind === 'handle' || was.kind === 'drag') store.end();
  };

  let wheelTimer = 0;
  /** Turns of the wheel shortly after each other are one change. */
  const stopWheel = () => {
    if (!wheelTimer) return;
    clearTimeout(wheelTimer);
    wheelTimer = 0;
    store.end();
  };
  const finish = () => {
    stopWheel();
    stop();
  };
  signal.addEventListener('abort', finish);

  const startPan = (pid: number) => {
    const c = pointers.get(pid)!;
    mode = { kind: 'pan', pid, pt: stage.toScene(c.x, c.y) };
  };

  const startZoom = () => {
    const [a, b] = [...pointers.keys()];
    const A = pointers.get(a)!, B = pointers.get(b)!;
    mode = {
      kind: 'zoom', a, b, d0: Math.max(1, Math.hypot(B.x - A.x, B.y - A.y)), z0: stage.zoom,
      pt: stage.toScene((A.x + B.x) / 2, (A.y + B.y) / 2),
    };
  };

  /** Pointer distance and angle seen from the selected sticker's centre. */
  const polar = (c: Pt, p: Pt) => {
    const pt = stage.toScene(c.x, c.y);
    return { d: Math.max(1, Math.hypot(pt.x - p.x, pt.y - p.y)), a: deg(Math.atan2(pt.y - p.y, pt.x - p.x)) };
  };

  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const at = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, at);
    el.setPointerCapture(e.pointerId);
    e.preventDefault();
    stopWheel();

    if (pointers.size === 2) {
      stop();
      startZoom();
      return;
    }
    if (pointers.size > 2) return;

    const sel = store.get(store.selected);
    if (sel && stage.onHandle(at.x, at.y, e.pointerType)) {
      const { d, a } = polar(at, sel);
      store.begin();
      stage.lockHandle(true);
      mode = { kind: 'handle', pid: e.pointerId, d0: d, a0: a, r0: sel.r, s0: sel.s };
      return;
    }
    mode = { kind: 'press', pid: e.pointerId, at, type: e.pointerType, id: stage.grab(at.x, at.y, e.pointerType)?.id };
  }, { signal });

  el.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const c = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, c);

    if (mode.kind === 'zoom') {
      const A = pointers.get(mode.a)!, B = pointers.get(mode.b)!;
      const zoom = (mode.z0 * Math.hypot(B.x - A.x, B.y - A.y)) / mode.d0;
      stage.zoomTo(zoom, mode.pt, (A.x + B.x) / 2, (A.y + B.y) / 2);
      return;
    }
    if (mode.kind === 'none' || e.pointerId !== mode.pid) return;

    if (mode.kind === 'press') {
      if (Math.hypot(c.x - mode.at.x, c.y - mode.at.y) < SLOP) return;
      const p = store.get(mode.id ?? null);
      if (!p) return startPan(e.pointerId);
      // moving a sticker doesn't bring out its tools, but a selected one stays selected
      if (store.selected !== p.id) store.select(null);
      store.begin();
      stage.lift(p.id);
      playSfx('take');
      const pt = stage.toScene(c.x, c.y);
      mode = { kind: 'drag', pid: e.pointerId, id: p.id, dx: p.x - pt.x, dy: p.y - pt.y };
      return;
    }
    if (mode.kind === 'pan') return stage.zoomTo(stage.zoom, mode.pt, c.x, c.y);

    const p = store.get(mode.kind === 'drag' ? mode.id : store.selected);
    if (!p) return;
    if (mode.kind === 'drag') {
      const pt = stage.toScene(c.x, c.y);
      Object.assign(p, stage.clamp(pt.x + mode.dx, pt.y + mode.dy));
      drawer.classList.toggle('catching', overDrawer(c));
    } else {
      const { d, a } = polar(c, p);
      p.s = clampS((mode.s0 * d) / mode.d0);
      p.r = snap(mode.r0 + a - mode.a0);
    }
    store.emit();
  }, { signal });

  const up = (e: PointerEvent) => {
    if (!pointers.delete(e.pointerId)) return;
    if (mode.kind === 'zoom') {
      if (e.pointerId !== mode.a && e.pointerId !== mode.b) return;
      // carry on with the fingers that are left
      if (pointers.size > 1) startZoom();
      else startPan([...pointers.keys()][0]);
      return;
    }
    if (mode.kind === 'none' || e.pointerId !== mode.pid) return;
    if (mode.kind === 'press' && e.type === 'pointerup') {
      // a tap selects what is under the finger, even inside the selected sticker's frame
      const { at, type, id } = mode;
      swallowClick(); // the drawer may open under the finger
      store.select(stage.pick(at.x, at.y, type)?.id ?? id ?? null);
    }
    const away = e.type === 'pointerup' && overDrawer({ x: e.clientX, y: e.clientY });
    if (mode.kind === 'drag' && !away) playSfx('place');
    stop(away);
  };
  el.addEventListener('pointerup', up, { signal });
  el.addEventListener('pointercancel', up, { signal });

  el.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (mode.kind === 'drag' || mode.kind === 'handle') return;
    const p = store.get(store.selected);
    if (e.ctrlKey || !p) { // ctrlKey: trackpad pinch
      const dy = Math.max(-100, Math.min(100, e.deltaY * (e.deltaMode === 1 ? 33 : 1)));
      const k = e.ctrlKey ? Math.max(-0.2, Math.min(0.2, dy * 0.01)) : dy * 0.002;
      stage.zoomTo(stage.zoom * Math.exp(-k), stage.toScene(e.clientX, e.clientY), e.clientX, e.clientY);
      return;
    }
    store.begin();
    if (e.shiftKey) p.r += (e.deltaY || e.deltaX) > 0 ? 5 : -5;
    else p.s = clampS(p.s * (e.deltaY > 0 ? 0.94 : 1.06));
    store.emit();
    clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(stopWheel, 300);
  }, { signal, passive: false });

  return finish;
}
