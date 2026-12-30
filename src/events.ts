// The event island: which of its scenes is there today. The scenes and their periods are in art/scenes/index.ts.

import { EVENT_SCENES } from './art/scenes';
import type { Period, SceneDef } from './art/types';
import { REVIEW, today } from './review';

const two = (n: number) => String(n).padStart(2, '0');
const dayOf = (d: Date) => `${two(d.getMonth() + 1)}-${two(d.getDate())}`;
/** Starts in one year and ends in the next. */
const wraps = (p: Period) => p.from > p.until;

/** Is this day (in the player's own time zone) in the period? */
export function isDuring(p: Period, date: Date) {
  const day = dayOf(date);
  return wraps(p) ? day >= p.from || day <= p.until : day >= p.from && day <= p.until;
}

/** The scene on the event island, if any. When reviewing there always is one. */
export const currentEvent = (): SceneDef | undefined =>
  EVENT_SCENES.find((s) => isDuring(s.event!, today())) ?? (REVIEW ? EVENT_SCENES[0] : undefined);

/** Name of this year's edition of an event that is going on, by the year in which it started. */
export function editionOf(scene: SceneDef) {
  const now = today(), p = scene.event!;
  return `${scene.id}:${now.getFullYear() - (wraps(p) && dayOf(now) <= p.until ? 1 : 0)}`;
}
