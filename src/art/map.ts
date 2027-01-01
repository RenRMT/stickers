// The map of "My world": islands with one place per scene. islands.ts says which, ground.ts draws the land, and the
// stickers and clouds are in src/assets/map/.

import balloon from '../assets/map/balloon.svg?raw';
import { islandSvg, seaSvg } from './ground';
import { BALLOON_SIZE, ISLANDS, MAP_W, layout } from './islands';

/** Asset urls by file name, without the extension. */
const ART = Object.fromEntries(
  Object.entries(import.meta.glob<string>(['../assets/map/*.{svg,webp}', '!../assets/map/{balloon,new-star}.svg'], { eager: true, query: '?url', import: 'default' }))
    .map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
);

export { MAP_W, PLACE, balloonAt } from './islands';
/** Height of a cloud relative to its width. */
export const CLOUD_RATIO = 0.773;

const map = layout(ISLANDS);
export const MAP_H = map.height;
/** Places by scene id. Where they are follows from ISLANDS. */
export const SPOTS = map.spots;
/**
 * The small island at the bottom, where the event scenes take turns. Between events the cloud lies over it.
 * An event scene isn't in ISLANDS, it only needs `place-<id>.svg`.
 */
export const EVENT_SPOT = map.eventSpot;

export const artUrl = (name: string) => ART[name];

/** One of the pictures in src/assets/map/. They are separate files, so nothing inside them mixes with the page. */
export const art = (name: string, x: number, y: number, w: number, h: number, extra = '') =>
  `<image href="${artUrl(name)}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;

/** The balloon. Part of the page, unlike the other pictures, because its parts move: see .balloon in styles.css. `rider` is drawn on top, and moves along. */
export const balloonArt = (x: number, y: number, size = BALLOON_SIZE, rider = '') =>
  balloon.replace('<svg', `<svg class="balloon" x="${x}" y="${y}" width="${size}" height="${size}"`).replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, (end) => rider + end);

/** The sea and the islands, as pictures: the browser doesn't have to keep track of every tree. Drawn once per theme of the event island. */
const land: Record<string, string> = {};
export function landArt(eventTheme = '') {
  const picture = (svg: string, top: number, height: number) => {
    const file = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${MAP_W} ${height}" width="${MAP_W * 3}" height="${height * 3}">${svg}</svg>`;
    return `<image href="data:image/svg+xml,${encodeURIComponent(file)}" x="0" y="${top}" width="${MAP_W}" height="${height}"/>`;
  };
  return (land[eventTheme] ??= picture(seaSvg(map.grounds, MAP_H), 0, MAP_H) +
    map.grounds.map((g, i) => picture(islandSvg(g.event && eventTheme ? { ...g, theme: eventTheme } : g, i), Math.floor(g.top - 60), Math.ceil(g.bottom - g.top + 160))).join(''));
}
