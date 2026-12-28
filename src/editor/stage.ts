// Renders a scene background plus placed stickers into one SVG, and draws the selection frame.

import type { SceneDef, StickerDef } from '../art/types';
import type { Placed, SceneStore } from '../state';
import { WORLD } from '../world';

export const SVGNS = 'http://www.w3.org/2000/svg';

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

export class Stage {
  readonly svg: SVGSVGElement;
  private layer: SVGGElement;
  private ui: SVGGElement;
  private nodes = new Map<string, SVGGElement>();

  constructor(
    readonly scene: SceneDef,
    readonly store: SceneStore,
    readonly defs: Map<string, StickerDef>,
  ) {
    this.svg = document.createElementNS(SVGNS, 'svg');
    this.svg.setAttribute('viewBox', `0 0 ${WORLD} ${WORLD}`);
    this.svg.setAttribute('class', 'stage-svg');
    this.svg.setAttribute('role', 'img');
    this.svg.setAttribute('aria-label', `${scene.name} scene`);
    this.svg.innerHTML = `<g id="bg">${scene.background()}</g><g id="stickers"></g><g id="ui"></g>`;
    this.layer = this.svg.querySelector('#stickers')!;
    this.ui = this.svg.querySelector('#ui')!;
  }

  /** Screen pixels per scene unit (scene is WORLD units across, letterboxed). */
  pxPerUnit() {
    const r = this.svg.getBoundingClientRect();
    return Math.min(r.width, r.height) / WORLD || 1;
  }

  /** Client (screen) coordinates -> scene coordinates. */
  toScene(clientX: number, clientY: number) {
    const m = this.svg.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const pt = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  }

  /** Is the client point over the visible scene area? */
  contains(clientX: number, clientY: number) {
    const { x, y } = this.toScene(clientX, clientY);
    const r = this.svg.getBoundingClientRect();
    const inside = clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
    return inside && x >= 0 && x <= WORLD && y >= 0 && y <= WORLD;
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
    if (!p) {
      this.ui.innerHTML = '';
      return;
    }
    const def = this.defs.get(p.sid)!;
    const unit = 1 / this.pxPerUnit();
    const pad = 8 * unit;
    const w = (def.box[2] * p.s) / 2 + pad;
    const h = (def.box[3] * p.s) / 2 + pad;
    const hr = 15 * unit; // handle radius: ~15 screen px regardless of zoom
    const sw = 2 * unit;
    const icon = (path: string) =>
      `<path d="${path}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" transform="scale(${unit})"/>`;
    this.ui.innerHTML = `
      <g transform="translate(${p.x} ${p.y}) rotate(${p.r})">
        <rect x="${-w}" y="${-h}" width="${w * 2}" height="${h * 2}" rx="${6 * unit}" fill="none"
          stroke="#fff" stroke-width="${sw * 2.5}" opacity="0.9"/>
        <rect x="${-w}" y="${-h}" width="${w * 2}" height="${h * 2}" rx="${6 * unit}" fill="none"
          stroke="#7a5cff" stroke-width="${sw}" stroke-dasharray="${6 * unit} ${5 * unit}"/>
        <g data-handle="rotate" transform="translate(${w} ${-h})" class="handle">
          <circle r="${hr * 1.6}" fill="transparent"/>
          <circle r="${hr}" fill="#7a5cff" stroke="#fff" stroke-width="${sw * 1.5}"/>
          ${icon('M-6 2 A6 6 0 1 0 -2 -5.5 M-2 -5.5 L-6.5 -6 M-2 -5.5 L-2.5 -1')}
        </g>
        <g data-handle="delete" transform="translate(${-w} ${-h})" class="handle">
          <circle r="${hr * 1.6}" fill="transparent"/>
          <circle r="${hr}" fill="#ff6b81" stroke="#fff" stroke-width="${sw * 1.5}"/>
          ${icon('M-4.5 -4.5 L4.5 4.5 M4.5 -4.5 L-4.5 4.5')}
        </g>
      </g>`;
  }
}
