// The map of "My world". Open places show a card with a way in; closed ones hide under a cloud and tell how to open them.

import { CLOUD_RATIO, MAP_H, MAP_W, PLACE, SPOTS, art } from '../art/map';
import { viewBox, viewOf } from '../art/iso';
import { SCENES } from '../art/scenes';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { WISHES_NEEDED, foundEggs, isOpen, isSeen, lookOf, openScenes, takeUnrevealed } from '../progress';
import { takeSaved } from '../studio';
import { esc, icon } from '../ui';

/** Part of its height that the cloud over the next place is lowered, so the building peeks out. */
const PEEK = 0.3;
/** Speech bubble: size, border, and the size of the friend's picture inside it. */
const BUBBLE = 58, BORDER = 2.2, FRIEND_W = 81.2, FRIEND_H = 94.1;
/** The home page shows this much of the map. */
const CROP_W = MAP_W, CROP_H = 442;

/** Width of a label in map units; fonts differ per device. Matches `.town text` in styles.css. */
const pen = document.createElement('canvas').getContext('2d')!;
function textWidth(text: string) {
  pen.font = `800 11.5px ${getComputedStyle(document.documentElement).fontFamily}`;
  return pen.measureText(text).width;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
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

function label(s: SceneDef) {
  const spot = SPOTS[s.id], cx = spot.x + PLACE / 2, top = spot.y + 126.5, w = textWidth(spot.label) + 19;
  return `<g class="label" data-place="${s.id}"><rect x="${cx - w / 2 + 0.75}" y="${top + 0.75}" width="${w - 1.5}" height="19.5" rx="9.75"/>
    <text x="${cx}" y="${top + 14}" text-anchor="middle">${spot.label}</text></g>`;
}

function bubble(s: SceneDef) {
  const spot = SPOTS[s.id], edge = BORDER / 2;
  const box = `x="${edge}" y="${edge}" width="${BUBBLE - BORDER}" height="${BUBBLE - BORDER}" rx="${24 - edge}"`;
  return `<g class="bubble" transform="translate(${spot.x + 49} ${spot.bubble})"><g class="hop">
    <clipPath id="bubble-clip"><rect ${box}/></clipPath>
    <rect ${box} fill="#fff8ec"/>
    <g clip-path="url(#bubble-clip)">${art(`friend-${s.id}`, BORDER - 13.6, BORDER + spot.friend, FRIEND_W, FRIEND_H)}</g>
    <rect ${box} class="edge"/>
    <path d="M1.6 0Q5 4 8 10.4Q11 4 14.4 0" transform="translate(21 55.6)" fill="#fff8ec" stroke="#8a6555" stroke-width="${BORDER}"/></g></g>`;
}

/** On screens wider than the map, the sides of the painting fade into the sea around it. */
const shores = `<linearGradient id="shore"><stop stop-color="#8fc9dc"/><stop offset="1" stop-color="#8fc9dc" stop-opacity="0"/></linearGradient>
    <g class="shores"><rect width="16" height="${MAP_H}" fill="url(#shore)"/><rect width="16" height="${MAP_H}" fill="url(#shore)" transform="matrix(-1 0 0 1 ${MAP_W} 0)"/></g>`;

/** Touch area of a place. These lie on top of all the art, in the order in which the places open. */
function target(s: SceneDef) {
  const [x, y, w, h] = SPOTS[s.id].hit, open = isOpen(s);
  return `<rect class="place" x="${x}" y="${y}" width="${w}" height="${h}" rx="24" role="button" tabindex="0" ${open
    ? `data-place="${s.id}" aria-expanded="false" aria-label="${s.name}, ${wishes(s)}${isSeen(s) ? '' : ', new'}"`
    : `data-locked="${s.id}" aria-label="${s.name}, locked"`}/>`;
}

/** The map, with a friend and the player's sticker at the newest open place. The still one is a cut-out around that place. */
export function mapSvg(interactive = false, cleared: SceneDef[] = []) {
  const places = [...SCENES].sort((a, b) => SPOTS[a.id].y - SPOTS[b.id].y);
  const open = places.filter(isOpen), newest = openScenes().at(-1)!, next = SCENES.find((s) => !isOpen(s));
  const spot = SPOTS[newest.id];
  const me = avatarSticker() ?? sampleAvatar();
  measureStickers([me]);
  const top = clamp(spot.y + PLACE / 2 - CROP_H / 2, 0, MAP_H - CROP_H);
  return `<svg class="town" ${interactive
    ? `viewBox="0 0 ${MAP_W} ${MAP_H}" role="group" aria-label="Map"`
    : `viewBox="0 ${top} ${CROP_W} ${CROP_H}" aria-hidden="true"`}>
    ${art('island', 0, 0, MAP_W, MAP_H)}
    ${interactive ? shores : ''}
    ${places.map((s, i) => (isOpen(s) ? '' : cloud(s, i, next))).join('')}
    ${open.map((s) => art(`place-${s.id}`, SPOTS[s.id].x, SPOTS[s.id].y, PLACE, PLACE, 'class="building"')).join('')}
    ${cleared.map(clearing).join('')}
    ${open.map(label).join('')}
    <g class="player" transform="translate(${Math.max(20, spot.x + 20)} ${spot.y + 98}) scale(0.3)">${stickerInner(me)}</g>
    ${bubble(newest)}
    ${interactive ? SCENES.map(target).join('') : ''}</svg>`;
}

/** What the card of an open place shows. */
function cardInner(s: SceneDef) {
  const look = lookOf(s), found = foundEggs(s).size;
  return `<svg class="gingham" style="--mat:${s.mat}" viewBox="${viewBox(viewOf(look.picture))}" aria-hidden="true">${look.background}</svg>
    <div class="about"><h2>${s.name}</h2>
      <p class="dots" role="img" aria-label="${wishes(s)}">${(s.eggs ?? []).map((_, i) => `<i${i < found ? ' class="on"' : ''}></i>`).join('')}</p></div>
    <a class="go" href="#/world/${s.id}" aria-label="Go to ${s.name}">Go</a>
    <button class="close" type="button" aria-label="Close"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>`;
}

export function mountMap(root: HTMLElement, signal: AbortSignal) {
  const saved = takeSaved();
  const tip = SCENES.every(isOpen) ? 'The whole town is open!' : `Make ${WISHES_NEEDED} wishes come true in a place to open the next one.`;
  root.innerHTML = `
    <div class="world">
      <header class="bar">
        <a class="btn ghost" href="#/" aria-label="Home">${icon('back')}<span>Home</span></a>
        <h1>My world</h1>
        <a class="btn" href="#/my-sticker/world" aria-label="Change my sticker">${icon('shirt')}<span>My sticker</span></a>
      </header>
      <main>${mapSvg(true, takeUnrevealed())}</main>
      <section class="place-card" hidden></section>
      <p class="map-note" role="status">${saved ? `<b>${esc(saved)}</b> is ready to explore!` : tip}</p>
    </div>`;
  const world = root.querySelector<HTMLElement>('.world')!, main = root.querySelector('main')!;
  const town = root.querySelector<SVGSVGElement>('.town')!;
  const card = root.querySelector<HTMLElement>('.place-card')!, note = root.querySelector<HTMLElement>('.map-note')!;
  const targetOf = (id: string) => town.querySelector<SVGRectElement>(`.place[data-place="${id}"]`)!;
  let shown: string | null = null;

  /** Scroll the map just far enough to see a place and its label above the card. */
  const uncover = (id: string) => {
    const px = town.getBoundingClientRect().width / MAP_W, spot = SPOTS[id];
    const view = main.getBoundingClientRect(), y0 = town.getBoundingClientRect().top;
    const top = y0 + spot.y * px, bottom = y0 + (spot.y + PLACE) * px;
    const low = bottom - (card.getBoundingClientRect().top - 8), high = top - view.top;
    const by = low > 0 ? Math.min(low, Math.max(0, high)) : Math.min(0, high);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (by) main.scrollBy({ top: by, behavior: still ? 'auto' : 'smooth' });
  };

  /** The card and the note share the bottom of the screen. The empty note stays in the page, so that its next text is announced. */
  const closeCard = (text = tip) => {
    if (shown) targetOf(shown).setAttribute('aria-expanded', 'false');
    shown = null;
    card.hidden = true;
    world.classList.remove('has-card');
    note.innerHTML = text;
  };
  const dismiss = () => {
    const from = shown;
    closeCard();
    if (from) targetOf(from).focus({ preventScroll: true });
  };
  const openCard = (scene: SceneDef) => {
    closeCard('');
    shown = scene.id;
    targetOf(shown).setAttribute('aria-expanded', 'true');
    card.setAttribute('aria-label', scene.name);
    card.innerHTML = cardInner(scene);
    card.hidden = false;
    world.classList.add('has-card');
    card.querySelector<HTMLElement>('.go')!.focus({ preventScroll: true });
    uncover(shown);
  };

  const explain = (id: string) => {
    const i = SCENES.findIndex((s) => s.id === id);
    const current = openScenes().at(-1)!, left = WISHES_NEEDED - foundEggs(current).size;
    closeCard(SCENES[i - 1] === current
      ? `${left} more ${left === 1 ? 'wish' : 'wishes'} in <b>${current.name}</b> will open <b>${SCENES[i].name}</b>.`
      : `<b>${SCENES[i].name}</b> opens after <b>${SCENES[i - 1].name}</b>. Go to <b>${current.name}</b> first!`);
    const el = town.querySelector<SVGGElement>(`.cloud[data-locked="${id}"]`)!;
    el.classList.remove('shake');
    void el.getBoundingClientRect(); // restart the animation
    el.classList.add('shake');
  };

  const activate = (e: Event) => {
    const { place, locked } = (e.target as Element).closest<SVGElement>('[data-place], [data-locked]')?.dataset ?? {};
    if (locked) explain(locked);
    else if (place && place === shown) dismiss();
    else if (place) openCard(SCENES.find((s) => s.id === place)!);
    return !!(place || locked);
  };
  town.addEventListener('click', activate, { signal });
  town.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && activate(e)) e.preventDefault();
  }, { signal });
  card.addEventListener('click', (e) => {
    if ((e.target as Element).closest('.close')) dismiss();
  }, { signal });
  world.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && shown) dismiss();
  }, { signal });

  const spot = SPOTS[openScenes().at(-1)!.id];
  main.scrollTop = (spot.y + PLACE / 2) * (town.getBoundingClientRect().width / MAP_W) - main.clientHeight / 2;
}
