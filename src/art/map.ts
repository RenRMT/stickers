// The map of "My world": islands with one place per scene. islands.ts says where, ground.ts draws the land, and the
// stickers and clouds are in src/assets/map/.

import balloon from '../assets/map/balloon.svg?raw';
import { islandSvg, seaSvg } from './ground';
import { BALLOON_SIZE, MAP_W, islandsFor, layout, type Ground } from './islands';

/** Asset urls by file name, without the extension. */
const ART = Object.fromEntries(
  Object.entries(import.meta.glob<string>(['../assets/map/*.{svg,webp}', '!../assets/map/{balloon,new-star}.svg'], { eager: true, query: '?url', import: 'default' }))
    .map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
);

export { MAP_W, PLACE, balloonAt, emptySpot } from './islands';
/** Height of a cloud relative to its width. */
export const CLOUD_RATIO = 0.773;

export type TownMap = ReturnType<typeof layout>;
let last: { key: string; map: TownMap } | undefined;
/**
 * The map with these scenes on it, in this order, and room for `total` scenes. `spots` has them by scene id, and the empty ones by emptySpot().
 * `eventSpot` is on the small island at the bottom, where the event scenes take turns. Between events the cloud lies over it.
 */
export function mapFor(route: string[], total: number): TownMap {
  const key = `${total} ${route.join()}`;
  if (last?.key !== key) last = { key, map: layout(islandsFor(route, total)) };
  return last.map;
}

export const artUrl = (name: string) => ART[name];

/** One of the pictures in src/assets/map/. They are separate files, so nothing inside them mixes with the page. */
export const art = (name: string, x: number, y: number, w: number, h: number, extra = '') =>
  `<image href="${artUrl(name)}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;

/** The balloon. Part of the page, unlike the other pictures, because its parts move: see .balloon in styles.css. `rider` is drawn on top, and moves along. */
export const balloonArt = (x: number, y: number, size = BALLOON_SIZE, rider = '') =>
  balloon.replace('<svg', `<svg class="balloon" x="${x}" y="${y}" width="${size}" height="${size}"`).replace(/<\/g>\s*<\/g>\s*<\/svg>\s*$/, (end) => rider + end);

const picture = (svg: string, top: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${MAP_W} ${height}" width="${MAP_W * 3}" height="${height * 3}">${svg}</svg>`)}`;

/** Islands that were drawn before. Drawing one takes a while, and a new place on the map changes only its own island. */
const drawn = new Map<string, string>();
/** Room around the grass: above it for the trees, and below it for the beach and the sea route. */
const OVER = 60, UNDER = 100;
function island(g: Ground, no: number) {
  // as if its grass starts at 0, because an island may move a little when one above it changes
  const up = <T extends { y: number }>(at: T): T => ({ ...at, y: at.y - g.top });
  const own: Ground = { ...g, top: 0, bottom: g.bottom - g.top, pads: g.pads.map(up), rows: g.rows.map(up) };
  const key = `${no} ${JSON.stringify(own, (_, v) => (typeof v === 'number' ? +v.toFixed(3) : v))}`, height = Math.ceil(own.bottom) + OVER + UNDER;
  if (!drawn.has(key)) drawn.set(key, picture(islandSvg(own, no), -OVER, height));
  return `<image href="${drawn.get(key)}" x="0" y="${g.top - OVER}" width="${MAP_W}" height="${height}"/>`;
}

/** The sea and the islands, as pictures: the browser doesn't have to keep track of every tree. */
export const landArt = ({ grounds, height }: TownMap, eventTheme = '') =>
  `<image href="${picture(seaSvg(grounds, height), 0, height)}" x="0" y="0" width="${MAP_W}" height="${height}"/>` +
  grounds.map((g, i) => island(g.event && eventTheme ? { ...g, theme: eventTheme } : g, i)).join('');
