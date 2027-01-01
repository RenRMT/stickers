import type { EggDef } from '../eggs/engine';
import type { AnimalSpec } from './animals/base';
import type { Picture } from './iso';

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

/** The days an event takes place, every year: 'MM-DD', both included. May run into the next year. */
export interface Period {
  from: string;
  until: string;
  /** how the event island looks on those days: a key of THEMES in ground.ts */
  theme?: string;
}

export interface SceneDef {
  id: string;
  name: string;
  /** theme colour for the page background and sheet title */
  mat: string;
  /** the part of the world the background fills */
  picture: Picture;
  /** full background SVG markup in world units; `open`: the extended version */
  background: (open?: boolean) => string;
  stickers: StickerDef[];
  /** the bigger version of the scene, shown once its first wish came true */
  extended?: {
    /** what is found there, for "You found ..." */
    place: string;
    picture: Picture;
    /** stickers that come with it */
    stickers: StickerDef[];
  };
  /** only for My creations */
  extras?: StickerDef[];
  /** hidden surprises, see eggs/engine.ts */
  eggs?: EggDef[];
  /** extra sticker that appears on the sheet once every egg has been found */
  bonus?: StickerDef;
  /** only for scenes on the event island: when it can be visited */
  event?: Period;
}
