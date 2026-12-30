// Which character parts can be used in the "My sticker" maker.
//
// Every rule grants some parts once its condition is met. To add a reward, append a rule to RULES
// with any condition and any keys of SPECIES, BODIES, HATS, FACE, NECK or HELD.

import { HELD } from './art/animals/items';
import { BODIES, FACE, HATS, NECK } from './art/animals/outfits';
import { SPECIES } from './art/animals/species';
import { ALL_SCENES } from './art/scenes';
import type { SceneDef, StickerDef } from './art/types';
import { isComplete, isExtended, isUnlocked, unlockedScenes } from './progress';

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

/** Two of everything to begin with. */
const STARTER: Options = {
  sp: ['cat', 'dog'], body: ['tee', 'hoodie'], hat: ['cap', 'bow'],
  face: ['glasses', 'sunglasses'], neck: ['scarf', 'bowtie'], held: ['balloon', 'book'],
};

const RULES: UnlockRule[] = [
  { id: 'starter', met: () => true, options: STARTER },
  // an open place brings the parts of its stickers along, and so do extended scenes and bonus stickers
  ...ALL_SCENES.map((s) => ({ id: s.id, met: () => isUnlocked(s), options: partsOf(s.stickers) })),
  ...ALL_SCENES.map((s) => ({ id: `extended-${s.id}`, met: () => isExtended(s), options: partsOf(s.extended?.stickers ?? []) })),
  ...ALL_SCENES.map((s) => ({ id: `bonus-${s.id}`, met: () => isComplete(s), options: partsOf(s.bonus ? [s.bonus] : []) })),
];

/** Everything that can be chosen right now, in the order of the art files. */
export function unlockedOptions(): Options {
  const met = RULES.filter((r) => r.met());
  return Object.fromEntries(PART_KINDS.map((kind) => {
    const keys = new Set(met.flatMap((r) => r.options[kind] ?? []));
    return [kind, Object.keys(PARTS[kind]).filter((k) => keys.has(k))];
  })) as Options;
}

/** The stickers that can be used in My creations, by the place they come from. */
export const unlockedStickers = (): Array<{ scene: SceneDef; stickers: StickerDef[] }> =>
  unlockedScenes().map((scene) => ({
    scene,
    stickers: [...(scene.extras ?? []), ...scene.stickers, ...(isExtended(scene) ? scene.extended!.stickers : []),
      ...(scene.bonus && isComplete(scene) ? [scene.bonus] : [])],
  }));
