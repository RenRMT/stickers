// The map of "My world": a painted island with one place per scene. The art lives in src/assets/map/.

/** Asset urls by file name, without the extension. */
const ART = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../assets/map/*.{svg,webp}', { eager: true, query: '?url', import: 'default' }))
    .map(([path, url]) => [path.replace(/^.*\/|\.\w+$/g, ''), url]),
);

/** Size of the island picture. Everything on the map uses these units. */
export const MAP_W = 390, MAP_H = 746;
/** Size of a place sticker (square), and of a cloud relative to its width. */
export const PLACE = 156, CLOUD_RATIO = 0.773;

export interface Spot {
  /** top left corner of the sticker */
  x: number;
  y: number;
  /** touch area: left, top, width, height */
  hit: [number, number, number, number];
  /** the cloud over a closed place: number of the drawing, left, top, width */
  cloud: [number, number, number, number];
}

/** Places by scene id. A new scene needs a spot here, and `place-<id>.svg` in src/assets/map/. */
export const SPOTS: Record<string, Spot> = {
  myroom: { x: 7.7, y: 524.7, hit: [36.9, 555.3, 97.5, 101], cloud: [2, 16.1, 548.9, 139.2] },
  garden: { x: 115.5, y: 541, hit: [144.8, 571.5, 100.8, 101], cloud: [3, 123.9, 565.2, 139.2] },
  bakery: { x: 217.5, y: 505.5, hit: [246.7, 523.4, 97.5, 113.6], cloud: [4, 225.8, 524.4, 139.2] },
  train: { x: 232.2, y: 384.4, hit: [240.4, 410.4, 125.1, 105.5], cloud: [1, 236, 402.7, 148.5] },
  vet: { x: 102.2, y: 425.8, hit: [131.5, 464.1, 97.5, 93.2], cloud: [2, 110.6, 453.2, 139.2] },
  museum: { x: 8.9, y: 377, hit: [30, 388.4, 105.6, 120.1], cloud: [3, 12.6, 389.1, 148.5] },
  camp: { x: -1.2, y: 241.1, hit: [19.9, 255.7, 107.3, 116.9], cloud: [4, -2.7, 250, 159.1] },
  concert: { x: 99.3, y: 267.7, hit: [131.8, 285.6, 91, 113.6], cloud: [1, 105.7, 284.8, 143.2] },
  pirate: { x: 229.3, y: 207.1, hit: [265, 227.3, 91, 111.4], cloud: [2, 233, 222.9, 148.5] },
  underwater: { x: 241.1, y: 81.5, hit: [270.3, 123.8, 110.5, 89.2], cloud: [3, 244.8, 106.7, 148.5] },
  haunted: { x: 91.9, y: 55, hit: [111.4, 58.2, 113.8, 128.3], cloud: [4, 85, 54.5, 169.7] },
};

/**
 * The small island where the event scenes take turns. Between events the cloud lies over it.
 * An event scene doesn't need a spot of its own, only `place-<id>.svg`.
 */
export const EVENT_SPOT: Spot = { x: 242.1, y: -15.6, hit: [262, 14, 118, 98], cloud: [4, 250.1, 5.4, 140] };

export const artUrl = (name: string) => ART[name];

/** Name of the island picture that fits the screen. index.html preloads the same one. */
export const islandArt = () => (matchMedia('(max-width: 600px)').matches ? 'island-phone' : 'island');

/** One of the pictures in src/assets/map/. They are separate files, so nothing inside them mixes with the page. */
export const art = (name: string, x: number, y: number, w: number, h: number, extra = '') =>
  `<image href="${artUrl(name)}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
