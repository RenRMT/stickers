// Editor page: toolbar + stage + sticker sheet for one scene, either as a place in My world
// (its own stickers, wishes) or in My creations (every unlocked sticker, unlimited copies).

import { FLOOR_CENTER, viewOf } from '../art/iso';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { SCENES } from '../art/scenes';
import { REVIEW, lookOf } from '../progress';
import { SceneStore, type Mode } from '../state';
import { icon } from '../ui';
import { unlockedStickers } from '../unlocks';
import { mountEggs } from './eggs';
import { exportPng } from './export';
import { attachGestures } from './gestures';
import { Stage, measureStickers } from './stage';
import { buildTray } from './tray';

export function mountEditor(root: HTMLElement, scene: SceneDef, mode: Mode, signal: AbortSignal) {
  const creative = mode === 'creative';
  const avatar = avatarSticker() ?? (REVIEW ? sampleAvatar() : null);
  const me = avatar ? [avatar] : [];
  const groups = creative ? unlockedStickers() : [];
  const bonus = creative ? undefined : scene.bonus;
  const look = lookOf(scene);
  let sheet = [...me, ...(creative ? groups.find((g) => g.scene === scene)! : look).stickers];
  // stickers that are already in the scene can stay, also when the sheet doesn't offer them (yet)
  const every = (s: SceneDef) => [...s.stickers, ...(s.extended?.stickers ?? []), ...(s.extras ?? []), ...(s.bonus ? [s.bonus] : [])];
  const defs = new Map([...me, ...(creative ? SCENES : [scene]).flatMap(every)].map((d) => [d.id, d]));
  const store = new SceneStore(mode, scene.id, new Set(defs.keys()), viewOf(look.picture));
  measureStickers([...new Set([
    ...sheet, ...groups.flatMap((g) => g.stickers), ...(creative ? [] : every(scene)), ...store.placed.map((p) => defs.get(p.sid)!),
  ])]);
  const stage = new Stage(scene, store, defs, look);

  root.innerHTML = `
    <div class="editor" style="--mat:${scene.mat}">
      <header class="bar">
        <a class="btn ghost" href="${creative ? '#/creative' : '#/world'}" aria-label="${creative ? 'My creations' : 'My world'}">${icon('back')}<span>${creative ? 'My creations' : 'My world'}</span></a>
        <h1>${scene.name}</h1>
        <div class="tools">
          <button class="btn" data-act="undo" title="Undo (Ctrl+Z)">${icon('undo')}</button>
          <button class="btn" data-act="redo" title="Redo (Ctrl+Y)">${icon('redo')}</button>
          <span class="sep"></span>
          <button class="btn sel" data-act="flip" title="Flip (F)">${icon('flip')}</button>
          <button class="btn sel" data-act="front" title="Bring forward (])">${icon('front')}</button>
          <button class="btn sel" data-act="backward" title="Send backward ([)">${icon('backward')}</button>
          <button class="btn sel danger" data-act="delete" title="${creative ? 'Remove' : 'Put back'} (Delete)">${icon('trash')}</button>
          <span class="sep"></span>
          <button class="btn" data-act="reset" title="Start again">${icon('reset')}</button>
          <button class="btn primary" data-act="export" title="Save picture">${icon('download')}<span>Save picture</span></button>
        </div>
      </header>
      <main class="work">
        <div class="stage-wrap gingham">
          <div class="zoom">
            <button class="btn" data-zoom="fit" title="Show whole scene (0)" aria-label="Show whole scene">${icon('fit')}</button>
            <button class="btn" data-zoom="out" title="Zoom out (-)" aria-label="Zoom out">${icon('minus')}</button>
            <button class="btn" data-zoom="in" title="Zoom in (+)" aria-label="Zoom in">${icon('plus')}</button>
          </div>
        </div>
        <aside class="sheet" aria-label="My stickers">
          <div class="sheet-title">My stickers <small></small></div>
          ${creative && groups.length > 1 ? `<div class="sheet-tabs" role="tablist" aria-label="Stickers from">
            ${groups.map((g) => `<button role="tab" data-from="${g.scene.id}" style="--mat:${g.scene.mat}">${g.scene.name}</button>`).join('')}</div>` : ''}
          <div class="tray"></div>
        </aside>
      </main>
    </div>`;

  // ?demo fills an empty scene with every sticker (handy for reviewing artwork)
  // ?egg=<id> sets up just the stickers that trigger one easter egg (handy for reviewing effects)
  const params = new URLSearchParams(location.search);
  const eggDemo = creative ? undefined : scene.eggs?.find((e) => e.id === params.get('egg'));
  const demo = params.has('demo');
  if (eggDemo && !store.placed.length) {
    const size = (sid: string): [number, number] => {
      const d = defs.get(sid)!;
      return [(d.box[2] * d.scale) / 2, (d.box[3] * d.scale) / 2];
    };
    eggDemo.demo(size, FLOOR_CENTER[0], FLOOR_CENTER[1] + 120).forEach((d, i) => {
      store.placed.push({ id: 'egg' + i, sid: d.sid, x: d.x, y: d.y, r: 0, s: defs.get(d.sid)!.scale, f: !!d.f });
    });
  } else if (demo && !store.placed.length) {
    const cols = 5, v = stage.visible, rows = Math.ceil(look.stickers.length / cols);
    look.stickers.forEach((d, i) => {
      const x = v.x + 170 + (i % cols) * ((v.w - 340) / (cols - 1)), y = v.y + v.h * (0.24 + (0.56 * Math.floor(i / cols)) / (rows - 1));
      store.placed.push({ id: 'demo' + i, sid: d.id, x, y, r: 0, s: d.scale, f: false });
    });
  }

  root.querySelector('.stage-wrap')!.prepend(stage.svg);
  stage.resize();
  const tray = root.querySelector<HTMLElement>('.tray')!;
  const count = root.querySelector<HTMLElement>('.sheet-title small')!;
  const extend = () => {
    const now = lookOf(scene);
    sheet = [...me, ...now.stickers];
    stage.grow(now);
    show(sheet, scene.extended!.stickers);
    update();
  };
  const eggs = creative ? null : mountEggs(root, scene, store, stage, defs, signal, extend);
  const { show } = buildTray(tray, sheet, store, stage, signal, { bonus, unlocked: eggs?.unlocked, onLocked: eggs?.open });

  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-from]')];
  const markTab = (id: string) => tabs.forEach((t) => {
    const on = t.dataset.from === id;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on) t.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
  const openTab = (t: HTMLButtonElement) => {
    markTab(t.dataset.from!);
    show([...me, ...groups.find((g) => g.scene.id === t.dataset.from)!.stickers]);
  };
  markTab(scene.id);
  const tabRow = root.querySelector<HTMLElement>('.sheet-tabs');
  tabRow?.addEventListener('click', (e) => {
    const t = (e.target as Element).closest<HTMLButtonElement>('[data-from]');
    if (t) openTab(t);
  }, { signal });
  tabRow?.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    e.stopPropagation(); // the arrows also nudge the selected sticker
    const t = tabs[(tabs.indexOf(e.target as HTMLButtonElement) + step + tabs.length) % tabs.length];
    openTab(t);
    t.focus();
  }, { signal });
  attachGestures(stage, signal);

  const btn = (act: string) => root.querySelector<HTMLButtonElement>(`[data-act="${act}"]`)!;
  const update = () => {
    stage.render();
    btn('undo').disabled = !store.canUndo;
    btn('redo').disabled = !store.canRedo;
    root.querySelectorAll<HTMLButtonElement>('.btn.sel').forEach((b) => (b.disabled = !store.selected));
    const mine = bonus && (eggs?.unlocked() || store.isUsed(bonus.id)) ? [...sheet, bonus] : sheet;
    count.textContent = creative ? `${store.placed.length} placed` : `${mine.filter((d) => !store.isUsed(d.id)).length} of ${mine.length} left`;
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
    zoomBtn('in').disabled = stage.zoom >= stage.maxZoom;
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
        if (store.placed.length && confirm(creative ? 'Remove all stickers from this scene?' : 'Put all stickers back?')) store.clear();
        return;
      case 'export': {
        store.select(null);
        const b = btn('export');
        b.disabled = true;
        try {
          await exportPng(stage.svg, stage.visible, scene.mat, `${scene.id}-stickers.png`);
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
      store.change(() => Object.assign(p, stage.clamp(p.x + nudge[e.key][0], p.y + nudge[e.key][1])));
    }
  }, { signal });
}
