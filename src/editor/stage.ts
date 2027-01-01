// Renders a scene background plus placed stickers into one SVG, draws the selection frame, and
// owns the camera (zoom + pan) and hit testing.

import { FLOOR_CENTER, SMALL, clampTo, viewBox, viewOf, type Picture, type View } from '../art/iso';
import type { SceneDef, StickerDef } from '../art/types';
import type { Placed, SceneStore } from '../state';

export const SVGNS = 'http://www.w3.org/2000/svg';

/** Closest zoom, relative to a view of a small scene. */
const MAX_ZOOM = 4;
/** A scene that becomes bigger: the new part fades in, then the view moves out. Wait this long at most for its picture (milliseconds). */
const FADE = 900, GLIDE = 1800, LOAD = 1500;
/** Moving a selected sticker out from behind the drawer (milliseconds). */
const PEEK = 250;
/** The picture is drawn again this long after the camera stopped moving (milliseconds)... */
const SETTLE = 120;
/** ...or while it moves, when it has become this many times bigger or smaller, before it looks too coarse. */
const REDRAW = 2;
/** A tapped sticker lands at least this far above the drawer, in screen pixels. */
const DROP_GAP = 40;
/** Smallest comfortable touch target, in screen pixels. */
export const TOUCH = 44;
const MOUSE_TARGET = 24;

/** Resize handle: radius, and distance outside the frame corner (pixels). */
const HANDLE_R = 19, HANDLE_GAP = 4;

type Pt = { x: number; y: number };

export function stickerTransform(p: Placed) {
  return `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.r.toFixed(1)}) scale(${(p.f ? -p.s : p.s).toFixed(3)} ${p.s.toFixed(3)})`;
}

/** Sticker artwork centred on (0,0) with die-cut border filter. */
export function stickerInner(def: StickerDef) {
  const [x, y, w, h] = def.box;
  return `<g filter="url(#stk)"><g transform="translate(${-(x + w / 2)} ${-(y + h / 2)})">${def.svg}</g></g>`;
}

/**
 * Tighten each sticker's box to its real artwork bounds (props can poke outside the
 * nominal canvas). Runs once per sticker; results are cached on the def.
 */
const measured = new WeakSet<StickerDef>();
export function measureStickers(defs: StickerDef[]) {
  const todo = defs.filter((d) => !measured.has(d));
  if (!todo.length) return;
  const svg = document.createElementNS(SVGNS, 'svg');
  svg.setAttribute('style', 'position:absolute;left:-9999px;top:0;width:10px;height:10px;visibility:hidden');
  svg.innerHTML = todo.map((d) => `<g>${d.svg}</g>`).join('');
  document.body.appendChild(svg);
  // getBBox ignores clipping: leave clipped details out, they never reach past the outline around them
  svg.querySelectorAll('[clip-path]').forEach((g) => g.remove());
  const groups = svg.children;
  todo.forEach((d, i) => {
    const b = (groups[i] as SVGGElement).getBBox();
    if (b.width > 0 && b.height > 0) {
      const pad = 3; // outline stroke
      d.box = [b.x - pad, b.y - pad, b.width + pad * 2, b.height + pad * 2];
    }
    measured.add(d);
  });
  svg.remove();
}

interface Camera { cx: number; cy: number; zoom: number }

const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Stage {
  /** the window on the scene: clips the picture, and stays in place while the picture moves */
  readonly el: HTMLDivElement;
  readonly svg: SVGSVGElement;
  private layer: SVGGElement;
  private ui: SVGGElement;
  private nodes = new Map<string, SVGGElement>();
  private view: View;
  private cam: Camera;
  private glide = 0;
  /** the scene is becoming bigger: the camera may be outside its usual limits, and nothing else moves it */
  growing = false;
  /** stage element size in screen pixels, and what the controls over it keep free of the picture at the top and bottom */
  private size = { w: 0, h: 0, top: 0, bottom: 0 };
  /** how much of the bottom of the stage the drawer covers now, and while it is open (pixels) */
  private covered = 0;
  private reserved = 0;
  private frame = 0;
  /** the camera is on its way: move the picture that was drawn, instead of drawing it again */
  private moving = false;
  /** scene point in the top left corner and pixels per unit, when the picture was last drawn */
  private drawn = { x: 0, y: 0, k: 0 };
  private settle = 0;
  private cameraListeners = new Set<() => void>();
  /** resize handle corner; kept while the handle is being dragged */
  private corner: [number, number] = [1, 1];
  private cornerLocked = false;

  constructor(
    readonly scene: SceneDef,
    readonly store: SceneStore,
    readonly defs: Map<string, StickerDef>,
    look: { picture: Picture; background: string },
  ) {
    const v = this.view = viewOf(look.picture);
    this.cam = { cx: v.x + v.w / 2, cy: v.y + v.h / 2, zoom: 1 };
    this.el = document.createElement('div');
    this.el.className = 'stage';
    this.svg = document.createElementNS(SVGNS, 'svg');
    this.el.append(this.svg);
    this.svg.setAttribute('viewBox', viewBox(v));
    this.svg.setAttribute('class', 'stage-svg');
    this.svg.setAttribute('role', 'img');
    this.svg.setAttribute('aria-label', `${scene.name} scene`);
    this.svg.innerHTML = `<g id="bg">${look.background}</g><g id="stickers"></g><g id="fx"></g><g id="ui" pointer-events="none"></g>`;
    this.layer = this.svg.querySelector('#stickers')!;
    this.ui = this.svg.querySelector('#ui')!;
  }

  /** The visible part of the world when zoomed out. */
  get visible() {
    return this.view;
  }

  /** Nearest point inside the picture. */
  clamp(x: number, y: number): Pt {
    return clampTo(this.view, x, y);
  }

  /**
   * Change to a bigger picture. `makeRoom` may change the layout of the page; what was on screen stays where it is.
   * The new part fades in around it, then the view moves out to show all of it.
   */
  async grow(look: { picture: Picture; background: string }, makeRoom: () => void) {
    const { cx, cy } = this.cam, px = this.pxPerUnit(), before = this.onScreen;
    cancelAnimationFrame(this.glide);
    this.growing = true;
    makeRoom();
    this.view = viewOf(look.picture);
    const after = this.onScreen;
    this.look(cx + (after.x - before.x) / px, cy + (after.y - before.y) / px, px / this.pxPerUnit(1));

    const bg = this.svg.querySelector('#bg')!, old = [...bg.children], next = document.createElementNS(SVGNS, 'g');
    next.innerHTML = look.background;
    const picture = new Image();
    picture.src = next.querySelector('image')?.getAttribute('href') ?? '';
    await Promise.race([picture.decode().catch(() => {}), new Promise((done) => setTimeout(done, LOAD))]);

    // the old picture stays under the new one until that is opaque
    bg.append(next);
    const clean = () => old.forEach((el) => el.remove());
    if (isStill()) clean();
    else next.animate({ opacity: [0, 1] }, { duration: FADE, easing: 'ease-in-out' }).onfinish = clean;
    const all = this.view;
    this.glideTo(() => this.within(all.x + all.w / 2, all.y + all.h / 2, 1), GLIDE, FADE, () => { this.growing = false; });
  }

  /** Move the camera smoothly, after `wait` milliseconds. The goal may change on the way, with the size of the stage. */
  private glideTo(goal: () => Camera, duration: number, wait = 0, done = () => {}) {
    cancelAnimationFrame(this.glide);
    const from = { ...this.cam }, still = isStill();
    const start = performance.now() + (still ? 0 : wait);
    const step = (now: number) => {
      const t = still ? 1 : Math.max(0, Math.min(1, (now - start) / duration)), k = t * t * (3 - 2 * t), to = goal();
      const zoom = from.zoom * (to.zoom / from.zoom) ** k;
      // keeps one point of the picture in place while it zooms
      const far = Math.abs(to.zoom / from.zoom - 1) < 1e-3 ? k : (1 / zoom - 1 / from.zoom) / (1 / to.zoom - 1 / from.zoom);
      if (t === 1) done();
      this.look(from.cx + (to.cx - from.cx) * far, from.cy + (to.cy - from.cy) * far, zoom, t < 1);
      this.glide = t < 1 ? requestAnimationFrame(step) : 0;
    };
    this.glide = requestAnimationFrame(step);
  }

  // --- camera ----------------------------------------------------------------

  get maxZoom() {
    return (MAX_ZOOM * this.view.h) / viewOf(SMALL).h;
  }

  /** 1 = the whole picture is visible */
  get zoom() {
    return this.cam.zoom;
  }

  onCamera(fn: () => void) {
    this.cameraListeners.add(fn);
  }

  /** Call when the stage element changes size. */
  resize() {
    const r = this.el.getBoundingClientRect(), css = getComputedStyle(this.el);
    const pad = (side: string) => parseFloat(css.getPropertyValue(`--pad-${side}`)) || 0;
    this.size = { w: r.width, h: r.height, top: pad('top'), bottom: pad('bottom') };
    this.look(this.cam.cx, this.cam.cy, this.cam.zoom);
  }

  /**
   * The drawer lies over the bottom of the stage: `now` pixels of it, and `open` pixels while it is open. The picture
   * makes room for the open drawer as far as it can without shrinking, so it stays put when the drawer moves.
   */
  cover(now: number, open: number) {
    this.covered = now;
    this.reserved = open;
    this.resize();
  }

  /** Move the selected sticker out from behind the drawer. */
  showSelected() {
    const p = this.store.get(this.store.selected);
    if (!p || !this.covered || this.growing) return;
    const k = this.pxPerUnit(), a = (p.r * Math.PI) / 180, [hw, hh] = this.frameHalf(p);
    const y = (p.y - this.cam.cy) * k + this.middle.y, half = Math.abs(hw * Math.sin(a)) + Math.abs(hh * Math.cos(a));
    const hidden = Math.min(y + half - (this.size.h - this.covered), y - half - this.size.top);
    const to = { ...this.cam, cy: this.cam.cy + hidden / k };
    if (hidden > 0) this.glideTo(() => to, PEEK);
  }

  /** Height of the part of the stage that the picture fits in. */
  private get free() {
    return Math.max(1, this.size.h - this.size.top - this.size.bottom);
  }

  /** Middle of that part, in pixels from the top left corner of the stage. */
  private get middle(): Pt {
    return { x: this.size.w / 2, y: this.size.top + this.free / 2 };
  }

  /** The same spot in client (screen) coordinates. */
  private get onScreen(): Pt {
    const r = this.el.getBoundingClientRect(), mid = this.middle;
    return { x: r.left + mid.x, y: r.top + mid.y };
  }

  /** Screen pixels per scene unit. */
  pxPerUnit(zoom = this.cam.zoom) {
    return (Math.min(this.size.w / this.view.w, this.free / this.view.h) || 1) * zoom;
  }

  /** Look at a scene point; keeps the room filling the stage. `moving`: more small steps follow, as in a pinch. */
  setCamera(cx: number, cy: number, zoom: number, moving = false) {
    if (this.growing) return;
    cancelAnimationFrame(this.glide);
    this.look(cx, cy, zoom, moving);
  }

  /** The camera closest to this one that keeps the room filling the stage. */
  private within(cx: number, cy: number, zoom: number): Camera {
    zoom = Math.max(1, Math.min(this.maxZoom, zoom));
    const k = this.pxPerUnit(zoom), v = this.view;
    const axis = (c: number, start: number, len: number, shown: number) =>
      shown >= len ? start + len / 2 : Math.max(start + shown / 2, Math.min(start + len - shown / 2, c));
    // zoomed out, the picture moves up to make room for the drawer; dragging it up shows what is still covered
    const shown = this.free / k, half = Math.min(shown, v.h) / 2, spare = Math.max(0, shown - v.h) / 2;
    const under = (px: number) => Math.max(0, px - this.size.bottom) / k;
    const top = v.y + half + Math.min(spare, under(this.reserved) / 2);
    const bottom = Math.max(top, v.y + v.h - half + Math.max(0, under(this.covered) - spare));
    return { cx: axis(cx, v.x, v.w, this.size.w / k), cy: Math.max(top, Math.min(bottom, cy)), zoom };
  }

  private look(cx: number, cy: number, zoom: number, moving = false) {
    this.moving = moving;
    this.cam = this.growing ? { cx, cy, zoom } : this.within(cx, cy, zoom);
    this.frame ||= requestAnimationFrame(() => {
      this.frame = 0;
      this.applyCamera();
    });
  }

  private applyCamera() {
    const { cx, cy } = this.cam, k = this.pxPerUnit();
    const w = this.size.w / k, h = this.size.h / k, mid = this.middle;
    if (!w || !h) return;
    const x = cx - mid.x / k, y = cy - mid.y / k, was = this.drawn, grown = k / was.k;
    clearTimeout(this.settle);
    if (this.moving && grown < REDRAW && grown > 1 / REDRAW) {
      this.svg.style.willChange = 'transform';
      this.svg.style.transform = `translate(${(was.x - x) * k}px, ${(was.y - y) * k}px) scale(${grown})`;
      // the frame and its handle keep their size on screen, so they can't grow with the picture
      this.ui.style.display = Math.abs(grown - 1) > 1e-6 ? 'none' : '';
      this.settle = window.setTimeout(() => {
        this.moving = false;
        this.applyCamera();
      }, SETTLE);
    } else {
      this.drawn = { x, y, k };
      this.svg.removeAttribute('style');
      this.ui.style.display = '';
      this.svg.setAttribute('viewBox', `${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`);
      this.renderSelection();
    }
    for (const fn of this.cameraListeners) fn();
  }

  /** Zoom so that scene point `pt` sits under a client (screen) point. */
  zoomTo(zoom: number, pt: Pt, clientX: number, clientY: number) {
    zoom = Math.max(1, Math.min(this.maxZoom, zoom));
    const r = this.el.getBoundingClientRect(), k = this.pxPerUnit(zoom), mid = this.middle;
    this.setCamera(pt.x - (clientX - r.left - mid.x) / k, pt.y - (clientY - r.top - mid.y) / k, zoom, true);
  }

  /** Zoom in or out around the selected sticker, or the middle of the view. */
  zoomBy(factor: number) {
    const c = (factor > 1 && this.store.get(this.store.selected)) || { x: this.cam.cx, y: this.cam.cy };
    this.setCamera(c.x, c.y, this.cam.zoom * factor);
  }

  /** Where a tapped sticker lands: the middle of the floor, or of the view when zoomed in. */
  dropPoint(): Pt {
    const up = Math.max(0, this.covered - this.size.bottom) / 2 / this.pxPerUnit();
    const [x, y] = this.cam.zoom > 1 ? [this.cam.cx, this.cam.cy - up] : FLOOR_CENTER;
    const j = () => ((Math.random() - 0.5) * 240) / this.cam.zoom;
    // in a tall scene the floor itself may be behind the drawer
    const lowest = this.cam.cy + (this.size.h - this.covered - DROP_GAP - this.middle.y) / this.pxPerUnit();
    return this.clamp(x + j(), Math.min(y + j() * 0.6, lowest));
  }

  /** Client (screen) coordinates -> scene coordinates. */
  toScene(clientX: number, clientY: number): Pt {
    const r = this.el.getBoundingClientRect(), k = this.pxPerUnit(), mid = this.middle;
    return { x: this.cam.cx + (clientX - r.left - mid.x) / k, y: this.cam.cy + (clientY - r.top - mid.y) / k };
  }

  /** Scene coordinates -> client (screen) coordinates. */
  toClient(p: Pt): Pt {
    const k = this.pxPerUnit(), at = this.onScreen;
    return { x: at.x + (p.x - this.cam.cx) * k, y: at.y + (p.y - this.cam.cy) * k };
  }

  /** Is the client point over the visible scene area? */
  contains(clientX: number, clientY: number) {
    const { x, y } = this.toScene(clientX, clientY), v = this.view;
    const r = this.el.getBoundingClientRect();
    const inside = clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom - this.covered;
    return inside && x >= v.x && x <= v.x + v.w && y >= v.y && y <= v.y + v.h;
  }

  // --- hit testing -------------------------------------------------------------

  /** Sticker size on screen, in pixels. */
  private pxSize(p: Placed): [number, number] {
    const [, , w, h] = this.defs.get(p.sid)!.box, k = p.s * this.pxPerUnit();
    return [w * k, h * k];
  }

  private areaOf(p: Placed) {
    const [w, h] = this.pxSize(p);
    return w * h;
  }

  /** Offset of a client point from the sticker's centre, in pixels along the sticker's own axes. */
  private local(p: Placed, clientX: number, clientY: number): Pt {
    const { x, y } = this.toScene(clientX, clientY), k = this.pxPerUnit(), a = (-p.r * Math.PI) / 180;
    const dx = (x - p.x) * k, dy = (y - p.y) * k;
    return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
  }

  /** The sticker whose artwork is exactly under the pointer. */
  private direct(clientX: number, clientY: number) {
    const el = document.elementFromPoint(clientX, clientY)?.closest<SVGGElement>('.placed');
    return this.store.get(el?.dataset.id ?? null);
  }

  /**
   * The sticker meant by a tap. Small stickers get an enlarged target. Where that target covers
   * another sticker, only a much smaller one lying on top may claim the tap.
   */
  pick(clientX: number, clientY: number, pointerType: string): Placed | undefined {
    const placed = this.store.placed;
    const hit = this.direct(clientX, clientY);
    let min = pointerType === 'mouse' ? MOUSE_TARGET : TOUCH;
    // leave part of the sticker underneath within reach
    if (hit) min = Math.min(min, Math.min(...this.pxSize(hit)) * 0.7);
    let best = hit, bestD = Infinity;
    for (let i = hit ? placed.indexOf(hit) + 1 : 0; i < placed.length; i++) {
      const p = placed[i];
      if (hit && this.areaOf(p) > this.areaOf(hit) / 2) continue;
      const [w, h] = this.pxSize(p), d = this.local(p, clientX, clientY);
      if (Math.abs(d.x) > Math.max(w, min) / 2 || Math.abs(d.y) > Math.max(h, min) / 2) continue;
      const dist = Math.hypot(d.x, d.y);
      if (dist < bestD) { bestD = dist; best = p; }
    }
    return best;
  }

  /** The sticker a drag from this point moves: usually pick(), but a selected sticker can be held anywhere in its frame. */
  grab(clientX: number, clientY: number, pointerType: string): Placed | undefined {
    const other = this.pick(clientX, clientY, pointerType);
    const sel = this.store.get(this.store.selected);
    if (!sel || other === sel) return other;
    const [hw, hh] = this.frameHalf(sel), d = this.local(sel, clientX, clientY);
    if (Math.abs(d.x) > hw || Math.abs(d.y) > hh) return other;
    const covers = other && other === this.direct(clientX, clientY) && this.areaOf(sel) > this.areaOf(other) / 2;
    return covers ? other : sel;
  }

  /** Half size of the selection frame, in pixels. */
  private frameHalf(p: Placed): [number, number] {
    const [w, h] = this.pxSize(p);
    return [Math.max(w / 2 + 8, TOUCH / 2), Math.max(h / 2 + 8, TOUCH / 2)];
  }

  /** Is the point on the selected sticker's resize handle? */
  onHandle(clientX: number, clientY: number, pointerType: string) {
    const p = this.store.get(this.store.selected);
    if (!p) return false;
    const [hw, hh] = this.frameHalf(p), d = this.local(p, clientX, clientY);
    const x = this.corner[0] * (hw + HANDLE_GAP), y = this.corner[1] * (hh + HANDLE_GAP);
    return Math.hypot(d.x - x, d.y - y) <= (pointerType === 'mouse' ? HANDLE_R + 3 : TOUCH / 2);
  }

  /** Keep the handle on its corner while it is being dragged. */
  lockHandle(locked: boolean) {
    this.cornerLocked = locked;
    this.renderSelection();
  }

  /** Prefer the bottom-right corner, unless the handle would be off screen there. */
  private placeHandle(p: Placed, hw: number, hh: number) {
    if (this.cornerLocked) return;
    const k = this.pxPerUnit(), a = (p.r * Math.PI) / 180, mid = this.middle;
    const cx = (p.x - this.cam.cx) * k + mid.x, cy = (p.y - this.cam.cy) * k + mid.y;
    const within = (at: number, size: number) => at >= HANDLE_R && at <= size - HANDLE_R;
    const corners: Array<[number, number]> = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    this.corner = corners.find(([sx, sy]) => {
      const x = sx * (hw + HANDLE_GAP), y = sy * (hh + HANDLE_GAP);
      return within(cx + x * Math.cos(a) - y * Math.sin(a), this.size.w) && within(cy + x * Math.sin(a) + y * Math.cos(a), this.size.h - this.covered);
    }) ?? corners[0];
  }

  /** Hold a sticker above the scene while it is dragged; null lets go. */
  lift(id: string | null) {
    this.nodes.get(this.store.moving ?? '')?.classList.remove('lifted');
    this.store.moving = id;
    this.nodes.get(id ?? '')?.classList.add('lifted');
    this.renderSelection();
  }

  render() {
    const live = new Set<string>();
    for (const p of this.store.placed) {
      live.add(p.id);
      let g = this.nodes.get(p.id);
      if (!g) {
        const def = this.defs.get(p.sid);
        if (!def) continue;
        g = document.createElementNS(SVGNS, 'g');
        g.setAttribute('class', 'placed');
        g.dataset.id = p.id;
        g.innerHTML = stickerInner(def);
        this.nodes.set(p.id, g);
      }
      g.setAttribute('transform', stickerTransform(p));
    }
    // apply z-order, touching the DOM only where it differs
    this.store.placed.forEach((p, i) => {
      const g = this.nodes.get(p.id);
      if (g && this.layer.childNodes[i] !== g) this.layer.insertBefore(g, this.layer.childNodes[i] ?? null);
    });
    for (const [id, g] of this.nodes) {
      if (!live.has(id)) {
        g.remove();
        this.nodes.delete(id);
      }
    }
    this.renderSelection();
  }

  private renderSelection() {
    const p = this.store.get(this.store.selected);
    if (!p || p.id === this.store.moving) {
      this.ui.innerHTML = '';
      return;
    }
    const unit = 1 / this.pxPerUnit();
    const [hw, hh] = this.frameHalf(p);
    this.placeHandle(p, hw, hh);
    const w = hw * unit, h = hh * unit;
    const hx = this.corner[0] * (hw + HANDLE_GAP) * unit, hy = this.corner[1] * (hh + HANDLE_GAP) * unit;
    // the double arrow points toward and away from the sticker
    const mirrored = this.corner[0] * this.corner[1] < 0;
    this.ui.innerHTML = `
      <g transform="translate(${p.x} ${p.y}) rotate(${p.r})">
        <rect x="${-w}" y="${-h}" width="${w * 2}" height="${h * 2}" rx="${18 * unit}" fill="none"
          stroke="#5e4238" stroke-width="${3 * unit}" stroke-dasharray="${9 * unit} ${6 * unit}"/>
        <g transform="translate(${hx} ${hy}) scale(${mirrored ? -unit : unit} ${unit})">
          <circle r="${HANDLE_R - 1.5}" fill="#f9c7a4" stroke="#5e4238" stroke-width="3"/>
          <path transform="scale(0.5) translate(-24 -24)" d="M12 12L36 36M12 24V12H24M36 24V36H24" fill="none" stroke="#5e4238"
            stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>`;
  }
}
