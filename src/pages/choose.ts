// Choosing the next place: a card above the shelf with the stickers of a few places. Drag one to the empty spot on the
// map, or tap it to send it there.

import { PLACE, artUrl } from '../art/map';
import type { SceneDef } from '../art/types';
import { isStill } from '../flight';
import { loadSfx, playSfx } from '../sfx';
import { swallowClick } from '../ui';

/** Movement (px) before a press becomes a drag. */
const SLOP = 8;
/** A sticker may also be dropped this far (px) next to the spot. */
const NEAR = 44;
/** How long a sticker that was tapped flies (milliseconds). */
const FLY = 650;

type Pt = { x: number; y: number };

interface Choice {
  places: SceneDef[];
  /** the empty spot, as an element of the map */
  goal: SVGElement;
  /** pixels per unit of the map */
  scale: () => number;
  /** scroll the map until the spot is in view */
  showGoal: () => void;
  onChoose: (place: SceneDef) => void;
}

/** Adds the card to the page. */
export function mountChoose(page: HTMLElement, { places, goal, scale, showGoal, onChoose }: Choice, signal: AbortSignal) {
  loadSfx();
  const card = document.createElement('section');
  card.className = 'choose patch';
  card.setAttribute('aria-labelledby', 'choose-title');
  card.innerHTML = `<h2 id="choose-title">Choose the next place</h2><div class="offer">${places.map((s, i) =>
    `<button type="button" class="tap" data-i="${i}" aria-label="${s.name}" title="${s.name}"><img src="${artUrl(`place-${s.id}`)}" alt="" draggable="false"></button>`).join('')}</div>`;
  page.append(card);

  const spot = goal.querySelector('.hit')!;
  const box = () => spot.getBoundingClientRect();
  const isOver = ({ x, y }: Pt) => {
    const r = box(), c = card.getBoundingClientRect();
    if (x > c.left && x < c.right && y > c.top && y < c.bottom) return false; // back on the card
    return x > r.left - NEAR && x < r.right + NEAR && y > r.top - NEAR && y < r.bottom + NEAR;
  };
  const buttonAt = (e: Event) => (e.target as Element).closest<HTMLButtonElement>('[data-i]');

  let drag: { btn: HTMLButtonElement; pid: number; from: Pt; ghost?: HTMLElement } | null = null;
  let ghost: HTMLElement | undefined;
  /** a sticker is on its way, or arrived */
  let sent = false;

  /** The sticker, as large as it will be on the map. */
  const lift = (btn: HTMLButtonElement) => {
    ghost = document.createElement('div');
    ghost.className = 'drag-ghost over';
    ghost.style.width = ghost.style.height = `${PLACE * scale()}px`;
    ghost.innerHTML = btn.innerHTML;
    document.body.append(ghost);
    btn.classList.add('lifting');
    playSfx('take');
    return ghost;
  };
  const move = (el: HTMLElement, { x, y }: Pt) => (el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`);
  const letGo = () => {
    ghost?.remove();
    ghost = undefined;
    drag?.btn.classList.remove('lifting');
    drag = null;
    goal.classList.remove('over');
  };
  const choose = (btn: HTMLButtonElement) => {
    sent = true;
    playSfx('place');
    onChoose(places[+btn.dataset.i!]);
    letGo();
  };

  card.addEventListener('pointerdown', (e) => {
    const btn = buttonAt(e);
    if (!btn || drag || sent || (e.button !== 0 && e.pointerType === 'mouse')) return;
    drag = { btn, pid: e.pointerId, from: { x: e.clientX, y: e.clientY } };
    btn.setPointerCapture(e.pointerId);
  }, { signal });
  card.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const at = { x: e.clientX, y: e.clientY };
    if (!drag.ghost) {
      if (Math.hypot(at.x - drag.from.x, at.y - drag.from.y) < SLOP) return;
      drag.ghost = lift(drag.btn);
      showGoal();
    }
    move(drag.ghost, at);
    goal.classList.toggle('over', isOver(at));
  }, { signal });
  card.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const { btn, ghost: dragged } = drag;
    if (!dragged) return letGo(); // a tap: its click follows
    swallowClick();
    if (isOver({ x: e.clientX, y: e.clientY })) choose(btn);
    else letGo();
  }, { signal });
  card.addEventListener('pointercancel', (e) => { if (e.pointerId === drag?.pid) letGo(); }, { signal });

  // a tap, Enter, the space bar, or a screen reader
  card.addEventListener('click', (e) => {
    const btn = buttonAt(e);
    if (!btn || sent || drag) return;
    if (isStill()) return choose(btn);
    sent = true;
    const r = btn.querySelector('img')!.getBoundingClientRect(), from = { x: r.left + r.width / 2, y: r.top + r.height / 2 }, flying = lift(btn), small = r.width / (PLACE * scale());
    showGoal();
    let start: number | undefined;
    const step = (now: number) => {
      if (signal.aborted) return;
      start ??= now;
      // the map may still be scrolling, so look where the spot is every time
      const t = Math.min(1, (now - start) / FLY), k = t * t * (3 - 2 * t), to = box();
      move(flying, { x: from.x + (to.left + to.width / 2 - from.x) * k, y: from.y + (to.top + to.height / 2 - from.y) * k - Math.sin(Math.PI * t) * 40 });
      flying.style.scale = `${small + (1 - small) * k}`;
      if (t < 1) requestAnimationFrame(step);
      else choose(btn);
    };
    requestAnimationFrame(step);
  }, { signal });
  signal.addEventListener('abort', letGo);
  return card;
}
