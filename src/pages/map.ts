// The map of "My world", where the game opens. Tap an open place to go in; closed ones hide under a cloud,
// which does nothing. The event island is under a cloud when there is no event.

import { CLOUD_RATIO, MAP_H, MAP_W, EVENT_SPOT, PLACE, SPOTS, art, artUrl, islandArt } from '../art/map';
import { SCENES as ALL } from '../art/scenes';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { currentEvent } from '../events';
import { foundEggs, isOpen, isSeen, openScenes, takeUnrevealed } from '../progress';
import { shelf } from '../shelf';
import { takeSaved } from '../studio';
import { icon } from '../ui';

/** The places that are on the map already. */
const SCENES = ALL.filter((s) => SPOTS[s.id]);
const spotOf = (s: SceneDef) => (s.event ? EVENT_SPOT : SPOTS[s.id]);
const newest = () => openScenes().filter((s) => SPOTS[s.id]).at(-1)!;

/** Part of its height that the cloud over the next place is lowered, so the building peeks out. */
const PEEK = 0.3;
/** Height of the player's sticker on the map. */
const PLAYER = 57;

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

/** The buttons under a place count its wishes. */
function counter(s: SceneDef) {
  const spot = spotOf(s), n = s.eggs?.length ?? 0, found = foundEggs(s).size, w = 9.5 + n * 12.7;
  return `<g class="counter" transform="translate(${spot.x + (PLACE - w) / 2} ${spot.y + 120.5})">
    <rect x="1" y="1" width="${w - 2}" height="14" rx="7" fill="#fff8ec" stroke="#8a6555" stroke-width="2"/>
    ${Array.from({ length: n }, (_, i) => `<circle cx="${11 + i * 12.7}" cy="8" r="3.9" stroke-width="1.6" ${i < found ? 'fill="#f08e9b" stroke="#5e4238"' : 'fill="#fffaf0" stroke="#b99c86"'}/>`).join('')}</g>`;
}

/** A star by a place that is new. */
const star = (s: SceneDef) => (isSeen(s) ? '' : `<g class="new" transform="translate(${spotOf(s).x + 108} ${spotOf(s).y + 49}) scale(0.79)"><g filter="url(#stk)">${icon('star').replace('<svg', '<svg width="48" height="48"')}</g></g>`);

/** The player's sticker stands by the newest place. */
function player(s: SceneDef) {
  const me = avatarSticker() ?? sampleAvatar(), spot = SPOTS[s.id];
  measureStickers([me]);
  const k = PLAYER / me.box[3], x = Math.max((me.box[2] * k) / 2 + 4, spot.x + 32);
  return `<g transform="translate(${x} ${spot.y + 98})"><g class="bob"><g transform="scale(${k})">${stickerInner(me)}</g></g></g>${star(s)}`;
}

/** On screens wider than the map, the sides of the painting fade into the sea around it. */
const shores = `<linearGradient id="shore"><stop stop-color="#8fc9dc"/><stop offset="1" stop-color="#8fc9dc" stop-opacity="0"/></linearGradient>
    <g class="shores"><rect width="16" height="${MAP_H}" fill="url(#shore)"/><rect width="16" height="${MAP_H}" fill="url(#shore)" transform="matrix(-1 0 0 1 ${MAP_W} 0)"/></g>`;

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

/** Points up to the event island while that is out of view, because the map opens at the newest place. */
const eventSign = (s: SceneDef) => `<button type="button" class="tap event-sign" aria-label="Go to ${s.name}" title="${s.name}"><span><img src="${artUrl(`place-${s.id}`)}" alt="" draggable="false"></span></button>`;

function mapSvg(cleared: SceneDef[]) {
  const places = [...SCENES].sort((a, b) => SPOTS[a.id].y - SPOTS[b.id].y);
  const open = places.filter(isOpen), next = SCENES.find((s) => !isOpen(s));
  const event = currentEvent();
  return `<svg class="town" viewBox="0 0 ${MAP_W} ${MAP_H}" role="group" aria-label="Map">
    ${art(islandArt(), 0, 0, MAP_W, MAP_H)}${shores}
    ${places.map((s, i) => (isOpen(s) ? '' : cloud(s, i, next))).join('')}
    ${open.map(building).join('')}${event ? building(event) : quietIsland()}
    ${cleared.map(clearing).join('')}
    <g class="signs">${open.map(counter).join('')}${player(newest())}${event ? counter(event) + star(event) : ''}</g>
    ${SCENES.filter(isOpen).map(target).join('')}${event ? target(event) : ''}</svg>`;
}

export function mountMap(root: HTMLElement, signal: AbortSignal) {
  const saved = takeSaved(), cleared = takeUnrevealed(), event = currentEvent();
  root.innerHTML = `
    <div class="page world">
      <main><h1 class="sr-only">My world</h1>${mapSvg(cleared)}</main>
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
  }, { root: main, threshold: 0.5 });
  watcher.observe(place.querySelector('.place')!);
  signal.addEventListener('abort', () => watcher.disconnect());
  sign.addEventListener('click', () => main.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), { signal });
}
