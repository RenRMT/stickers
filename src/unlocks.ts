// Which character parts can be used in the "My sticker" maker.
//
// Every rule grants some parts once its condition is met. To add a reward, append a rule to RULES
// with any condition and any keys of SPECIES, BODIES, HATS, FACE, NECK or HELD.

import { HELD } from './art/animals/items';
import { BODIES, FACE, HATS, NECK } from './art/animals/outfits';
import { SPECIES } from './art/animals/species';
import { SCENES } from './art/scenes';
import type { StickerDef } from './art/types';
import { foundEggs } from './editor/eggs';

/** Every drawing a character part can refer to. */
export const PARTS = { sp: SPECIES, body: BODIES, hat: HATS, face: FACE, neck: NECK, held: HELD };
export type PartKind = keyof typeof PARTS;
export const PART_KINDS = Object.keys(PARTS) as PartKind[];

export type Options = Record<PartKind, string[]>;

export interface UnlockRule {
  id: string;
  /** checked each time the maker opens */
  met(): boolean;
  options: Partial<Options>;
}

/** All parts used by some stickers. */
function partsOf(stickers: StickerDef[]): Partial<Options> {
  const out: Partial<Options> = {};
  for (const { spec } of stickers) {
    if (!spec) continue;
    for (const kind of PART_KINDS) {
      const v = spec[kind], key = Array.isArray(v) ? v[0] : v;
      if (key) (out[kind] ??= []).push(key);
    }
  }
  return out;
}

const RULES: UnlockRule[] = [
  { id: 'starter', met: () => true, options: partsOf(SCENES.flatMap((s) => s.stickers)) },
  // a bonus sticker brings its parts along
  ...SCENES.filter((s) => s.bonus?.spec && s.eggs?.length).map((s) => ({
    id: `bonus-${s.id}`,
    met: () => foundEggs(s).size === s.eggs!.length,
    options: partsOf([s.bonus!]),
  })),
];

/** Everything that can be chosen right now, in the order of the art files. */
export function unlockedOptions(): Options {
  const met = RULES.filter((r) => r.met());
  return Object.fromEntries(PART_KINDS.map((kind) => {
    const keys = new Set(met.flatMap((r) => r.options[kind] ?? []));
    return [kind, Object.keys(PARTS[kind]).filter((k) => keys.has(k))];
  })) as Options;
}
