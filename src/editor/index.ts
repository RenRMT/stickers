// Editor page: one scene with a drawer full of stickers, either as a place in My world
// (its own stickers, wishes) or in My creations (every unlocked sticker, unlimited copies).

import { FLOOR_CENTER, viewOf } from '../art/iso';
import { artUrl } from '../art/map';
import { ALL_SCENES } from '../art/scenes';
import { backdropUrl } from '../art/scenes/backdrop';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { guideRoom } from '../guide';
import { REVIEW, lookOf } from '../progress';
import { loadSfx } from '../sfx';
import { object } from '../shelf';
import { SceneStore, type Mode } from '../state';
import { isGuided } from '../tutorial';
import { felt, feltButton, icon } from '../ui';
import { unlockedStickers } from '../unlocks';
import { mountEggs } from './eggs';
import { exportPng } from './export';
import { attachGestures } from './gestures';
import { Stage, measureStickers } from './stage';
import { buildTray, type Kind } from './tray';

const HEART = `<svg width="60" height="44" viewBox="0 0 60 44" aria-hidden="true"><ellipse cx="30" cy="38" rx="20" ry="5" fill="#5e4238" opacity="0.2"/>
  <path d="M30 38C6 24 11 6 21 6c6 0 9 6 9 6s3-6 9-6c10 0 15 18-9 32Z" fill="#f4a0ae" stroke="#5e4238" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M18 14q2-3 5-3" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></svg>`;

/** `reload` opens the page again, when another tab changed the scene. */
export function mountEditor(root: HTMLElement, scene: SceneDef, mode: Mode, signal: AbortSignal, reload: () => void) {
  loadSfx();
  const creative = mode === 'creative';
  const me = avatarSticker() ?? (REVIEW ? sampleAvatar() : undefined);
  const groups = creative ? unlockedStickers() : [];
  const look = lookOf(scene);
  const sheet = creative ? groups.find((g) => g.scene === scene)!.stickers : look.stickers;
  // stickers that are already in the scene can stay, also when the drawer doesn't offer them (yet)
  const every = (s: SceneDef) => [...s.stickers, ...(s.extended?.stickers ?? []), ...(s.extras ?? []), ...(s.bonus ? [s.bonus] : [])];
  const defs = new Map([...(me ? [me] : []), ...(creative ? ALL_SCENES : [scene]).flatMap(every)].map((d) => [d.id, d]));
  const store = new SceneStore(mode, scene.id, new Set(defs.keys()), viewOf(look.picture));
  measureStickers([...new Set([
    ...(me ? [me] : []), ...sheet, ...groups.flatMap((g) => g.stickers), ...(creative ? [] : every(scene)), ...store.placed.map((p) => defs.get(p.sid)!),
  ])]);
  const stage = new Stage(scene, store, defs, look);
  const back = creative ? 'Back to my creations' : 'Back to my world';

  root.innerHTML = `
    <div class="editor gingham ${mode}" style="--mat:${scene.mat}">
      <main class="stage-wrap">
        <h1 class="sr-only">${scene.name}</h1>
        <a class="tap back" href="${creative ? '#/creative' : '#/world'}" aria-label="${back}" title="${back}" draggable="false">${object(creative ? 'easel' : 'map', creative ? 66 : 82)}</a>
        <button type="button" class="tap camera" data-act="export" aria-label="Save picture" title="Save picture">${object('camera', 72)}</button>
        <div class="corner left">${feltButton('undo', 'cream', 46, 'Undo', 'data-act="undo"')}${feltButton('redo', 'cream', 46, 'Redo', 'data-act="redo"')}</div>
        <div class="corner right">${feltButton('minus', 'cream', 46, 'Zoom out', 'data-act="out"')}${feltButton('plus', 'cream', 46, 'Zoom in', 'data-act="in"')}</div>
      </main>
      <aside class="drawer" aria-label="My stickers">
        <div class="inside" id="drawer">
          ${groups.length > 1 ? `<div class="tabs" role="tablist" aria-label="Stickers from">${groups.map((g) =>
            `<button type="button" role="tab" data-from="${g.scene.id}" aria-label="${g.scene.name}" title="${g.scene.name}" style="--mat:${g.scene.mat}">${artUrl(`place-${g.scene.id}`) ? `<img src="${artUrl(`place-${g.scene.id}`)}" alt="" draggable="false">` : icon('star')}</button>`).join('')}</div>` : ''}
          <div class="paper">
            <div class="sheet"></div>
            <div class="tools" role="group" aria-label="Change this sticker" hidden>
              ${feltButton('flip', 'lilac', 84, 'Turn around', 'data-act="flip"')}
              ${feltButton('front', 'blue', 84, 'Bring to front', 'data-act="front"')}
              ${feltButton('behind', 'blue', 84, 'Put behind', 'data-act="behind"')}
              ${feltButton('away', 'pink', 84, creative ? 'Take away' : 'Put back', 'data-act="away"')}
              ${feltButton('done', 'green', 84, 'Done', 'data-act="done"')}
            </div>
          </div>
        </div>
        <div class="front">
          ${feltButton('restart', 'cream', 42, 'Start again', 'data-act="restart"')}
          <button type="button" class="tap knob" data-act="drawer" aria-controls="drawer">${HEART}</button>
          <div class="kinds" role="group" aria-label="Kind of stickers"${sheet.length ? '' : ' hidden'}>
            ${feltButton('paw', 'cream', 42, 'Characters', 'data-act="characters"')}
            ${feltButton('chair', 'cream', 42, 'Things', 'data-act="things"')}
          </div>
        </div>
      </aside>
      <dialog class="ask patch" aria-labelledby="ask-title">
        <div class="body">
          <h2 id="ask-title">Start again?</h2>
          <button type="button" class="tap" data-act="clear">${felt('restart', 'pink', 76)}<b>Start again</b></button>
          <button type="button" class="tap" data-act="keep" autofocus>${felt('done', 'green', 76)}<b>Keep my stickers</b></button>
        </div>
      </dialog>
    </div>`;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;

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

  $('.stage-wrap').prepend(stage.el);

  // --- drawer ----------------------------------------------------------------
  const drawer = $('.drawer'), knob = $('.knob'), sheetEl = $('.sheet'), tools = $('.tools');
  /** at the bottom, the drawer lies over the scene */
  let reserved = 0;
  const measure = () => {
    const s = stage.el.getBoundingClientRect(), d = drawer.getBoundingClientRect();
    const beside = d.left >= s.right - 1, covered = beside ? 0 : Math.max(0, s.bottom - d.top);
    if (beside || !drawer.classList.contains('closed')) reserved = covered;
    $('.stage-wrap').style.setProperty('--cover', `${covered}px`);
    stage.cover(covered, reserved);
  };
  const setDrawer = (open: boolean) => {
    drawer.classList.toggle('closed', !open);
    knob.setAttribute('aria-expanded', String(open));
    knob.title = open ? 'Close the drawer' : 'Open the sticker drawer';
    knob.setAttribute('aria-label', knob.title);
    measure();
  };
  setDrawer(true);

  const extend = () => {
    const now = lookOf(scene);
    stage.grow(now, () => setDrawer(false)); // more room to see what was hidden
    show(now.stickers, scene.extended!.stickers);
    update();
  };
  // have the bigger picture ready for when the first wish comes true
  if (!creative && scene.extended && look.picture !== scene.extended.picture) new Image().src = backdropUrl(scene.id, 'big');
  const eggs = creative ? null : mountEggs(root, scene, store, stage, defs, signal, extend);
  const { show, reveal, setKind } = buildTray(sheetEl, sheet, store, stage, signal, {
    me, bonus: creative ? undefined : scene.bonus, unlocked: eggs?.unlocked, onLocked: eggs?.open,
    onKind: (kind) => (['characters', 'things'] as Kind[]).forEach((k) => $(`[data-act="${k}"]`).setAttribute('aria-pressed', String(k === kind))),
  });

  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-from]')];
  const markTab = (id: string) => tabs.forEach((t) => {
    const on = t.dataset.from === id;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on) t.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
  const openTab = (t: HTMLButtonElement) => {
    store.select(null);
    markTab(t.dataset.from!);
    show(groups.find((g) => g.scene.id === t.dataset.from)!.stickers);
  };
  markTab(scene.id);
  const tabRow = root.querySelector<HTMLElement>('.tabs');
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
  const finish = attachGestures(stage, drawer, signal);

  // --- buttons ---------------------------------------------------------------
  const btn = (act: string) => $<HTMLButtonElement>(`[data-act="${act}"]`);
  let selected: string | null = null;
  const update = () => {
    stage.render();
    btn('undo').disabled = !store.canUndo;
    btn('redo').disabled = !store.canRedo;
    btn('restart').disabled = !store.placed.length;
    // the tools of the selected sticker take the place of the stickers
    tools.hidden = !store.selected;
    sheetEl.hidden = !!store.selected;
    if (store.selected && store.selected !== selected) {
      setDrawer(true);
      stage.showSelected();
    }
    selected = store.selected;
    reveal();
  };
  const off = store.onChange(update);
  signal.addEventListener('abort', () => off());
  update();

  const ro = new ResizeObserver(measure);
  ro.observe(stage.el);
  ro.observe(drawer);
  signal.addEventListener('abort', () => ro.disconnect());
  stage.onCamera(() => {
    btn('in').disabled = stage.zoom >= stage.maxZoom;
    btn('out').disabled = stage.zoom <= 1;
  });

  // the last save wins: carry on with it instead of saving over it
  const catchUp = () => {
    if (!document.hidden && !store.busy && store.stale) reload();
  };
  document.addEventListener('visibilitychange', catchUp, { signal });
  window.addEventListener('pageshow', catchUp, { signal });
  window.addEventListener('storage', catchUp, { signal });

  const savePicture = async () => {
    store.select(null);
    const b = btn('export');
    b.disabled = true;
    try {
      await exportPng(stage.svg, lookOf(scene).picture, scene.mat, `${scene.id}-stickers.png`);
    } catch (err) {
      alert('Sorry, the picture could not be saved.');
      console.error(err);
    } finally {
      b.disabled = false;
    }
  };
  const ask = $<HTMLDialogElement>('.ask');
  ask.addEventListener('click', (e) => {
    if (e.target === ask) ask.close(); // next to the card
  }, { signal });

  const onSelected = (fn: (id: string) => void) => () => store.selected && fn(store.selected);
  const pickKind = (kind: Kind) => {
    store.select(null); // back from the tools to the stickers
    setKind(kind);
  };
  const acts: Record<string, () => unknown> = {
    undo: () => {
      finish();
      store.undo();
    },
    redo: () => {
      finish();
      store.redo();
    },
    in: () => stage.zoomBy(1.6),
    out: () => stage.zoomBy(1 / 1.6),
    flip: onSelected((id) => store.flip(id)),
    front: onSelected((id) => store.reorder(id, Infinity)),
    behind: onSelected((id) => store.reorder(id, -Infinity)),
    away: onSelected((id) => store.remove(id)),
    done: () => store.select(null),
    restart: () => ask.showModal(),
    clear: () => {
      ask.close();
      store.clear();
    },
    keep: () => ask.close(),
    drawer: () => {
      const closed = drawer.classList.contains('closed');
      if (!closed) store.select(null);
      setDrawer(closed);
      reveal();
    },
    characters: () => pickKind('characters'),
    things: () => pickKind('things'),
    export: savePicture,
  };
  root.querySelector('.editor')!.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLButtonElement>('[data-act]');
    if (b && !b.disabled) acts[b.dataset.act!]();
  }, { signal });

  window.addEventListener('keydown', (e) => {
    if (ask.open) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === 'z') { e.preventDefault(); return e.shiftKey ? acts.redo() : acts.undo(); }
    if (mod && k === 'y') { e.preventDefault(); return acts.redo(); }
    if (mod) return;
    if (e.key === '+' || e.key === '=') return acts.in();
    if (e.key === '-') return acts.out();
    if (e.key === '0') return stage.setCamera(0, 0, 1);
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

  if (isGuided() && !creative) guideRoom(root, stage, signal);
}
