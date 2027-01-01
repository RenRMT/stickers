// "My sticker" maker: the player's avatar, put together from the unlocked parts. The sticker stands in a big
// mirror, above a drawer with a tab for each kind of part.

import { char, type AnimalSpec } from '../art/animals/base';
import { HELD } from '../art/animals/items';
import { POSES } from '../art/animals/poses';
import type { StickerDef } from '../art/types';
import { MAX_NAME, canSit, loadAvatar, loadDraft, saveAvatar, saveDraft, type Avatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { SCENES } from '../art/scenes';
import { openScenes } from '../progress';
import { guideMaker } from '../guide';
import { moreCloud, shelf } from '../shelf';
import { isGuided } from '../tutorial';
import { feltButton, icon, type Icon } from '../ui';
import { unlockedOptions, type PartKind } from '../unlocks';
import { AVATAR_ID } from '../world';
import { COLOURS, EXPRESSIONS, POSE_CHOICES, SITTING, hasColour, label } from './options';
import { tileArtist, type Tile } from './tiles';

type Section = PartKind | 'look' | 'pose';
interface Choice {
  label: string;
  /** the character with this choice made */
  apply(s: AnimalSpec): AnimalSpec;
  on(s: AnimalSpec): boolean;
  none?: boolean;
}

/** Few enough to fit side by side on a phone. */
const TABS: Array<{ id: string; name: string; icon: Icon; colour: string; sections: Array<[Section, string]> }> = [
  { id: 'animal', name: 'Animal', icon: 'paw', colour: '#f9c7a4', sections: [['sp', 'Animal']] },
  { id: 'clothes', name: 'Clothes', icon: 'shirt', colour: '#f7b9c4', sections: [['body', 'Clothes']] },
  { id: 'hat', name: 'Hat', icon: 'hat', colour: '#a9d3c8', sections: [['hat', 'Hat']] },
  { id: 'extras', name: 'Extras', icon: 'glasses', colour: '#fbdc93', sections: [['face', 'Face'], ['neck', 'Neck']] },
  { id: 'hold', name: 'Hold', icon: 'balloon', colour: '#a9c5e8', sections: [['held', 'Hold']] },
  { id: 'mood', name: 'Mood', icon: 'smile', colour: '#cab4ea', sections: [['look', 'Face'], ['pose', 'Pose']] },
];

/** Tiles for small parts zoom in on where the part goes (standing pose). */
const CLOSE_UP: Partial<Record<Section, StickerDef['box']>> = {
  hat: [6, -14, 110, 98], face: [12, 2, 98, 84], look: [12, 2, 98, 84], neck: [14, 24, 92, 96],
};

const INK = 'stroke="#5e4238" stroke-linejoin="round" stroke-linecap="round"';
/** The standing mirror. The sticker goes on top of the glass. */
const MIRROR = `<ellipse cx="195" cy="426" rx="150" ry="20" fill="#5e4238" opacity="0.12"/>
  ${[[22, '#5e4238'], [13, '#e3bd90']].map(([w, c]) => `<path d="M118 368 92 424M272 368l26 56" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('')}
  <rect x="67" y="44" width="256" height="368" rx="128" fill="#ffd97a" ${INK} stroke-width="5"/>
  <clipPath id="glass"><rect x="84" y="61" width="222" height="334" rx="111"/></clipPath>
  <rect x="84" y="61" width="222" height="334" rx="111" fill="#dff0f3"/>
  <g clip-path="url(#glass)"><path d="M80 344H310V400H80Z" fill="#c3dfe0"/>
    <path d="M112 168Q116 106 164 84M108 196v7" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>
  <rect x="84" y="61" width="222" height="334" rx="111" fill="none" ${INK} stroke-width="4.5"/>
  <path d="M195 62c-30-17-24-40-10-40 7 0 10 7 10 7s3-7 10-7c14 0 20 23-10 40Z" fill="#f08e9b" ${INK} stroke-width="4.5"/>`;
/** Where the sticker goes in it, and the part of the sticker's canvas that has to fit there. */
const GLASS = 'x="77" y="72" width="236" height="315"', CANVAS = [-15, -33, 150, 200];

/** Wooden sign for the name, on strings from the mirror. */
const SIGN = `<svg class="sign" viewBox="0 -40 320 156" aria-hidden="true">
  ${[[7, '#5e4238'], [3, '#fff3df']].map(([w, c]) => `<path d="M80 30Q90-14 108-40M240 30Q230-14 212-40" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('')}
  <g filter="url(#stk)"><rect x="4" y="12" width="312" height="100" rx="30" fill="#e3bd90" stroke="#5e4238" stroke-width="4"/></g>
  <path d="M26 98h90M210 26h80" stroke="#cfa273" stroke-width="3" stroke-linecap="round"/>
  <circle cx="80" cy="28" r="4.5" fill="#5e4238"/><circle cx="240" cy="28" r="4.5" fill="#5e4238"/></svg>`;

const START: AnimalSpec = { sp: 'cat', body: 'tee' };
const MAX_HISTORY = 50;
/** Height of the name tag. The message under it starts here. */
const TAG = 196;

const bodyOf = (s: AnimalSpec): [string | undefined, string | undefined] => (Array.isArray(s.body) ? s.body : [s.body, undefined]);
const partOf = (s: AnimalSpec, kind: PartKind) => (kind === 'body' ? bodyOf(s)[0] : s[kind]);
const any = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];
/** Work that could not be saved when the player left the page. */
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
  const cur = { spec: draft ?? (existing ? null : loadDraft()) ?? first };
  let saved = JSON.stringify(first);
  const dirty = () => JSON.stringify(cur.spec) !== saved;
  draft = null;
  /** Save the work so far. Returns false when the browser refuses to store it. */
  const keep = () => {
    if (!existing) return saveDraft(dirty() ? cur.spec : null); // the first sticker still needs a name
    saveDraft(null);
    return !dirty() || store({ name: name.value.trim() || existing.name, spec: cur.spec });
  };
  // runs before the next page is drawn
  signal.addEventListener('abort', () => {
    keep();
    draft = dirty() ? cur.spec : null;
    if (location.hash !== '#/world') justSaved = ''; // only the map tells
  });

  const unlocked = unlockedOptions();
  const more = openScenes().length < SCENES.length && !isGuided();
  /** parts already in use stay available even if they are locked again */
  const opened = first;
  /** remembered while trying on outfits that have no colours */
  let colour = bodyOf(cur.spec)[1];
  let tab = TABS[0];
  const history: AnimalSpec[] = [];

  root.innerHTML = `
    <div class="page maker gingham">
      <main>
        <h1 class="sr-only">My sticker</h1>
        <section class="mirror" aria-label="Your sticker">
          <svg viewBox="0 0 390 450" aria-hidden="true">${MIRROR}<g class="reflection"></g></svg>
          <div class="corner left">${feltButton('dice', 'peach', 58, 'Surprise me', 'data-act="random"')}${feltButton('undo', 'cream', 58, 'Undo', 'data-act="undo"')}</div>
          <div class="corner right">${feltButton('done', 'green', 72, 'Done', 'data-act="done"')}</div>
        </section>
        <section class="drawer">
          <div class="tabs" role="tablist" aria-label="Parts">
            ${TABS.map((t) => `<button type="button" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-controls="maker-panel" aria-label="${t.name}" title="${t.name}" style="--tab:${t.colour}">${icon(t.icon)}</button>`).join('')}
          </div>
          <div class="paper" id="maker-panel" role="tabpanel"></div>
        </section>
      </main>
      ${shelf('sticker')}
      <dialog class="name-tag" aria-label="Name your sticker">
        <form method="dialog">
          ${SIGN}
          <input type="text" maxlength="${MAX_NAME}" aria-label="Name" autocomplete="off" enterkeyhint="done">
          ${feltButton('done', 'green', 78, 'Save sticker').replace('type="button"', 'type="submit"')}
          <p class="sorry" role="alert"></p>
          <button class="sr-only" type="button" data-close>Keep changing</button>
        </form>
      </dialog>
    </div>`;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const picture = root.querySelector<SVGGElement>('.reflection')!, panel = $('.paper');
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

  /** What a tile shows: the current character with the choice made. */
  const tileOf = (button: HTMLElement, t: Section, c: Choice): Tile => {
    const s = c.apply(cur.spec), box = CLOSE_UP[t];
    if (!box) return { button, spec: s };
    const pose = POSES[s.pose ?? (s.held ? HELD[s.held].pose : 'stand')];
    return { button, box, spec: { ...s, held: undefined, pose: undefined, eyes: s.eyes ?? pose.eyes, mouth: s.mouth ?? pose.mouth } };
  };

  // --- rendering -----------------------------------------------------------

  const renderPicture = () => {
    const def = char(AVATAR_ID, name.value, cur.spec);
    measureStickers([def]);
    // big ears and wide items make the sticker a little smaller
    const [x, y, w, h] = def.box, [cx, cy, cw, ch] = CANVAS;
    const left = Math.min(x, cx), top = Math.min(y, cy), right = Math.max(x + w, cx + cw), bottom = Math.max(y + h, cy + ch);
    picture.innerHTML = `<svg ${GLASS} viewBox="${left} ${top} ${right - left} ${bottom - top}"><g transform="translate(${x + w / 2} ${y + h / 2})">${stickerInner(def)}</g></svg>`;
    undoBtn.disabled = !history.length;
  };

  const swatchRow = () => {
    const [body, c = ''] = bodyOf(cur.spec);
    if (!body || !hasColour(body)) return '';
    const swatch = (hex: string, n: string) => `<button type="button" class="swatch${hex ? '' : ' plain'}" data-colour="${hex}" aria-pressed="${hex === c}"
      title="${n}" aria-label="${n}"${hex ? ` style="--c:${hex}"` : ''}><i></i></button>`;
    return `<div class="swatches" role="group" aria-label="Colour">${swatch('', 'Original colour')}${COLOURS.map(([n, hex]) => swatch(hex, n)).join('')}</div>`;
  };

  const drawTiles = tileArtist(panel, signal);
  /** what the panel holds now, to change only what is different */
  let swatches = '', offered = '';

  const renderSwatches = () => {
    const html = tab.id === 'clothes' ? swatchRow() : '';
    if (html === swatches) return;
    swatches = html;
    const el = panel.querySelector('.colours')!, left = el.firstElementChild?.scrollLeft ?? 0;
    const focus = document.activeElement as HTMLElement | null, colour = el.contains(focus) ? focus!.dataset.colour : undefined;
    el.innerHTML = html;
    if (el.firstElementChild) el.firstElementChild.scrollLeft = left;
    if (colour != null) el.querySelector<HTMLElement>(`[data-colour="${colour}"]`)?.focus({ preventScroll: true });
  };

  const renderPanel = () => {
    const sections = tab.sections.map(([t, title]) => ({ t, title, list: choicesFor(t) })).filter((s) => s.list.length);
    const all = sections.flatMap(({ t, list }) => list.map((c) => ({ t, c })));
    choices = all.map(({ c }) => c);

    const offer = JSON.stringify([tab.id, sections.map(({ t, list }) => [t, list.map((c) => c.label)])]);
    if (offer !== offered) {
      offered = offer;
      swatches = '';
      let i = 0;
      panel.innerHTML = `<div class="colours"></div><div class="choices">${sections.map(({ title, list }) => `
        <div class="part" role="group" aria-label="${title}">${list.map((c) =>
          `<button type="button" class="choice tap" data-i="${i++}" aria-label="${c.label}" title="${c.label}">${c.none ? icon('none') : ''}</button>`).join('')}</div>`).join('')}
        ${more && tab.id !== 'mood' ? moreCloud('Find more in My world') : ''}</div>`;
    }
    renderSwatches();
    const buttons = [...panel.querySelectorAll<HTMLElement>('.choice')];
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(choices[i].on(cur.spec))));
    drawTiles(all.flatMap(({ t, c }, i) => (c.none ? [] : [tileOf(buttons[i], t, c)])));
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
  /** Hang the name tag from the bottom of the mirror, with at least `room` pixels below its top. */
  const hang = (room: number) => {
    const r = root.querySelector('.mirror > svg')!.getBoundingClientRect();
    dialog.style.setProperty('--x', `${Math.max(8, r.left + r.width / 2 - 160)}px`);
    dialog.style.setProperty('--y', `${Math.max(40, Math.min(r.top + r.height * 0.82, innerHeight - room))}px`);
  };
  const finish = () => {
    $('.sorry').textContent = '';
    name.placeholder = defaultName();
    hang(TAG);
    dialog.showModal();
  };
  const store = (a: Avatar) => {
    if (!saveAvatar(a)) return false;
    saved = JSON.stringify(a.spec);
    justSaved = a.name;
    return true;
  };
  const save = () => {
    const done = { name: name.value.trim() || defaultName(), spec: cur.spec };
    if (store(done)) {
      location.hash = next;
      return;
    }
    $('.sorry').textContent = 'Sorry, this browser could not save the sticker.';
    hang(TAG + $('.sorry').offsetHeight + 8);
  };

  // --- events --------------------------------------------------------------

  const acts: Record<string, () => void> = { undo, random: randomise, done: finish };
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-act], [data-tab], [data-i], [data-colour], [data-close]');
    if (!b) return;
    const { act, tab: t, i, colour: c } = b.dataset;
    if (act) acts[act]();
    else if (t) showTab(t);
    else if (i) change(choices[+i].apply(cur.spec));
    else if (c != null) {
      colour = c || undefined;
      change(withPart(cur.spec, 'body', bodyOf(cur.spec)[0]));
    } else dialog.close();
  }, { signal });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close(); // next to the name tag
  }, { signal });
  $('dialog form').addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  }, { signal });
  $('.tabs').addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    showTab(TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length].id);
    $(`#tab-${tab.id}`).focus();
  }, { signal });
  // a phone can close a page in the background without telling it
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keep();
  }, { signal });
  window.addEventListener('pagehide', keep, { signal });
  window.addEventListener('beforeunload', (e) => {
    if (!keep()) e.preventDefault();
  }, { signal });

  name.value = existing?.name ?? '';
  renderPicture();
  showTab(tab.id);
  if (isGuided()) guideMaker(root, signal);
}
