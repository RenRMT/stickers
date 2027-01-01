// The pictures behind the scenes: src/assets/scenes/<id>-small.avif and <id>-big.avif.

import { WORLD } from '../../world';
import { SMALL, framed, type Picture } from '../iso';

const ART = import.meta.glob<string>('../../assets/scenes/*.avif', { eager: true, query: '?url', import: 'default' });
export const backdropUrl = (id: string, size: 'small' | 'big') => ART[`../../assets/scenes/${id}-${size}.avif`];
/** The images are drawn at world scale, with this much cloth above and below the room. */
const MARGIN = 95;

const image = (id: string, size: 'small' | 'big', p: Picture) =>
  framed(p, `<image href="${backdropUrl(id, size)}" x="0" y="${p.top - MARGIN}" width="${WORLD}" height="${p.bottom - p.top + 2 * MARGIN}"/>`);

/** The background of a scene, whose extended version fills `big`. */
export const backdrop = (id: string, big: Picture) => (open = false) => (open ? image(id, 'big', big) : image(id, 'small', SMALL));
