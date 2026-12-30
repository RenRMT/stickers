// The town map of "My world". Open places are links; locked ones tell how to open them.

import { MAP_H, MAP_W, SPOTS, mapBackground } from '../art/map';
import { SCENES } from '../art/scenes';
import type { SceneDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { WISHES_NEEDED, foundEggs, isOpen, isSeen, openScenes } from '../progress';
import { takeSaved } from '../studio';
import { esc, icon } from '../ui';

/** Touch area around a landmark, relative to its base. At least 44 pixels on a small phone. */
const HIT = { x: -88, y: -122, w: 176, h: 214 };

/** Width of a label in map units; fonts differ per device. Matches `.town text` in styles.css. */
const pen = document.createElement('canvas').getContext('2d')!;
function textWidth(text: string) {
  pen.font = `800 32px ${getComputedStyle(document.documentElement).fontFamily}`;
  return pen.measureText(text).width;
}

const padlock = '<g transform="translate(0 -34)"><path d="M-13 -6 V-16 A13 13 0 0 1 13 -16 V-6" fill="none" stroke="#3b2f2f" stroke-width="7"/>' +
  '<rect x="-21" y="-8" width="42" height="33" rx="8" fill="#fbd677" stroke="#3b2f2f" stroke-width="3.5"/><circle cy="7" r="5" fill="#3b2f2f"/></g>';

function place(s: SceneDef) {
  const spot = SPOTS[s.id], open = isOpen(s), total = s.eggs?.length ?? 0, found = foundEggs(s).size;
  const fresh = open && !isSeen(s);
  const w = textWidth(spot.label) + 32;
  const pips = Array.from({ length: total }, (_, i) =>
    `<circle cx="${(i - (total - 1) / 2) * 20}" cy="82" r="7" fill="${i < found ? '#ffd23f' : '#fffdf8'}" stroke="#3b2f2f" stroke-width="2.5"/>`).join('');
  const inner = `<rect class="hit" x="${HIT.x}" y="${HIT.y}" width="${HIT.w}" height="${HIT.h}" rx="24"/>
    <g class="landmark"><g transform="scale(0.94)">${spot.art()}</g></g>
    ${open ? '' : padlock}
    <rect x="${-w / 2}" y="34" width="${w}" height="38" rx="19" class="plate"/>
    <text y="62" text-anchor="middle">${spot.label}</text>
    ${open ? pips : ''}
    ${fresh ? '<g class="new" transform="translate(56 -104)"><rect x="-40" y="-20" width="80" height="38" rx="19"/><text y="8" text-anchor="middle">New!</text></g>' : ''}`;
  const at = `transform="translate(${spot.x} ${spot.y})"`;
  return open
    ? `<a class="place" href="#/world/${s.id}" ${at} aria-label="${s.name}, ${found} of ${total} wishes${fresh ? ', new' : ''}">${inner}</a>`
    : `<g class="place locked" ${at} role="button" tabindex="0" data-locked="${s.id}" aria-label="${s.name}, locked">${inner}</g>`;
}

/** The whole map, with the player's sticker next to the newest open place. */
export function mapSvg(interactive = false) {
  const spot = SPOTS[openScenes().at(-1)!.id];
  const me = avatarSticker() ?? sampleAvatar();
  measureStickers([me]);
  const player = `<g class="player" transform="translate(${spot.x - 78} ${spot.y - 34}) scale(0.78)">${stickerInner(me)}</g>`;
  const places = [...SCENES].sort((a, b) => SPOTS[a.id].y - SPOTS[b.id].y);
  return `<svg class="town" viewBox="0 0 ${MAP_W} ${MAP_H}" ${interactive ? 'role="group" aria-label="Town map"' : 'aria-hidden="true"'}>
    ${mapBackground()}${places.map((s) => (interactive ? place(s) : place(s).replace(/^<a /, '<g ').replace(/<\/a>$/, '</g>').replace(' tabindex="0"', ''))).join('')}${player}</svg>`;
}

export function mountMap(root: HTMLElement, signal: AbortSignal) {
  const saved = takeSaved();
  const all = SCENES.every(isOpen);
  root.innerHTML = `
    <div class="world">
      <header class="bar">
        <a class="btn ghost" href="#/" aria-label="Home">${icon('back')}<span>Home</span></a>
        <h1>My world</h1>
        <a class="btn" href="#/my-sticker/world" aria-label="Change my sticker">${icon('shirt')}<span>My sticker</span></a>
      </header>
      <main>${mapSvg(true)}</main>
      <p class="map-note" role="status">${saved ? `<b>${esc(saved)}</b> is ready to explore!`
        : all ? 'The whole town is open!' : `Make ${WISHES_NEEDED} wishes come true in a place to open the next one.`}</p>
    </div>`;
  const note = root.querySelector<HTMLElement>('.map-note')!;

  const explain = (target: EventTarget | null) => {
    const el = (target as Element).closest<SVGGElement>('[data-locked]');
    if (!el) return false;
    const i = SCENES.findIndex((s) => s.id === el.dataset.locked);
    const current = openScenes().at(-1)!, left = WISHES_NEEDED - foundEggs(current).size;
    note.innerHTML = SCENES[i - 1] === current
      ? `${left} more ${left === 1 ? 'wish' : 'wishes'} in <b>${current.name}</b> will open <b>${SCENES[i].name}</b>.`
      : `<b>${SCENES[i].name}</b> opens after <b>${SCENES[i - 1].name}</b>. Go to <b>${current.name}</b> first!`;
    el.classList.remove('shake');
    void el.getBoundingClientRect(); // restart the animation
    el.classList.add('shake');
    return true;
  };
  root.querySelector('.town')!.addEventListener('click', (e) => explain(e.target), { signal });
  root.querySelector<SVGSVGElement>('.town')!.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && explain(e.target)) e.preventDefault();
  }, { signal });
}
