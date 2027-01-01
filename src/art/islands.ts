// Which places are on which island of the map, and where that puts them. Only numbers here: ground.ts draws the
// islands, map.ts has the pictures.

/** Width of the map. Its height follows from the islands. Everything on the map uses these units. */
export const MAP_W = 390;
/** Size of a place sticker (square). */
export const PLACE = 156;

export interface Island {
  /** Scene ids, in the order in which they open. Any number. */
  places: string[];
  /** Which of them lie in the water, just off the coast. */
  water?: string[];
  /** Key of THEMES in ground.ts. */
  theme?: string;
}

/**
 * From the bottom of the map up. The first place of the first island is always My room, and the event island
 * always lies below it; that one isn't in this list. The order is that of `scenes` in scenes/index.ts.
 */
export const ISLANDS: Island[] = [
  { places: ['myroom', 'garden', 'bakery'] },
  { places: ['train', 'vet', 'museum', 'camp', 'concert', 'pirate'], water: ['pirate'] },
  { places: ['underwater', 'haunted'], water: ['underwater'] },
  { places: ['library', 'park', 'theater', 'beach', 'grocery', 'school'], water: ['beach'] },
];

/** Always at the bottom. Its one place is for the event that is on, see events.ts. Snowy, for My New Year. */
const EVENT_ISLAND: Island = { places: ['event'], theme: 'snow' };

export interface Spot {
  /** top left corner of the sticker */
  x: number;
  y: number;
  /** touch area: left, top, width, height */
  hit: [number, number, number, number];
  /** the cloud over a closed place: number of the drawing, left, top, width */
  cloud: [number, number, number, number];
}

/** The middle of the floor of a place. */
export interface Pad { x: number; y: number; water: boolean }

/** How far the land reaches at the height of a row of places. */
export interface Reach { y: number; left: number; right: number }

export interface Ground {
  /** in the order in which they open */
  pads: Pad[];
  /** from the bottom up */
  rows: Reach[];
  /** upper and lower edge of the grass */
  top: number;
  bottom: number;
  theme?: string;
  /** the event island has a square to build on */
  event: boolean;
}

/** Where a pad is in its sticker. */
const FLOOR = { x: PLACE / 2, y: 104 };
const LEFT = 105, RIGHT = MAP_W - LEFT, MIDDLE = MAP_W / 2;
/** Between two rows. */
const ROW = 132;
/** The second place in a row is a bit higher, so the places don't look like a grid. */
const STEP = 14;
/** Grass behind and in front of the outer pads. */
const BEHIND = 64, BEFORE = 54;
/** Between the grass of two islands: beach, shallow water and sea. */
export const SEA_GAP = 92;
/** Above the last island, for its roofs, and below the event island. */
const ABOVE = 64, BELOW = 58;

/** Lays out one island with its lower edge at `bottom`. */
function ground({ places, water = [], theme }: Island, bottom: number, event = false): Ground {
  const pads: Pad[] = [], rows: Reach[] = [];
  for (let i = 0; i < places.length; i += 2) {
    const row = places.slice(i, i + 2), y = bottom - BEFORE - rows.length * ROW, wet = row.map((id) => water.includes(id));
    // the way winds up the island: to the right, then back to the left
    const back = rows.length % 2 === 1, xs = back ? [RIGHT, LEFT] : [LEFT, RIGHT];
    if (row.length === 1 && !wet[0]) {
      pads.push({ x: MIDDLE, y: y - (i ? STEP / 2 : 0), water: false });
      rows.push({ y, left: event ? 84 : 54, right: MAP_W - (event ? 84 : 54) });
      continue;
    }
    row.forEach((_, k) => pads.push({ x: xs[k], y: y - k * STEP, water: wet[k] }));
    const inWater = (x: number) => wet.some((w, k) => w && xs[k] === x);
    rows.push({ y: y - STEP / 2, left: inWater(LEFT) ? 184 : 28, right: MAP_W - (inWater(RIGHT) ? 184 : 28) });
  }
  return { pads, rows, top: Math.min(...pads.map((p) => p.y)) - BEHIND, bottom, theme, event };
}

const spot = ({ x: px, y: py }: Pad, i: number): Spot => {
  const x = px - FLOOR.x, y = py - FLOOR.y;
  return { x, y, hit: [x + 20, y + 14, PLACE - 40, 118], cloud: [(i % 4) + 1, x + 4, y + 20, 148] };
};

/** Size of the balloon sticker (square). */
export const BALLOON_SIZE = 140;

/** Where the balloon floats when the player is at this place: between the two places of a row, or left of a single one. */
export function balloonAt(place: Spot): Pick<Spot, 'x' | 'y' | 'hit'> {
  const middle = place.x + FLOOR.x === MIDDLE ? 98 : MIDDLE;
  return { x: middle - BALLOON_SIZE / 2, y: place.y - 2, hit: [middle - 31, place.y + 14, 62, 116] };
}

/** Puts the islands above each other, with the event island at the bottom. */
export function layout(islands: Island[]) {
  const grounds: Ground[] = [];
  let bottom = 0;
  for (const [i, island] of [EVENT_ISLAND, ...islands].entries()) {
    const next = ground(island, bottom, i === 0);
    grounds.push(next);
    bottom = next.top - SEA_GAP;
  }
  // measured from the bottom until now: move everything, so that the map starts at 0
  const up = ABOVE - grounds.at(-1)!.top;
  for (const g of grounds) {
    g.top += up;
    g.bottom += up;
    for (const at of [...g.pads, ...g.rows]) at.y += up;
  }
  const [event, ...rest] = grounds;
  const pads = rest.flatMap((g) => g.pads), ids = islands.flatMap((i) => i.places);
  return {
    grounds,
    spots: Object.fromEntries(ids.map((id, i) => [id, spot(pads[i], i + 1)])) as Record<string, Spot>,
    eventSpot: spot(event.pads[0], 3),
    height: event.bottom + BELOW,
  };
}
