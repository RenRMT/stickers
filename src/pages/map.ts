// The map of "My world". Tap an open place to go in; empty spots hide under a cloud, which does nothing. When the player
// may choose the next place, its spot is clear, and choose.ts shows the stickers for it. A hot air balloon floats by the
// newest place: that is where the player is. The event island is under a cloud when there is no event.

import { CLOUD_RATIO, MAP_W, PLACE, art, artUrl, balloonArt, balloonAt, emptySpot, landArt, mapFor, type TownMap } from '../art/map';
import type { Spot } from '../art/islands';
import { BALLOON, SCENES } from '../art/scenes';
import type { SceneDef } from '../art/types';
import newStar from '../assets/map/new-star.svg?raw';
import { avatarSticker } from '../avatar';
import { currentEvent } from '../events';
import { LAND, flyBalloon, isStill, landBalloon, rider } from '../flight';
import { guideChoice } from '../guide';
import { canChoose, choosePlace, foundEggs, isSeen, offer, openScenes, takeUnrevealed } from '../progress';
import { shelf } from '../shelf';
import { takeSaved } from '../studio';
import { endTutorial, isFirstChoice } from '../tutorial';
import { mountChoose } from './choose';

/** The open places that are on the map. */
const openPlaces = () => openScenes().filter((s) => artUrl(`place-${s.id}`));
const newest = () => openPlaces().at(-1)!;
const townMap = (): TownMap => mapFor(openPlaces().map((s) => s.id), SCENES.length);
const spotOf = (s: SceneDef): Spot => (s.event ? townMap().eventSpot : townMap().spots[s.id]);

const wishes = (s: SceneDef) => `${foundEggs(s).size} of ${s.eggs?.length ?? 0} wishes`;

function cloud({ cloud: [no, x, y, w] }: Spot, i: number) {
  return art(`cloud-${no}`, x, y, w, w * CLOUD_RATIO, `class="drift" style="animation-duration: ${5 + (i % 3)}s"`);
}

/** The cloud of a spot that is free now: two copies that move apart and fade. */
const clearing = ({ cloud: [no, x, y, w] }: Spot) =>
  ['left', 'right'].map((side) => art(`cloud-${no}`, x, y, w, w * CLOUD_RATIO, `class="clearing ${side}"`)).join('');

/** The spot for the place that the player may choose now. */
function goalArt({ x, y, hit }: Spot) {
  return `<g class="goal"><rect class="hit" x="${hit[0]}" y="${hit[1]}" width="${hit[2]}" height="${hit[3]}" fill="none"/>
    <ellipse cx="${x + PLACE / 2}" cy="${y + 104}" rx="54" ry="32"/></g>`;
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
  const { x, y } = balloonAt(spotOf(newest()));
  const me = landing && avatarSticker();
  return `<g class="flying">${balloonArt(x, y, undefined, me ? rider(me) : '')}</g>`;
}
function balloonTarget() {
  const [x, y, w, h] = balloonAt(spotOf(newest())).hit;
  return `<a href="#/world/${BALLOON.id}" aria-label="${BALLOON.name}, at ${newest().name}"><rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></a>`;
}

/** Touch area of an open place. These lie on top of all the art, in the order in which the places open. */
function target(s: SceneDef) {
  const [x, y, w, h] = spotOf(s).hit;
  return `<a href="#/world/${s.id}" aria-label="${s.name}, ${wishes(s)}${isSeen(s) ? '' : ', new'}"><rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></a>`;
}

const building = (s: SceneDef, arrived = false) => art(`place-${s.id}`, spotOf(s).x, spotOf(s).y, PLACE, PLACE, `class="building${arrived ? ' arrived' : ''}"`);

/** The event island without an event. */
function quietIsland() {
  const [no, x, y, w] = townMap().eventSpot.cloud;
  return art(`cloud-${no}`, x, y, w, w * CLOUD_RATIO, 'class="drift"');
}

/** Points down to the event island while that is out of view, because the map opens at the newest place. */
const eventSign = (s: SceneDef) => `<button type="button" class="tap event-sign" aria-label="Go to ${s.name}" title="${s.name}"><span><img src="${artUrl(`place-${s.id}`)}" alt="" draggable="false"></span></button>`;

function mapSvg({ goal, cleared, landing, arrived }: { goal?: Spot; cleared?: SceneDef; landing: boolean; arrived?: SceneDef }) {
  const map = townMap(), event = currentEvent(), places = openPlaces();
  const open = [...places].sort((a, b) => spotOf(a).y - spotOf(b).y);
  const empty = Object.values(map.spots).slice(places.length).filter((s) => s !== goal).sort((a, b) => a.y - b.y);
  return `<svg class="town" viewBox="0 0 ${MAP_W} ${map.height}" role="group" aria-label="Map">
    ${landArt(map, event?.event!.theme)}
    ${empty.map(cloud).join('')}${goal ? goalArt(goal) : ''}
    ${open.map((s) => building(s, s === arrived)).join('')}${event ? building(event) : quietIsland()}
    ${goal ? clearing(goal) : ''}${cleared ? clearing(spotOf(cleared)) : ''}
    <g class="signs">${open.map(counter).join('')}${balloon(landing)}${star(newest())}${event ? counter(event) + star(event) : ''}</g>
    ${places.map(target).join('')}${event ? target(event) : ''}${balloonTarget()}</svg>`;
}

/** The player just chose this place. The balloon comes from `from`, which was `top` pixels below the top of the window. */
interface Arrival { place: SceneDef; from: SceneDef; top: number }

/** `landing`: the player comes from the tutorial, in the balloon. */
export function mountMap(root: HTMLElement, signal: AbortSignal, landing = false, arrival?: Arrival) {
  const saved = takeSaved(), cleared = takeUnrevealed(), event = currentEvent();
  const goal = canChoose() ? townMap().spots[emptySpot(openPlaces().length)] : undefined;
  root.innerHTML = `
    <div class="page world${goal ? ' choosing' : ''}">
      <main><h1 class="sr-only">My world</h1>${mapSvg({ goal, cleared, landing, arrived: arrival?.place })}</main>
      ${event && !goal ? eventSign(event) : ''}
      ${shelf('world')}
      <p class="sr-only saved" role="status"></p>
    </div>`;
  const page = root.querySelector<HTMLElement>('.page')!, main = root.querySelector('main')!, town = root.querySelector<SVGSVGElement>('.town')!;
  // screen readers only announce what changes after the page is there
  const news = arrival ? `${arrival.place.name} is open!` : saved && `${saved} is ready!`;
  if (news) setTimeout(() => !signal.aborted && (root.querySelector('.saved')!.textContent = news), 300);

  const scale = () => town.getBoundingClientRect().width / MAP_W;
  /** Where to scroll to, to have this spot in the middle of what is above `bottom`. */
  const scrollFor = (spot: Spot, bottom = main.clientHeight) => (spot.y + PLACE / 2) * scale() - bottom / 2;
  const topOf = (s: SceneDef) => town.getBoundingClientRect().top + spotOf(s).y * scale();

  if (arrival) {
    // the map stays where it was
    main.scrollTop += topOf(arrival.from) - arrival.top;
    const a = balloonAt(spotOf(arrival.from)), b = balloonAt(spotOf(arrival.place));
    flyBalloon(town.querySelector('.flying')!, a.x - b.x, a.y - b.y);
    town.querySelector<SVGAElement>(`a[href="#/world/${arrival.place.id}"]`)!.focus({ preventScroll: true });
  } else main.scrollTop = scrollFor(goal && !landing ? goal : spotOf(cleared ?? newest()));
  if (landing) landBalloon(town.querySelector('.flying')!);
  if (!goal) {
    if (event) watchEvent(root, main, event, signal);
    return;
  }

  const showChoice = () => {
    if (signal.aborted) return;
    const hand = new AbortController(), goalEl = town.querySelector<SVGElement>('.goal')!;
    signal.addEventListener('abort', () => hand.abort());
    const card = mountChoose(page, {
      places: offer(), goal: goalEl, scale,
      showGoal: () => showGoal(true),
      onChoose: (place) => {
        hand.abort();
        endTutorial();
        const from = newest(), top = topOf(from);
        // if another tab chose first, this shows what is there now
        mountMap(root, signal, false, choosePlace(place) ? { place, from, top } : undefined);
      },
    }, signal);
    /** The card covers the lower part of the map, or is next to it. */
    const showGoal = (smooth: boolean) => {
      const bottom = Math.min(card.offsetLeft > town.getBoundingClientRect().right - 1 ? Infinity : card.offsetTop, page.querySelector<HTMLElement>('.plank')!.getBoundingClientRect().top);
      main.scrollTo({ top: scrollFor(goal, bottom), behavior: smooth && !isStill() ? 'smooth' : 'auto' });
    };
    showGoal(landing);
    if (isFirstChoice()) guideChoice(card, goalEl.querySelector('.hit')!, () => PLACE * scale(), hand.signal);
  };
  if (landing && !isStill()) setTimeout(showChoice, LAND);
  else showChoice();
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
