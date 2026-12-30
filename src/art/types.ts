import type { EggDef } from '../eggs/engine';
import type { AnimalSpec } from './animals/base';

export interface StickerDef {
  id: string;
  name: string;
  /** SVG markup drawn in the sticker's own coordinate box */
  svg: string;
  /** viewBox of the artwork: [x, y, w, h] */
  box: [number, number, number, number];
  /** default scale when placed in the scene (world units, see world.ts) */
  scale: number;
  /** what a character is made of; its parts become options in the sticker maker */
  spec?: AnimalSpec;
}

export interface SceneDef {
  id: string;
  name: string;
  /** theme colour for the page background and sheet title */
  mat: string;
  /** full background SVG markup in world units */
  background: () => string;
  stickers: StickerDef[];
  /** hidden surprises, see eggs/engine.ts */
  eggs?: EggDef[];
  /** extra sticker that appears on the sheet once every egg has been found */
  bonus?: StickerDef;
}
