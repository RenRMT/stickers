// "My sticker" maker: the player's avatar, put together from the unlocked parts. Laid out for a phone held
// in one hand: the sticker on top, choices below it, categories at the bottom.

import { char, type AnimalSpec } from '../art/animals/base';
import { HELD } from '../art/animals/items';
import { POSES } from '../art/animals/poses';
import type { StickerDef } from '../art/types';
import { MAX_NAME, canSit, loadAvatar, saveAvatar } from '../avatar';
import { measureStickers } from '../editor/stage';
import { thumb } from '../editor/tray';
import { SCENES } from '../art/scenes';
import { openScenes } from '../progress';
import { icon } from '../ui';
import { unlockedOptions, type PartKind } from '../unlocks';
import { AVATAR_ID } from '../world';
import { COLOURS, EXPRESSIONS, POSE_CHOICES, SITTING, hasColour, label } from './options';

type Section = PartKind | 'look' | 'pose';
interface Choice {
  label: string;
  /** the character with this choice made */
  apply(s: AnimalSpec): AnimalSpec;
  on(s: AnimalSpec): boolean;
  none?: boolean;
}

/** Few enough to fit side by side on a phone. */
const TABS: Array<{ id: string; name: string; icon: string; sections: Array<[Section, string]> }> = [
  { id: 'animal', name: 'Animal', icon: 'paw', sections: [['sp', 'Animal']] },
  { id: 'clothes', name: 'Clothes', icon: 'shirt', sections: [['body', 'Clothes']] },
  { id: 'hat', name: 'Hat', icon: 'hat', sections: [['hat', 'Hat']] },
  { id: 'extras', name: 'Extras', icon: 'glasses', sections: [['face', 'Face'], ['neck', 'Neck']] },
  { id: 'hold', name: 'Hold', icon: 'balloon', sections: [['held', 'Hold']] },
  { id: 'mood', name: 'Mood', icon: 'smile', sections: [['look', 'Face'], ['pose', 'Pose']] },
];

/** Tiles for small parts zoom in on where the part goes (standing pose). */
const CLOSE_UP: Partial<Record<Section, StickerDef['box']>> = {
  hat: [6, -14, 110, 98], face: [12, 2, 98, 84], look: [12, 2, 98, 84], neck: [14, 24, 92, 96],
};

const START: AnimalSpec = { sp: 'cat', body: 'tee' };
const MAX_HISTORY = 50;

const bodyOf = (s: AnimalSpec): [string | undefined, string | undefined] => (Array.isArray(s.body) ? s.body : [s.body, undefined]);
const partOf = (s: AnimalSpec, kind: PartKind) => (kind === 'body' ? bodyOf(s)[0] : s[kind]);
const any = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
/** Unsaved work, kept when the browser's Back button leaves the page. */
let draft: AnimalSpec | null = null;

/** Name of the sticker when it was just saved, for a one-time message on the next page. */
let justSaved = '';
export function takeSaved() {
  const name = justSaved;
  justSaved = '';
  return name;
}

/** `next`: the page to open once the sticker is saved. */
export function mountMaker(root: HTMLElement, signal: AbortSignal, next: string) {
  const existing = loadAvatar();
  const first = existing?.spec ?? START;
  const cur = { spec: draft ?? first };
  let saved = JSON.stringify(first);
  const dirty = () => JSON.stringify(cur.spec) !== saved;
  draft = null;
  signal.addEventListener('abort', () => (draft = dirty() ? cur.spec : null));

  const unlocked = unlockedOptions();
  const more = openScenes().length < SCENES.length;
  /** parts already in use stay available even if they are locked again */
  const opened = first;
  /** remembered while trying on outfits that have no colours */
  let colour = bodyOf(cur.spec)[1];
  let tab = TABS[0];
  const history: AnimalSpec[] = [];

  root.innerHTML = `
    <div class="maker">
      <header class="bar">
        <a class="btn ghost" href="#/" data-leave aria-label="Back">${icon('back')}</a>
        <h1>My sticker</h1>
        <button class="btn primary" data-act="done">Done</button>
      </header>
      <main class="maker-work">
        <section class="maker-preview" aria-label="Your sticker">
          <div class="maker-picture"></div>
          <button class="btn round undo" data-act="undo" title="Undo" aria-label="Undo">${icon('undo')}</button>
          <button class="btn round dice" data-act="random" title="Surprise me" aria-label="Surprise me">${icon('dice')}</button>
        </section>
        <section class="maker-panel" id="maker-panel" role="tabpanel"></section>
        <div class="maker-tabs" role="tablist" aria-label="Parts">
          ${TABS.map((t) => `<button role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-controls="maker-panel">${icon(t.icon)}<span>${t.name}</span></button>`).join('')}
        </div>
      </main>
      <dialog class="maker-finish" aria-labelledby="finish-title">
        <form method="dialog">
          <h2 id="finish-title">Name your sticker</h2>
          <div class="finish-picture"></div>
          <input type="text" maxlength="${MAX_NAME}" aria-label="Name" autocomplete="off" enterkeyhint="done">
          <p class="finish-error" role="alert"></p>
          <button class="btn primary" type="submit">Save sticker</button>
          <button class="btn ghost" type="button" data-close>Keep changing</button>
        </form>
      </dialog>
    </div>`;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const picture = $('.maker-picture'), panel = $('.maker-panel');
  const dialog = $<HTMLDialogElement>('dialog'), name = $<HTMLInputElement>('dialog input');
  const undoBtn = $<HTMLButtonElement>('[data-act="undo"]');

  // --- choices -------------------------------------------------------------

  const withPart = (s: AnimalSpec, kind: PartKind, key?: string): AnimalSpec => {
    const out: AnimalSpec = { ...s };
    if (kind === 'body') out.body = key && colour && hasColour(key) ? [key, colour] : key;
    else if (kind === 'sp') out.sp = key!;
    else out[kind] = key;
    // an item brings its own pose
    if (kind === 'held') delete out.pose;
    return out;
  };

  const choicesFor = (t: Section): Choice[] => {
    if (t === 'look') {
      return EXPRESSIONS.map((e) => ({
        label: e.label,
        apply: (s) => ({ ...s, eyes: e.eyes, mouth: e.mouth }),
        on: (s) => s.eyes === e.eyes && s.mouth === e.mouth,
      }));
    }
    if (t === 'pose') {
      const { held } = cur.spec;
      const poses = !held ? POSE_CHOICES
        : canSit(held) ? [{ label: 'Using it', pose: undefined }, { label: 'Sitting', pose: SITTING }] : [];
      return poses.map((p) => ({ label: p.label, apply: (s) => ({ ...s, pose: p.pose }), on: (s) => s.pose === p.pose }));
    }
    const keys = [...unlocked[t]];
    const old = partOf(opened, t);
    if (old && !keys.includes(old)) keys.push(old);
    const parts = keys.map((k): Choice => ({ label: label(t, k), apply: (s) => withPart(s, t, k), on: (s) => partOf(s, t) === k }));
    return t === 'sp' ? parts : [{ label: 'None', none: true, apply: (s) => withPart(s, t), on: (s) => !partOf(s, t) }, ...parts];
  };
  let choices: Choice[] = [];

  /** Tile artwork: the current character with the choice made. */
  const tileDef = (t: Section, c: Choice): StickerDef => {
    const s = c.apply(cur.spec), box = CLOSE_UP[t];
    if (!box) return char('tile', c.label, s);
    const pose = POSES[s.pose ?? (s.held ? HELD[s.held].pose : 'stand')];
    const def = char('tile', c.label, { ...s, held: undefined, pose: undefined, eyes: s.eyes ?? pose.eyes, mouth: s.mouth ?? pose.mouth });
    return { ...def, box };
  };

  // --- rendering -----------------------------------------------------------

  const renderPicture = () => {
    const def = char(AVATAR_ID, name.value, cur.spec);
    measureStickers([def]);
    picture.innerHTML = thumb(def);
    undoBtn.disabled = !history.length;
  };

  const swatchRow = () => {
    const [body, c = ''] = bodyOf(cur.spec);
    if (!body || !hasColour(body)) return '';
    const swatch = (hex: string, n: string) => `<button class="swatch${hex ? '' : ' plain'}" data-colour="${hex}" aria-pressed="${hex === c}"
      title="${n}" aria-label="${n}"${hex ? ` style="background:${hex}"` : ''}>${hex ? '' : 'Original'}</button>`;
    return `<div class="swatches" role="group" aria-label="Colour">${swatch('', 'Original colour')}${COLOURS.map(([n, hex]) => swatch(hex, n)).join('')}</div>`;
  };

  const renderPanel = () => {
    const top = panel.scrollTop, left = panel.querySelector('.swatches')?.scrollLeft ?? 0;
    const focus = document.activeElement as HTMLElement | null;
    const key = focus && panel.contains(focus) ? (focus.dataset.i ? `[data-i="${focus.dataset.i}"]` : `[data-colour="${focus.dataset.colour}"]`) : '';

    choices = [];
    const full: StickerDef[] = [];
    const sections = tab.sections.map(([t, title]) => {
      const list = choicesFor(t), start = choices.length;
      choices.push(...list);
      const defs = list.map((c) => (c.none ? null : tileDef(t, c)));
      if (!CLOSE_UP[t]) full.push(...defs.filter((d) => d !== null));
      return { t, title, list, start, defs };
    });
    measureStickers(full);
    panel.innerHTML = (tab.id === 'clothes' ? swatchRow() : '') + sections.map(({ title, list, start, defs }) => `
      ${sections.length > 1 ? `<h2>${title}</h2>` : ''}
      ${list.length ? `<div class="choices">${list.map((c, i) => `<button class="choice" data-i="${start + i}" aria-pressed="${c.on(cur.spec)}">
        ${defs[i] ? thumb(defs[i]) : `<i class="nothing">${icon('none')}</i>`}<span>${c.label}</span></button>`).join('')}</div>`
        : '<p class="note">Put the item down to choose a pose.</p>'}`).join('') +
      (more && tab.id !== 'mood' ? '<p class="note">Open new places in My world to find more!</p>' : '');

    panel.scrollTop = top;
    const row = panel.querySelector('.swatches');
    if (row) row.scrollLeft = left;
    if (key) panel.querySelector<HTMLElement>(key)?.focus({ preventScroll: true });
  };

  const showTab = (tabId: string) => {
    tab = TABS.find((t) => t.id === tabId)!;
    root.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => {
      b.setAttribute('aria-selected', String(b.dataset.tab === tab.id));
      b.tabIndex = b.dataset.tab === tab.id ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `tab-${tab.id}`);
    renderPanel();
    // start at the current choice when it is further down
    const on = panel.querySelector<HTMLElement>('.choice[aria-pressed="true"]');
    const y = on ? on.getBoundingClientRect().bottom - panel.getBoundingClientRect().top + panel.scrollTop : 0;
    panel.scrollTop = y > panel.clientHeight ? y - panel.clientHeight / 2 : 0;
  };

  // --- actions -------------------------------------------------------------

  const change = (spec: AnimalSpec) => {
    if (JSON.stringify(spec) === JSON.stringify(cur.spec)) return;
    history.push(cur.spec);
    if (history.length > MAX_HISTORY) history.shift();
    cur.spec = spec;
    renderPicture();
    renderPanel();
  };

  const undo = () => {
    const prev = history.pop();
    if (!prev) return;
    cur.spec = prev;
    colour = bodyOf(prev)[1];
    renderPicture();
    renderPanel();
  };

  const randomise = () => {
    const maybe = (kind: PartKind, chance: number) => (Math.random() < chance ? any(unlocked[kind]) : undefined);
    const body = any(unlocked.body), held = maybe('held', 0.7);
    colour = hasColour(body) ? any(COLOURS)[1] : undefined;
    change({
      sp: any(unlocked.sp), body: colour ? [body, colour] : body,
      hat: maybe('hat', 0.7), face: maybe('face', 0.3), neck: maybe('neck', 0.2), held,
      pose: held ? undefined : any(POSE_CHOICES).pose,
    });
  };

  const defaultName = () => `My ${label('sp', cur.spec.sp).toLowerCase()}`;
  const finish = () => {
    $('.finish-picture').innerHTML = picture.innerHTML;
    $('.finish-error').textContent = '';
    name.placeholder = defaultName();
    dialog.showModal();
  };
  const save = () => {
    const done = { name: name.value.trim() || defaultName(), spec: cur.spec };
    if (!saveAvatar(done)) {
      $('.finish-error').textContent = 'Sorry, this browser could not save the sticker.';
      return;
    }
    saved = JSON.stringify(cur.spec);
    justSaved = done.name;
    location.hash = next;
  };

  // --- events --------------------------------------------------------------

  const acts: Record<string, () => void> = { undo, random: randomise, done: finish };
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-act], [data-tab], [data-i], [data-colour], [data-close], [data-leave]');
    if (!b) return;
    const { act, tab: t, i, colour: c } = b.dataset;
    if (act) acts[act]();
    else if (t) showTab(t);
    else if (i) change(choices[+i].apply(cur.spec));
    else if (c != null) {
      colour = c || undefined;
      change(withPart(cur.spec, 'body', bodyOf(cur.spec)[0]));
    } else if ('close' in b.dataset) dialog.close();
    else if (dirty() && !confirm('Leave without saving your sticker?')) e.preventDefault();
    else saved = JSON.stringify(cur.spec);
  }, { signal });
  $('dialog form').addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  }, { signal });
  $('.maker-tabs').addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    showTab(TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length].id);
    $(`#tab-${tab.id}`).focus();
  }, { signal });
  window.addEventListener('beforeunload', (e) => {
    if (dirty()) e.preventDefault();
  }, { signal });

  name.value = existing?.name ?? '';
  renderPicture();
  showTab(tab.id);
}
