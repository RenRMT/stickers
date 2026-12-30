// The map of "My world", where the game opens. Tap an open place to go in; closed ones hide under a cloud, and
// show in pictures how to open the next one.

import { CLOUD_RATIO, MAP_H, MAP_W, PLACE, SPOTS, art, artUrl } from '../art/map';
import { SCENES as ALL } from '../art/scenes';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { WISHES_NEEDED, foundEggs, isOpen, isSeen, openScenes, takeUnrevealed } from '../progress';
import { shelf } from '../shelf';
import { takeSaved } from '../studio';
import { icon, sewn } from '../ui';

/** The places that are on the map already. */
const SCENES = ALL.filter((s) => SPOTS[s.id]);
const newest = () => openScenes().filter((s) => SPOTS[s.id]).at(-1)!;

/** Part of its height that the cloud over the next place is lowered, so the building peeks out. */
const PEEK = 0.3;
/** Height of the player's sticker on the map. */
const PLAYER = 57;

const wishes = (s: SceneDef) => `${foundEggs(s).size} of ${s.eggs?.length ?? 0} wishes`;

function cloud(s: SceneDef, i: number, next: SceneDef | undefined) {
  const [no, x, y, w] = SPOTS[s.id].cloud, h = w * CLOUD_RATIO, peek = s === next;
  return `<g class="cloud" data-locked="${s.id}">${art(`cloud-${no}`, x, peek ? y + h * PEEK : y, w, h,
    peek ? 'opacity="0.96"' : `class="drift" style="animation-duration: ${5 + (i % 3)}s"`)}</g>`;
}

/** The cloud of a place that just opened: two copies that move apart and fade. It starts where it was as the next place. */
function clearing(s: SceneDef) {
  const [no, x, y, w] = SPOTS[s.id].cloud, h = w * CLOUD_RATIO;
  return ['left', 'right'].map((side) => art(`cloud-${no}`, x, y + h * PEEK, w, h, `class="clearing ${side}"`)).join('');
}

/** The buttons under a place count its wishes. */
function counter(s: SceneDef) {
  const spot = SPOTS[s.id], n = s.eggs?.length ?? 0, found = foundEggs(s).size, w = 9.5 + n * 12.7;
  return `<g class="counter" transform="translate(${spot.x + (PLACE - w) / 2} ${spot.y + 120.5})">
    <rect x="1" y="1" width="${w - 2}" height="14" rx="7" fill="#fff8ec" stroke="#8a6555" stroke-width="2"/>
    ${Array.from({ length: n }, (_, i) => `<circle cx="${11 + i * 12.7}" cy="8" r="3.9" stroke-width="1.6" ${i < found ? 'fill="#f08e9b" stroke="#5e4238"' : 'fill="#fffaf0" stroke="#b99c86"'}/>`).join('')}</g>`;
}

/** The player's sticker stands by the newest place, with a star while that place is new. */
function player(s: SceneDef) {
  const me = avatarSticker() ?? sampleAvatar(), spot = SPOTS[s.id];
  measureStickers([me]);
  const k = PLAYER / me.box[3], x = Math.max((me.box[2] * k) / 2 + 4, spot.x + 32);
  return `<g transform="translate(${x} ${spot.y + 98})"><g class="bob"><g transform="scale(${k})">${stickerInner(me)}</g></g></g>
    ${isSeen(s) ? '' : `<g class="new" transform="translate(${spot.x + 108} ${spot.y + 49}) scale(0.79)"><g filter="url(#stk)">${icon('star').replace('<svg', '<svg width="48" height="48"')}</g></g>`}`;
}

/** On screens wider than the map, the sides of the painting fade into the sea around it. */
const shores = `<linearGradient id="shore"><stop stop-color="#8fc9dc"/><stop offset="1" stop-color="#8fc9dc" stop-opacity="0"/></linearGradient>
    <g class="shores"><rect width="16" height="${MAP_H}" fill="url(#shore)"/><rect width="16" height="${MAP_H}" fill="url(#shore)" transform="matrix(-1 0 0 1 ${MAP_W} 0)"/></g>`;

/** Touch area of a place. These lie on top of all the art, in the order in which the places open. */
function target(s: SceneDef) {
  const [x, y, w, h] = SPOTS[s.id].hit, area = `<rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="20"`;
  return isOpen(s)
    ? `<a href="#/world/${s.id}" aria-label="${s.name}, ${wishes(s)}${isSeen(s) ? '' : ', new'}">${area}/></a>`
    : `${area} role="button" tabindex="0" data-locked="${s.id}" aria-label="${s.name}, not open yet"/>`;
}

function mapSvg(cleared: SceneDef[]) {
  const places = [...SCENES].sort((a, b) => SPOTS[a.id].y - SPOTS[b.id].y);
  const open = places.filter(isOpen), next = SCENES.find((s) => !isOpen(s));
  return `<svg class="town" viewBox="0 0 ${MAP_W} ${MAP_H}" role="group" aria-label="Map">
    ${art('island', 0, 0, MAP_W, MAP_H)}${shores}
    ${places.map((s, i) => (isOpen(s) ? '' : cloud(s, i, next))).join('')}
    ${open.map((s) => art(`place-${s.id}`, SPOTS[s.id].x, SPOTS[s.id].y, PLACE, PLACE, 'class="building"')).join('')}
    ${cleared.map(clearing).join('')}
    <g class="signs">${open.map(counter).join('')}${player(newest())}</g>
    ${SCENES.map(target).join('')}</svg>`;
}

/** Three wishes in the newest open place open the next one, told in pictures. */
function hint() {
  const here = newest(), found = foundEggs(here).size;
  return `<img class="from" src="${artUrl(`place-${here.id}`)}" alt="">
    <svg class="how" viewBox="0 0 96 64" aria-hidden="true">${Array.from({ length: WISHES_NEEDED }, (_, i) => sewn(i < found, 16 + i * 31, 16, 11.5)).join('')}
      <path d="M12 52H76M66 44l11 8-11 8" fill="none" stroke="#5e4238" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <img class="to" src="${artUrl('cloud-1')}" alt="">
    <span class="sr-only">${WISHES_NEEDED} wishes in ${here.name} open ${SCENES[SCENES.indexOf(here) + 1].name}. ${found} came true.</span>`;
}

export function mountMap(root: HTMLElement, signal: AbortSignal) {
  const saved = takeSaved();
  root.innerHTML = `
    <div class="page world">
      <main><h1 class="sr-only">My world</h1>${mapSvg(takeUnrevealed())}</main>
      ${shelf('world')}
      <button class="veil" type="button" aria-label="Close" hidden></button>
      <div class="hint-card patch" role="status"></div>
      <p class="sr-only saved" role="status"></p>
    </div>`;
  const main = root.querySelector('main')!, town = root.querySelector<SVGSVGElement>('.town')!;
  const card = root.querySelector<HTMLElement>('.hint-card')!, veil = root.querySelector<HTMLElement>('.veil')!;
  let asked: SVGElement | null = null;
  // screen readers only announce what changes after the page is there
  if (saved) setTimeout(() => !signal.aborted && (root.querySelector('.saved')!.textContent = `${saved} is ready!`), 300);

  const close = () => {
    if (!asked) return;
    card.classList.remove('open');
    card.innerHTML = '';
    veil.hidden = true;
    asked.focus({ preventScroll: true });
    asked = null;
  };
  const ask = (place: SVGElement) => {
    asked = place;
    card.innerHTML = hint();
    card.classList.add('open');
    veil.hidden = false;
    const el = town.querySelector<SVGGElement>(`.cloud[data-locked="${place.dataset.locked}"]`)!;
    el.classList.remove('shake');
    void el.getBoundingClientRect(); // restart the animation
    el.classList.add('shake');
  };

  const activate = (e: Event) => {
    const place = (e.target as Element).closest<SVGElement>('.place[data-locked]');
    if (place) ask(place);
    return !!place;
  };
  town.addEventListener('click', activate, { signal });
  town.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && activate(e)) e.preventDefault();
  }, { signal });
  veil.addEventListener('click', close, { signal });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  }, { signal });

  const spot = SPOTS[newest().id];
  main.scrollTop = (spot.y + PLACE / 2) * (town.getBoundingClientRect().width / MAP_W) - main.clientHeight / 2;
}
