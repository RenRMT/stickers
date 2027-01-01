// The objects of the interface: the shelf that leads to the three features, and the pictures on it.

import camera from './assets/ui/camera.webp';
import easel from './assets/ui/easel.webp';
import gift from './assets/ui/gift.webp';
import map from './assets/ui/map.webp';
import { char } from './art/animals/base';
import { artUrl } from './art/map';
import { loadAvatar, sampleAvatar } from './avatar';
import { isGuided } from './tutorial';
import { AVATAR_ID } from './world';

const PICTURES = { camera, easel, gift, map };
/** One of the objects, `width` pixels wide. */
export const object = (name: keyof typeof PICTURES, width: number) => `<img src="${PICTURES[name]}" alt="" draggable="false" style="width:${width}px">`;

/** The hand mirror on the shelf, with the player's own animal in it. */
export function mirror() {
  const { held: _, pose: __, ...spec } = loadAvatar()?.spec ?? sampleAvatar().spec!;
  const edge = 'stroke="#5e4238" stroke-width="3.6" stroke-linejoin="round"';
  return `<svg viewBox="-1 -3 100 131" aria-hidden="true"><g filter="url(#stk)">
    <path d="M39 90 37.5 107Q27 109 27.5 119H70Q70.5 109 60 107L58.5 90Z" fill="#e3bd90" ${edge}/>
    <ellipse cx="48.8" cy="51" rx="41" ry="44.5" fill="#ffd97a" ${edge}/>
    <ellipse cx="48.8" cy="51" rx="31" ry="35" fill="#dff0f3"/>
    <clipPath id="shelf-glass"><ellipse cx="48.8" cy="51" rx="31" ry="35"/></clipPath>
    <g clip-path="url(#shelf-glass)"><path d="M23 36Q26 23 35 18" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <g transform="translate(18 27) scale(0.52)">${char(AVATAR_ID, '', spec).svg}</g></g>
    <ellipse cx="48.8" cy="51" rx="31" ry="35" fill="none" ${edge}/>
    <path d="M48.8 12C39.5 6.5 41.5 0 45.5 0c2.2 0 3.3 2.4 3.3 2.4S49.9 0 52.1 0c4 0 6 6.5-3.3 12Z" fill="#f08e9b" ${edge}/></g></svg>`;
}

const FEATURES = [
  { id: 'sticker', name: 'My sticker', href: '#/my-sticker', picture: mirror },
  { id: 'world', name: 'My world', href: '#/world', picture: () => `<img src="${map}" alt="" draggable="false">` },
  { id: 'creations', name: 'My creations', href: '#/creative', picture: () => `<img src="${easel}" alt="" draggable="false">` },
];

/** The shelf at the bottom of the three main pages. During the tutorial the other two can't be opened yet. */
export const shelf = (here: 'sticker' | 'world' | 'creations') => `
  <nav class="shelf" aria-label="Go to"><div class="plank"></div><div class="row">${FEATURES.map((f) => (f.id === here
    ? `<span class="thing ${f.id} here" aria-current="page">${f.picture()}<b>${f.name}</b></span>`
    : isGuided() ? `<span class="thing locked" role="link" aria-disabled="true" aria-label="${f.name}">${f.picture()}</span>`
    : `<a class="thing tap ${f.id}" href="${f.href}" aria-label="${f.name}" title="${f.name}" draggable="false">${f.picture()}</a>`)).join('')}</div></nav>`;

/** The sleepy cloud that leads to My world, where more is waiting. */
export const moreCloud = (label: string) =>
  `<a class="more-cloud tap" href="#/world" aria-label="${label}" title="${label}" draggable="false"><img class="cloud" src="${artUrl('cloud-1')}" alt=""><img class="map" src="${map}" alt=""></a>`;
