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
  /** short name under the place */
  label: string;
  /** top left corner of the sticker */
  x: number;
  y: number;
  /** touch area: left, top, width, height */
  hit: [number, number, number, number];
  /** the cloud over a closed place: number of the drawing, left, top, width */
  cloud: [number, number, number, number];
  /** top of the friend's speech bubble */
  bubble: number;
  /** top of the friend's picture inside the bubble */
  friend: number;
}

/** Places by scene id. A new scene needs a spot here, and `place-<id>.svg` and `friend-<id>.svg` in src/assets/map/. */
export const SPOTS: Record<string, Spot> = {
  myroom: { label: 'My room', x: 7.7, y: 524.7, hit: [36.9, 555.3, 97.5, 101], cloud: [2, 16.1, 548.9, 139.2], bubble: 512.3, friend: -12.8 },
  garden: { label: 'My garden', x: 115.5, y: 541, hit: [144.8, 571.5, 100.8, 101], cloud: [3, 123.9, 565.2, 139.2], bubble: 528.5, friend: -12.8 },
  bakery: { label: 'My bakery', x: 217.5, y: 505.5, hit: [246.7, 523.4, 97.5, 113.6], cloud: [4, 225.8, 524.4, 139.2], bubble: 480.4, friend: -12.8 },
  train: { label: 'My station', x: 232.2, y: 384.4, hit: [240.4, 410.4, 125.1, 105.5], cloud: [1, 236, 402.7, 148.5], bubble: 367.4, friend: -12.8 },
  vet: { label: 'My vet', x: 102.2, y: 425.8, hit: [131.5, 464.1, 97.5, 93.2], cloud: [2, 110.6, 453.2, 139.2], bubble: 421.1, friend: -2.3 },
  museum: { label: 'My museum', x: 8.9, y: 377, hit: [30, 388.4, 105.6, 120.1], cloud: [3, 12.6, 389.1, 148.5], bubble: 359.4, friend: -12.8 },
  camp: { label: 'My camp', x: -1.2, y: 241.1, hit: [19.9, 255.7, 107.3, 116.9], cloud: [4, -2.7, 250, 159.1], bubble: 222.7, friend: -5.8 },
  concert: { label: 'My concert', x: 99.3, y: 267.7, hit: [131.8, 285.6, 91, 113.6], cloud: [1, 105.7, 284.8, 143.2], bubble: 242.6, friend: -17.4 },
  pirate: { label: 'My pirate ship', x: 229.3, y: 207.1, hit: [265, 227.3, 91, 111.4], cloud: [2, 233, 222.9, 148.5], bubble: 216.3, friend: -10.4 },
  underwater: { label: 'My sea lab', x: 241.1, y: 81.5, hit: [270.3, 123.8, 110.5, 89.2], cloud: [3, 244.8, 106.7, 148.5], bubble: 84.8, friend: -12.8 },
  haunted: { label: 'My haunted house', x: 91.9, y: 55, hit: [111.4, 58.2, 113.8, 128.3], cloud: [4, 85, 54.5, 169.7], bubble: 33.2, friend: -5.8 },
};

/** One of the pictures in src/assets/map/. They are separate files, so nothing inside them mixes with the page. */
export const art = (name: string, x: number, y: number, w: number, h: number, extra = '') =>
  `<image href="${ART[name]}" x="${x}" y="${y}" width="${w}" height="${h}" ${extra}/>`;
