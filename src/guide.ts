// The felt hand of the tutorial (see tutorial.ts): it shows where to tap, and what to drag where. It never blocks anything,
// and waits while the player is busy.

import { isCharacter } from './art/animals/base';
import type { Stage } from './editor/stage';
import { thumb } from './editor/tray';
import { callBalloon, type Flight } from './flight';
import { foundEggs, lookOf } from './progress';
import { mirror } from './shelf';
import { MIRROR, ROOM, endTutorial, mayLeave, nextMove } from './tutorial';
import { felt, feltButton } from './ui';
import { AVATAR_ID } from './world';

/** How often to look what the player should do (milliseconds). */
const TICK = 200;
/** The hand comes back after the player did nothing for this long (milliseconds). */
const IDLE = 700;
/** One round of showing how to drag (milliseconds). */
const ROUND = 2800;
/** Room that the hand needs next to where it points, in pixels. */
const REACH = 110;

type Pt = { x: number; y: number };
interface Hint {
  /** for screen readers */
  say: string;
  /** tap here, in client pixels... */
  at: Pt;
  /** ...or drag from there to here */
  to?: Pt;
  /** the sticker that is dragged, and its width in pixels */
  carry?: { picture: () => string; width: number };
  /** show this for one round only, and then tell, so that something else can have its turn */
  done?: () => void;
  /** the open dialog, which lies on top of everything else */
  host?: HTMLElement;
}

const INK = 'stroke="#5e4238" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
/** A felt glove with a knitted cuff. The tip of its finger is at (41, 5). */
const HAND = `<svg viewBox="0 0 106 136" aria-hidden="true"><g filter="url(#stk)">
  <path d="M30 70V16a11 11 0 0 1 22 0V47Q55 42 62 43 69 45 70 52 76 48 82 53 86 57 86 63 95 64 95 74V88Q95 104 84 109H46Q36 106 29 96L12 79Q6 71 12 66 19 61 26 67Z" fill="#f08e9b" ${INK}/>
  <path d="M52 48V66M70 53V67M86 64V72" fill="none" ${INK}/>
  <path d="M41 62V17M40 92Q34 88 24 77M52 98H80" fill="none" stroke="#fff3df" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 5"/>
  <rect x="37" y="104" width="56" height="25" rx="9" fill="#fff1dc" ${INK}/>
  <path d="M50 110v13M80 110v13" fill="none" stroke="#d9b483" stroke-width="3" stroke-linecap="round"/>
  <circle cx="65" cy="116.5" r="6" fill="#a9cbe8" stroke="#5e4238" stroke-width="2.6"/><circle cx="63" cy="116.5" r="1.1" fill="#5e4238"/><circle cx="67" cy="116.5" r="1.1" fill="#5e4238"/></g></svg>`;

const middle = (el: Element): Pt => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};
const isShown = (el: Element | null): el is HTMLElement => !!el && el.getClientRects().length > 0;
const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const place = (p: Pt) => `translate(${p.x}px, ${p.y}px)`;

/** Keep showing what `next` says, until the page closes. */
function showHand(signal: AbortSignal, next: (idle: boolean) => Hint | null) {
  const el = document.createElement('div');
  el.className = 'guide';
  el.innerHTML = `<div class="spot"></div><div class="hand" aria-hidden="true"><div class="carry"></div>${HAND}</div><p class="sr-only" role="status"></p>`;
  const spot = el.querySelector<HTMLElement>('.spot')!, hand = el.querySelector<HTMLElement>('.hand')!;
  const carry = el.querySelector<HTMLElement>('.carry')!, status = el.querySelector('p')!;
  document.body.append(el);

  const fingers = new Set<number>();
  let active = performance.now();
  /** what the hand is showing, and what it would show at the last look: it waits until nothing moves */
  let shown = '', before = '', moves: Animation[] = [], turn = 0;
  const touch = () => (active = performance.now());
  const clear = () => {
    clearTimeout(turn);
    moves.forEach((m) => m.cancel());
    moves = [];
    shown = '';
    el.classList.remove('on', 'dragging', 'drop');
  };

  const show = (h: Hint) => {
    clear();
    el.classList.add('on');
    hand.style.transform = place(h.at);
    spot.style.transform = place(h.to ?? h.at);
    // the hand lies towards the middle of the screen
    const down = h.at.y + REACH > innerHeight, left = Math.max(h.at.x, h.to?.x ?? 0) + REACH > innerWidth;
    hand.style.setProperty('--turn', `${(down ? 155 : 20) * (left ? 1 : -1)}deg`);
    carry.innerHTML = '';
    if (h.done) turn = window.setTimeout(() => { clear(); h.done!(); }, ROUND);
    if (!h.to) return;
    el.classList.add('dragging');
    if (isStill()) return;
    if (h.carry) {
      carry.style.width = `${h.carry.width}px`;
      carry.innerHTML = h.carry.picture();
    }
    const from = place(h.at), to = place(h.to), round = { duration: ROUND, iterations: Infinity };
    moves = [
      hand.animate([
        { transform: from, opacity: 0 }, { transform: from, opacity: 1, offset: 0.1 }, { transform: from, offset: 0.25, easing: 'ease-in-out' },
        { transform: to, offset: 0.7 }, { transform: to, opacity: 1, offset: 0.88 }, { transform: to, opacity: 0 },
      ], round),
      carry.animate([{ opacity: 0 }, { opacity: 0, offset: 0.18 }, { opacity: 0.9, offset: 0.25 }, { opacity: 0.9, offset: 0.88 }, { opacity: 0 }], round),
    ];
  };

  const tick = () => {
    const idle = !fingers.size && performance.now() - active > IDLE;
    const h = document.hidden ? null : next(idle);
    const host = h?.host ?? document.body;
    if (el.parentElement !== host) host.append(el);
    if (h && status.textContent !== h.say) status.textContent = h.say;
    if (!h || !idle) {
      clear();
      before = '';
      // while something is dragged, only show where it can go
      if (h?.to && fingers.size) {
        el.classList.add('drop');
        spot.style.transform = place(h.to);
      }
      return;
    }
    const now = JSON.stringify([h.say, h.at, h.to].map((p) => (p && typeof p === 'object' ? [Math.round(p.x), Math.round(p.y)] : p)));
    if (now === before && now !== shown) {
      show(h);
      shown = now;
    } else if (now !== shown) clear();
    before = now;
  };

  const on = (types: string[], fn: (e: Event) => void) => types.forEach((t) => window.addEventListener(t, fn, { capture: true, passive: true, signal }));
  on(['pointerdown'], (e) => { fingers.add((e as PointerEvent).pointerId); touch(); tick(); });
  on(['pointerup', 'pointercancel'], (e) => { fingers.delete((e as PointerEvent).pointerId); touch(); });
  on(['wheel', 'keydown', 'scroll', 'resize'], touch);
  on(['blur'], () => fingers.clear());
  const timer = setInterval(tick, TICK);
  signal.addEventListener('abort', () => {
    clearInterval(timer);
    clear();
    el.remove();
  });
}

/** A button in the corner of `where` to skip the tutorial. It asks first. */
function offerSkip(root: HTMLElement, where: HTMLElement, signal: AbortSignal) {
  where.insertAdjacentHTML('beforeend', `<div class="skip">${feltButton('skip', 'cream', 46, 'Skip the tutorial', 'aria-haspopup="dialog"')}</div>`);
  root.insertAdjacentHTML('beforeend', `<dialog class="ask patch skip-ask" aria-labelledby="skip-title"><div class="body">
    <h2 id="skip-title">Skip the tutorial?</h2>
    <button type="button" class="tap" data-skip="yes">${felt('skip', 'pink', 76)}<b>Skip</b></button>
    <button type="button" class="tap" data-skip="no" autofocus>${felt('done', 'green', 76)}<b>Keep going</b></button></div></dialog>`);
  const ask = root.querySelector<HTMLDialogElement>('.skip-ask')!;
  where.querySelector('.skip button')!.addEventListener('click', () => ask.showModal(), { signal });
  ask.addEventListener('click', (e) => {
    const answer = (e.target as Element).closest<HTMLElement>('[data-skip]')?.dataset.skip;
    if (answer || e.target === ask) ask.close(); // a button, or next to the card
    if (answer !== 'yes') return;
    endTutorial();
    location.hash = '#/world';
  }, { signal });
  // the shortcuts of the editor wait until the card is closed
  ask.addEventListener('keydown', (e) => e.stopPropagation(), { signal });
}

/** The tutorial in My room. The buttons to My sticker and My world appear when the player gets that far. */
export function guideRoom(root: HTMLElement, stage: Stage, signal: AbortSignal) {
  const { store, defs } = stage;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const world = $('.back');
  world.insertAdjacentHTML('afterend', `<a class="tap to-sticker" href="#/my-sticker/${ROOM.id}" aria-label="My sticker" title="My sticker" draggable="false">${mirror()}</a>`);
  const sticker = $('.to-sticker');
  const buttons = () => {
    const made = store.isUsed(MIRROR) || defs.has(AVATAR_ID);
    for (const [b, open] of [[sticker, made], [world, mayLeave()]] as const) if (b.hidden === open) b.hidden = !open;
  };
  offerSkip(root, $('.stage-wrap'), signal);
  world.classList.add('arriving');
  buttons();
  const off = store.onChange(buttons);
  signal.addEventListener('abort', () => off());

  const tap = (el: HTMLElement, say: string): Hint => ({ at: middle(el), say });
  const button = (act: string, say: string) => tap($(`[data-act="${act}"]`), say);
  const isClosed = () => $('.drawer').classList.contains('closed');
  const carried = (sid: string, scale: number) => {
    const def = defs.get(sid)!;
    return { picture: () => thumb(def), width: def.box[2] * scale * stage.pxPerUnit() };
  };
  let flight: Flight | undefined;
  const inView = (p: Pt) => stage.contains(p.x, p.y);

  const fromDrawer = (sid: string, goal: Pt, idle: boolean): Hint => {
    const def = defs.get(sid)!, { name } = def;
    if (isClosed()) return button('drawer', 'Open the sticker drawer.');
    if (store.selected) return button('done', 'Tap Done to go back to the stickers.');
    const slot = $(`.slot[data-sid="${sid}"]`);
    if (!isShown(slot)) return isCharacter(def) ? button('characters', 'Show the characters.') : button('things', 'Show the things.');
    const at = middle(slot), paper = $('.editor .paper').getBoundingClientRect();
    const reachable = at.x > paper.left && at.x < paper.right && at.y > paper.top && at.y < paper.bottom;
    if (!reachable && idle) slot.scrollIntoView({ block: 'center', inline: 'center' });
    const to = stage.toClient(goal), say = `Drag this sticker into the room: ${name}.`;
    return inView(to) ? { at, to, say, carry: carried(sid, def.scale) } : { at, say };
  };
  /** What keeps the player from reaching this point, if anything. */
  const uncover = (...points: Pt[]): Hint | null => {
    if (points.every(inView)) return null;
    if (stage.zoom > 1.01) return button('out', 'Zoom out.');
    return isClosed() ? null : button('drawer', 'Close the sticker drawer.');
  };

  showHand(signal, (idle) => {
    // let the player enjoy the bigger room, or read the card
    if (stage.growing || root.querySelector('dialog[open], .wishes:not([hidden])')) return null;
    const move = nextMove(store.placed, defs, foundEggs(ROOM), lookOf(ROOM).picture);
    switch (move.do) {
      case 'sticker': return tap(sticker, 'Tap My sticker to make your own sticker.');
      case 'world': {
        flight ??= callBalloon(stage, defs.get(AVATAR_ID)!, signal);
        if (flight.busy) return null;
        const at = flight.at();
        return at ? { at, say: 'You can choose a new place! Tap the balloon to fly there.' } : tap(world, 'You can choose a new place! Tap My world to go there.');
      }
      case 'place': return fromDrawer(move.sid, move, idle);
      case 'front': {
        if (store.selected === move.id) return button('front', 'Bring your sticker to the front.');
        const at = stage.toClient(store.get(move.id)!);
        return uncover(at) ?? { at, say: 'Tap your sticker.' };
      }
      case 'move': {
        const p = store.get(move.id)!, at = stage.toClient(p), to = stage.toClient(move);
        return uncover(at, to) ?? { at, to, say: `Drag ${defs.get(p.sid)!.name} over here.`, carry: carried(p.sid, p.s) };
      }
    }
  });
}

/**
 * The end of the tutorial, on the map: how to choose the first place. The hand drags each sticker on the card to the
 * empty spot in turn, and starts with any of them, so it doesn't favour one. `width` is that of a place on the map.
 */
export function guideChoice(card: HTMLElement, goal: Element, width: () => number, signal: AbortSignal) {
  const stickers = [...card.querySelectorAll<HTMLImageElement>('[data-i] img')];
  let i = Math.floor(Math.random() * stickers.length);
  showHand(signal, () => {
    const img = stickers[i], at = middle(img), to = middle(goal);
    const hint: Hint = { at, say: 'Choose a place, and drag its sticker to the empty spot on the map.', done: () => { i = (i + 1) % stickers.length; } };
    // when the player scrolled away from the spot, only point at the stickers
    return document.elementFromPoint(to.x, to.y)?.closest('.town') ? { ...hint, to, carry: { picture: () => `<img src="${img.src}" alt="">`, width: width() } } : hint;
  });
}

/** The tutorial in the sticker maker: make two choices, then save. */
export function guideMaker(root: HTMLElement, signal: AbortSignal) {
  const chosen = new Set<string>(), CHOICES = 2;
  const tabs = [...root.querySelectorAll<HTMLElement>('[data-tab]')];
  const current = () => tabs.find((t) => t.getAttribute('aria-selected') === 'true')!;
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-i], [data-colour], [data-act="random"]');
    if (!b) return;
    if (b.dataset.act) tabs.forEach((t) => chosen.add(t.id));
    else chosen.add(current().id);
  }, { signal });

  offerSkip(root, root.querySelector<HTMLElement>('.mirror')!, signal);

  showHand(signal, () => {
    if (root.querySelector('.skip-ask[open]')) return null;
    const dialog = root.querySelector<HTMLDialogElement>('.name-tag[open]');
    if (dialog) return { at: middle(dialog.querySelector('[type="submit"]')!), say: 'Give your sticker a name, then save it.', host: dialog };
    if (chosen.size >= CHOICES) return { at: middle(root.querySelector('[data-act="done"]')!), say: 'Tap Done when you like your sticker.' };
    const tab = current();
    if (chosen.has(tab.id)) {
      const next = tabs.find((t) => !chosen.has(t.id))!;
      return { at: middle(next), say: `Tap ${next.title}.` };
    }
    const panel = root.querySelector('.paper')!.getBoundingClientRect();
    const tile = [...root.querySelectorAll<HTMLElement>('.choice:not([aria-pressed="true"]):not([aria-label="None"])')]
      .find((t) => middle(t).y > panel.top && middle(t).y < panel.bottom);
    return tile ? { at: middle(tile), say: `Choose one: ${tab.title}.` } : null;
  });
}
