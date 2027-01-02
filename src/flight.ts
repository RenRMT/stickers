// The end of the tutorial: the balloon appears behind the glass roof of My room, and takes the player to the map, where it lands.

import { BIG_UP } from './art/iso';
import { balloonArt } from './art/map';
import type { StickerDef } from './art/types';
import { SVGNS, measureStickers, stickerInner, type Stage } from './editor/stage';
import { AVATAR_ID } from './world';

/** Until the balloon comes, how long it takes to get here, and to leave with the player (milliseconds). */
const WAIT = 900, COME = 3200, LEAVE = 1900;
/** Landing on the map (milliseconds). */
export const LAND = 2200;
/** From one place on the map to the next (milliseconds). */
const HOP = 1800;

/** The panes of the roof, in pixels of myroom-big.avif: the balloon is behind the beams. */
const PANES = ['72,448 232,356 72,720', '253,342 535,179 348,605 78,750', '555,167 651,112 651,432 368,594',
  '669,112 765,167 953,595 669,432', '786,178 1068,342 1247,756 973,605', '1088,352 1248,442 1248,720'];
/** From those pixels to the scene: see backdrop.ts. */
const TOP = BIG_UP.top - 95;
/** Size of the balloon drawing, and where its middle floats. */
const SIZE = 310, X = 566, Y = 352;

/** The player asked for less motion. */
export const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The player's sticker in the basket, cut off at the front rim. In units of the balloon drawing. */
export function rider(me: StickerDef) {
  measureStickers([me]);
  const k = 96 / me.box[3];
  return `<g class="rider"><clipPath id="basket-rim"><path d="M140 200H340V340H299L240 373 182 340H140Z"/></clipPath>
    <g clip-path="url(#basket-rim)"><g transform="translate(240 338) scale(${k})">${stickerInner(me)}</g></g></g>`;
}

export interface Flight {
  /** it is on its way */
  readonly busy: boolean;
  /** where to tap it, in client pixels; null if something is in front of it */
  at(): { x: number; y: number } | null;
}

/** The balloon floats in. Tap it to fly to the map. */
export function callBalloon(stage: Stage, me: StickerDef, signal: AbortSignal): Flight {
  const sky = document.createElementNS(SVGNS, 'g');
  sky.setAttribute('class', 'sky');
  sky.setAttribute('transform', `translate(0 ${TOP})`);
  sky.innerHTML = `<clipPath id="roof-glass">${PANES.map((p) => `<polygon points="${p}"/>`).join('')}</clipPath>
    <g clip-path="url(#roof-glass)"><a href="#/world" aria-label="Fly to my world">
      ${balloonArt(X - SIZE / 2, Y - SIZE / 2, SIZE, rider(me))}<rect x="${X - 85}" y="${Y - 130}" width="170" height="260" fill="transparent"/></a></g>`;
  // behind the stickers
  stage.svg.querySelector('#bg')!.after(sky);
  const link = sky.querySelector('a')!, hit = sky.querySelector('rect')!, passenger = sky.querySelector<SVGGElement>('.rider')!;
  passenger.style.display = 'none';

  let here = isStill(), leaving = false;
  if (!here) {
    link.animate([{ transform: 'translate(800px, 40px)' }, { transform: 'translate(0, 0)' }], { delay: WAIT, duration: COME, easing: 'cubic-bezier(0.3, 0, 0.4, 1)', fill: 'backwards' })
      .onfinish = () => { here = true; };
  }

  // a press on the balloon is not a press on the scene
  link.addEventListener('pointerdown', (e) => e.stopPropagation(), { signal });
  link.addEventListener('click', (e) => {
    if (isStill()) return; // just follow the link
    e.preventDefault();
    if (leaving || !here) return;
    leaving = true;
    stage.store.select(null);
    // the sticker goes from the room into the basket
    const inRoom = stage.store.byStickerId(AVATAR_ID);
    for (const el of stage.svg.querySelectorAll(`.placed[data-id="${inRoom?.id}"], #fx`)) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
    passenger.style.display = '';
    link.animate([{ transform: 'translate(0, 0)' }, { transform: 'translate(0, 14px)', offset: 0.25, easing: 'ease-in' }, { transform: 'translate(40px, -420px)' }], { duration: LEAVE, easing: 'ease-out', fill: 'forwards' })
      .onfinish = () => { if (!signal.aborted) location.hash = '#/world'; };
  }, { signal });

  return {
    get busy() {
      return !here || leaving;
    },
    at() {
      const r = hit.getBoundingClientRect(), p = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      // a sticker may hang in front of it, or it is out of view
      return document.elementFromPoint(p.x, p.y)?.closest('.sky') ? p : null;
    },
  };
}

/** The balloon comes down on the map. */
export function landBalloon(balloon: Element) {
  if (isStill()) return;
  balloon.animate([{ transform: 'translate(-30px, -330px)' }, { transform: 'translate(0, 0)' }], { duration: LAND, easing: 'cubic-bezier(0.2, 0.6, 0.3, 1)' });
}

/** The balloon flies to the place where it is drawn. It comes from (x, y), in units of the map, seen from there. */
export function flyBalloon(balloon: Element, x: number, y: number) {
  if (isStill()) return;
  balloon.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: `translate(${x / 2}px, ${y / 2 - 40}px)` }, { transform: 'translate(0, 0)' }], { delay: 250, duration: HOP, easing: 'ease-in-out', fill: 'backwards' });
}
