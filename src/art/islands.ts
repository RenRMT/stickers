// The islands of the map, and where the places on them are. The player chooses which place goes where (see
// progress.ts). Only numbers here: ground.ts draws the islands, map.ts has the pictures.

/** Width of the map. Its height follows from the islands. Everything on the map uses these units. */
export const MAP_W = 390;
/** Size of a place sticker (square). */
export const PLACE = 156;

export interface Island {
  /** Ids of scenes and empty spots, in the order in which they open. Any number. */
  places: string[];
  /** Which of them lie in the water, just off the coast. */
  water?: string[];
  /** Key of THEMES in ground.ts. */
  theme?: string;
}

/**
 * From the bottom of the map up: how many places fit on each island. Scenes that don't fit get new islands above these,
 * see islandsFor(). The first place is always My room, and the event island always lies below it; that one isn't in this list.
 */
export const SLOTS: { size: number; theme?: string }[] = [{ size: 3 }, { size: 6 }, { size: 2 }, { size: 6 }];
/** How many places fit on each new island above those. */
export const EXTRA_SIZE = 6;

/** Places that lie in the water, wherever the player puts them. */
export const WATER = ['beach', 'pirate', 'underwater'];

/** What the spots are called that have no place yet. Counted from 0, the first place. */
export const emptySpot = (i: number) => `spot-${i}`;

/** The islands with these places on them, in this order, and room for `total` places. The other spots are still empty. */
export function islandsFor(route: string[], total: number): Island[] {
  const slots = [...SLOTS];
  for (let left = total - SLOTS.reduce((n, s) => n + s.size, 0); left > 0; left -= EXTRA_SIZE) slots.push({ size: Math.min(left, EXTRA_SIZE) });
  let from = 0;
  return slots.map(({ size, theme }) => {
    const places = Array.from({ length: size }, (_, k) => route[from + k] ?? emptySpot(from + k));
    from += size;
    return { places, water: places.filter((id) => WATER.includes(id)), theme };
  });
}

/** Always at the bottom. Its one place is for the event that is on, see events.ts. An event can bring its own theme. */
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
export const SEA_GAP = 106;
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
      rows.push({ y, left: 66, right: MAP_W - 66 });
      continue;
    }
    row.forEach((_, k) => pads.push({ x: xs[k], y: y - k * STEP, water: wet[k] }));
    const inWater = (x: number) => wet.some((w, k) => w && xs[k] === x);
    // between two places in the water, the land comes a bit closer to both, or there would be almost nothing left of it
    const coast = inWater(LEFT) && inWater(RIGHT) ? 170 : 184;
    rows.push({ y: y - STEP / 2, left: inWater(LEFT) ? coast : 44, right: MAP_W - (inWater(RIGHT) ? coast : 44) });
  }
  return { pads, rows, top: Math.min(...pads.map((p) => p.y)) - BEHIND, bottom, theme, event };
}

const spot = ({ x: px, y: py }: Pad, i: number): Spot => {
  const x = px - FLOOR.x, y = py - FLOOR.y;
  return { x, y, hit: [x + 20, y + 14, PLACE - 40, 118], cloud: [(i % 4) + 1, x + 4, y + 23, 148] };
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
