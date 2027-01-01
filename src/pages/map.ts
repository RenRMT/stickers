// The map of "My world". Tap an open place to go in; closed ones hide under a cloud,
// which does nothing. A hot air balloon floats by the newest place: that is where the player is. The event island is under a cloud when there is no event.

import { CLOUD_RATIO, MAP_H, MAP_W, EVENT_SPOT, PLACE, SPOTS, art, artUrl, balloonArt, balloonAt, landArt } from '../art/map';
import { BALLOON, SCENES as ALL } from '../art/scenes';
import type { SceneDef } from '../art/types';
import newStar from '../assets/map/new-star.svg?raw';
import { avatarSticker } from '../avatar';
import { currentEvent } from '../events';
import { landBalloon, rider } from '../flight';
import { foundEggs, isOpen, isSeen, openScenes, takeUnrevealed } from '../progress';
import { shelf } from '../shelf';
import { takeSaved } from '../studio';

/** The places that are on the map already. */
const SCENES = ALL.filter((s) => SPOTS[s.id]);
const spotOf = (s: SceneDef) => (s.event ? EVENT_SPOT : SPOTS[s.id]);
const newest = () => openScenes().filter((s) => SPOTS[s.id]).at(-1)!;

/** Part of its height that the cloud over the next place is lowered, so the building peeks out. */
const PEEK = 0.3;

const wishes = (s: SceneDef) => `${foundEggs(s).size} of ${s.eggs?.length ?? 0} wishes`;

function cloud(s: SceneDef, i: number, next: SceneDef | undefined) {
  const [no, x, y, w] = SPOTS[s.id].cloud, h = w * CLOUD_RATIO, peek = s === next;
  return art(`cloud-${no}`, x, peek ? y + h * PEEK : y, w, h,
    peek ? 'opacity="0.96"' : `class="drift" style="animation-duration: ${5 + (i % 3)}s"`);
}

/** The cloud of a place that just opened: two copies that move apart and fade. It starts where it was: lowered, except on the event island. */
function clearing(s: SceneDef) {
  const [no, x, y, w] = spotOf(s).cloud, h = w * CLOUD_RATIO, top = s.event ? y : y + h * PEEK;
  return ['left', 'right'].map((side) => art(`cloud-${no}`, x, top, w, h, `class="clearing ${side}"`)).join('');
}

const HOLE = '<circle r="4.4" fill="#fffaf0" stroke="#b08a75" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="1.9 2.05"/>';
const BUTTON = `<circle r="4.6" fill="#f2919f" stroke="#5e4238" stroke-width="1.5"/><circle r="3.1" fill="none" stroke="#dd7480" stroke-width="0.7"/>
  <circle cx="-1.2" r="0.75" fill="#5e4238"/><circle cx="1.2" r="0.75" fill="#5e4238"/>`;

/** The ribbon under a place counts its wishes: a hole for each, and a button sewn on when it is found. */
function counter(s: SceneDef) {
  const spot = spotOf(s), n = s.eggs?.length ?? 0, found = foundEggs(s).size, w = 16.6 + n * 11.35;
  const ribbon = `M2.9 2.2H${w - 2.9}l-2.5 6.8 2.5 6.8H2.9L5.4 9Z`;
  return `<g class="counter" stroke-linejoin="round" transform="translate(${spot.x + (PLACE - w) / 2} ${spot.y + 120.5})">
    <path d="${ribbon}" fill="#fdebc8" stroke="#fffdf8" stroke-width="3.8"/><path d="${ribbon}" fill="#fdebc8" stroke="#5e4238" stroke-width="1.8"/>
    ${Array.from({ length: n }, (_, i) => `<g transform="translate(${14 + i * 11.35} 9)">${i < found ? BUTTON : HOLE}</g>`).join('')}</g>`;
}

/** A star by a place that is new. */
const star = (s: SceneDef) => (isSeen(s) ? '' : `<g class="new" transform="translate(${spotOf(s).x + 108} ${spotOf(s).y + 49}) scale(0.72)">${newStar}</g>`);

/** The balloon floats by the newest place. Tap it to go in. `landing`: the player is still in it. */
function balloon(landing: boolean) {
  const { x, y } = balloonAt(SPOTS[newest().id]);
  const me = landing && avatarSticker();
  return `<g class="flying">${balloonArt(x, y, undefined, me ? rider(me) : '')}</g>`;
}
function balloonTarget() {
  const [x, y, w, h] = balloonAt(SPOTS[newest().id]).hit;
  return `<a href="#/world/${BALLOON.id}" aria-label="${BALLOON.name}, at ${newest().name}"><rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></a>`;
}

/** Touch area of an open place. These lie on top of all the art, in the order in which the places open. */
function target(s: SceneDef) {
  const [x, y, w, h] = spotOf(s).hit;
  return `<a href="#/world/${s.id}" aria-label="${s.name}, ${wishes(s)}${isSeen(s) ? '' : ', new'}"><rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></a>`;
}

const building = (s: SceneDef) => (artUrl(`place-${s.id}`) ? art(`place-${s.id}`, spotOf(s).x, spotOf(s).y, PLACE, PLACE, 'class="building"') : '');

/** The event island without an event. */
function quietIsland() {
  const [no, x, y, w] = EVENT_SPOT.cloud;
  return art(`cloud-${no}`, x, y, w, w * CLOUD_RATIO, 'class="drift"');
}

/** Points down to the event island while that is out of view, because the map opens at the newest place. */
const eventSign = (s: SceneDef) => `<button type="button" class="tap event-sign" aria-label="Go to ${s.name}" title="${s.name}"><span><img src="${artUrl(`place-${s.id}`)}" alt="" draggable="false"></span></button>`;

function mapSvg(cleared: SceneDef[], landing: boolean) {
  const places = [...SCENES].sort((a, b) => SPOTS[a.id].y - SPOTS[b.id].y);
  const open = places.filter(isOpen), next = SCENES.find((s) => !isOpen(s));
  const event = currentEvent();
  return `<svg class="town" viewBox="0 0 ${MAP_W} ${MAP_H}" role="group" aria-label="Map">
    ${landArt(event?.event!.theme)}
    ${next ? building(next) : ''}${places.map((s, i) => (isOpen(s) ? '' : cloud(s, i, next))).join('')}
    ${open.map(building).join('')}${event ? building(event) : quietIsland()}
    ${cleared.map(clearing).join('')}
    <g class="signs">${open.map(counter).join('')}${balloon(landing)}${star(newest())}${event ? counter(event) + star(event) : ''}</g>
    ${SCENES.filter(isOpen).map(target).join('')}${event ? target(event) : ''}${balloonTarget()}</svg>`;
}

/** `landing`: the player comes from the tutorial, in the balloon. */
export function mountMap(root: HTMLElement, signal: AbortSignal, landing = false) {
  const saved = takeSaved(), cleared = takeUnrevealed(), event = currentEvent();
  root.innerHTML = `
    <div class="page world">
      <main><h1 class="sr-only">My world</h1>${mapSvg(cleared, landing)}</main>
      ${event ? eventSign(event) : ''}
      ${shelf('world')}
      <p class="sr-only saved" role="status"></p>
    </div>`;
  const main = root.querySelector('main')!, town = root.querySelector<SVGSVGElement>('.town')!;
  // screen readers only announce what changes after the page is there
  if (saved) setTimeout(() => !signal.aborted && (root.querySelector('.saved')!.textContent = `${saved} is ready!`), 300);

  // where something just opened, or else the newest place
  const spot = spotOf(cleared.at(-1) ?? newest());
  main.scrollTop = (spot.y + PLACE / 2) * (town.getBoundingClientRect().width / MAP_W) - main.clientHeight / 2;
  if (landing) landBalloon(town.querySelector('.flying')!);
  if (event) watchEvent(root, main, event, signal);
}

/** Shows the sign only while most of the event island is out of view. */
function watchEvent(root: HTMLElement, main: HTMLElement, event: SceneDef, signal: AbortSignal) {
  const sign = root.querySelector<HTMLElement>('.event-sign')!, place = root.querySelector<SVGAElement>(`.town a[href="#/world/${event.id}"]`)!;
  const watcher = new IntersectionObserver((seen) => {
    const away = seen.at(-1)!.intersectionRatio < 0.5;
    // the sign is about to disappear: keep the keyboard at the place it led to
    if (!away && document.activeElement === sign) place.focus({ preventScroll: true });
    sign.classList.toggle('away', away);
  }, { root: main, rootMargin: '0px 0px -100px', threshold: 0.5 }); // the shelf covers the bottom
  watcher.observe(place.querySelector('.place')!);
  signal.addEventListener('abort', () => watcher.disconnect());
  sign.addEventListener('click', () => main.scrollTo({ top: main.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), { signal });
}
