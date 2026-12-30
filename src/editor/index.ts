// Editor page: toolbar + stage + sticker sheet for one scene.

import { FLOOR_CENTER, VIEW, clampToView } from '../art/iso';
import type { SceneDef } from '../art/types';
import { SceneStore } from '../state';
import { mountEggs } from './eggs';
import { exportPng } from './export';
import { attachGestures } from './gestures';
import { MAX_ZOOM, Stage, measureStickers } from './stage';
import { buildTray } from './tray';

const ICONS: Record<string, string> = {
  back: 'M15 5 L8 12 L15 19',
  undo: 'M9 5 L4 10 L9 15 M4 10 H14 A5 5 0 0 1 14 20 H10',
  redo: 'M15 5 L20 10 L15 15 M20 10 H10 A5 5 0 0 0 10 20 H14',
  flip: 'M12 3 V21 M9 7 L3 17 H9 Z M15 7 L21 17 H15 Z',
  front: 'M5 9 H15 V19 H5 Z M9 5 H19 V15',
  backward: 'M9 5 H19 V15 H9 Z M5 9 V19 H15',
  trash: 'M5 7 H19 M10 7 V4 H14 V7 M7 7 L8 20 H16 L17 7',
  download: 'M12 4 V15 M7 10 L12 15 L17 10 M5 20 H19',
  plus: 'M12 5 V19 M5 12 H19',
  minus: 'M5 12 H19',
  fit: 'M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15',
  reset: 'M4 12 A8 8 0 1 0 7 6 M4 4 V9 H9',
};
const icon = (k: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;

export function mountEditor(root: HTMLElement, scene: SceneDef, signal: AbortSignal) {
  const all = scene.bonus ? [...scene.stickers, scene.bonus] : scene.stickers;
  measureStickers(all);
  const defs = new Map(all.map((d) => [d.id, d]));
  const store = new SceneStore(scene.id, new Set(defs.keys()));
  const stage = new Stage(scene, store, defs);

  root.innerHTML = `
    <div class="editor" style="--mat:${scene.mat}">
      <header class="bar">
        <a class="btn ghost" href="#/" aria-label="All scenes">${icon('back')}<span>Scenes</span></a>
        <h1>${scene.name}</h1>
        <div class="tools">
          <button class="btn" data-act="undo" title="Undo (Ctrl+Z)">${icon('undo')}</button>
          <button class="btn" data-act="redo" title="Redo (Ctrl+Y)">${icon('redo')}</button>
          <span class="sep"></span>
          <button class="btn sel" data-act="flip" title="Flip (F)">${icon('flip')}</button>
          <button class="btn sel" data-act="front" title="Bring forward (])">${icon('front')}</button>
          <button class="btn sel" data-act="backward" title="Send backward ([)">${icon('backward')}</button>
          <button class="btn sel danger" data-act="delete" title="Put back on sheet (Delete)">${icon('trash')}</button>
          <span class="sep"></span>
          <button class="btn" data-act="reset" title="Reset sheet">${icon('reset')}</button>
          <button class="btn primary" data-act="export" title="Save picture">${icon('download')}<span>Save picture</span></button>
        </div>
      </header>
      <main class="work">
        <div class="stage-wrap">
          <div class="zoom">
            <button class="btn" data-zoom="fit" title="Show whole scene (0)" aria-label="Show whole scene">${icon('fit')}</button>
            <button class="btn" data-zoom="out" title="Zoom out (-)" aria-label="Zoom out">${icon('minus')}</button>
            <button class="btn" data-zoom="in" title="Zoom in (+)" aria-label="Zoom in">${icon('plus')}</button>
          </div>
        </div>
        <aside class="sheet" aria-label="Sticker sheet">
          <div class="sheet-title">Sticker sheet <small></small></div>
          <div class="tray"></div>
        </aside>
      </main>
    </div>`;

  // ?demo fills an empty scene with every sticker (handy for reviewing artwork)
  // ?egg=<id> sets up just the stickers that trigger one easter egg (handy for reviewing effects)
  const params = new URLSearchParams(location.search);
  const eggDemo = scene.eggs?.find((e) => e.id === params.get('egg'));
  const demo = params.has('demo') || !!eggDemo;
  if (eggDemo && !store.placed.length) {
    const size = (sid: string): [number, number] => {
      const d = defs.get(sid)!;
      return [(d.box[2] * d.scale) / 2, (d.box[3] * d.scale) / 2];
    };
    eggDemo.demo(size, FLOOR_CENTER[0], FLOOR_CENTER[1] + 120).forEach((d, i) => {
      store.placed.push({ id: 'egg' + i, sid: d.sid, x: d.x, y: d.y, r: 0, s: defs.get(d.sid)!.scale, f: !!d.f });
    });
  } else if (demo && !store.placed.length) {
    const cols = 6;
    scene.stickers.forEach((d, i) => {
      const x = VIEW.x + 110 + (i % cols) * ((VIEW.w - 220) / (cols - 1)), y = 260 + Math.floor(i / cols) * 300;
      store.placed.push({ id: 'demo' + i, sid: d.id, x, y, r: 0, s: d.scale, f: false });
    });
  }

  root.querySelector('.stage-wrap')!.prepend(stage.svg);
  stage.resize();
  const tray = root.querySelector<HTMLElement>('.tray')!;
  const count = root.querySelector<HTMLElement>('.sheet-title small')!;
  const eggs = mountEggs(root, scene, store, stage, defs, signal, !demo);
  buildTray(tray, scene.stickers, store, stage, signal, { bonus: scene.bonus, unlocked: eggs.unlocked, onLocked: eggs.open });
  attachGestures(stage, signal);

  const btn = (act: string) => root.querySelector<HTMLButtonElement>(`[data-act="${act}"]`)!;
  const update = () => {
    stage.render();
    btn('undo').disabled = !store.canUndo;
    btn('redo').disabled = !store.canRedo;
    root.querySelectorAll<HTMLButtonElement>('.btn.sel').forEach((b) => (b.disabled = !store.selected));
    const total = scene.stickers.length + (scene.bonus && (eggs.unlocked() || store.isUsed(scene.bonus.id)) ? 1 : 0);
    count.textContent = `${total - store.placed.length} of ${total} left`;
  };
  const off = store.onChange(update);
  signal.addEventListener('abort', () => off());
  update();

  const ro = new ResizeObserver(() => stage.resize());
  ro.observe(stage.svg);
  signal.addEventListener('abort', () => ro.disconnect());

  const zoomBtn = (k: string) => root.querySelector<HTMLButtonElement>(`[data-zoom="${k}"]`)!;
  const zoom = (k?: string) => {
    if (k === 'in') stage.zoomBy(1.6);
    else if (k === 'out') stage.zoomBy(1 / 1.6);
    else if (k === 'fit') stage.setCamera(0, 0, 1);
  };
  stage.onCamera(() => {
    zoomBtn('in').disabled = stage.zoom >= MAX_ZOOM;
    zoomBtn('out').disabled = stage.zoom <= 1;
    zoomBtn('fit').hidden = stage.zoom <= 1;
  });
  root.querySelector('.zoom')!.addEventListener('click', (e) => {
    zoom((e.target as Element).closest<HTMLButtonElement>('[data-zoom]')?.dataset.zoom);
  }, { signal });

  const act = async (a: string) => {
    const sel = store.selected;
    switch (a) {
      case 'undo': return store.undo();
      case 'redo': return store.redo();
      case 'flip': return sel && store.flip(sel);
      case 'front': return sel && store.reorder(sel, 1);
      case 'backward': return sel && store.reorder(sel, -1);
      case 'delete': return sel && store.remove(sel);
      case 'reset':
        if (store.placed.length && confirm('Put all stickers back on the sheet?')) store.clear();
        return;
      case 'export': {
        store.select(null);
        const b = btn('export');
        b.disabled = true;
        try {
          await exportPng(stage.svg, `${scene.id}-stickers.png`);
        } catch (err) {
          alert('Sorry, the picture could not be saved.');
          console.error(err);
        } finally {
          b.disabled = false;
        }
      }
    }
  };
  root.querySelector('.tools')!.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-act]');
    if (b && !b.disabled) act(b.dataset.act!);
  }, { signal });

  window.addEventListener('keydown', (e) => {
    if ((e.target as Element).closest('input, textarea')) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === 'z') { e.preventDefault(); return e.shiftKey ? store.redo() : store.undo(); }
    if (mod && k === 'y') { e.preventDefault(); return store.redo(); }
    const z = ({ '+': 'in', '=': 'in', '-': 'out', '0': 'fit' } as Record<string, string>)[e.key];
    if (!mod && z) return zoom(z);
    const p = store.get(store.selected);
    if (!p) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return store.remove(p.id); }
    if (e.key === 'Escape') return store.select(null);
    if (k === 'f') return store.flip(p.id);
    if (e.key === ']') return store.reorder(p.id, 1);
    if (e.key === '[') return store.reorder(p.id, -1);
    const step = e.shiftKey ? 20 : 4;
    const nudge: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (nudge[e.key]) {
      e.preventDefault();
      store.change(() => Object.assign(p, clampToView(p.x + nudge[e.key][0], p.y + nudge[e.key][1])));
    }
  }, { signal });
}
