import { describe, expect, test } from 'vitest';
import { THEMES } from '../src/art/ground';
import { landArt, mapFor } from '../src/art/map';
import { EVENT_SCENES, SCENES } from '../src/art/scenes';
import { isDuring } from '../src/events';

const on = (date: string) => EVENT_SCENES.filter((s) => isDuring(s.event!, new Date(`${date}T12:00`))).map((s) => s.id);

describe('events', () => {
  test('has the haunted house for the week around Halloween', () => {
    expect(['2027-10-26', '2027-10-27', '2027-10-31', '2027-11-02', '2027-11-03'].map(on)).toEqual([[], ['haunted'], ['haunted'], ['haunted'], []]);
  });

  test('has New Year on both sides of the year', () => {
    expect(['2026-12-27', '2026-12-28', '2027-01-05', '2027-01-06'].map(on)).toEqual([[], ['newyear'], ['newyear'], []]);
  });

  test('are not places that open with wishes', () => {
    const places = SCENES.map((s) => s.id);
    for (const s of EVENT_SCENES) expect(places).not.toContain(s.id);
  });

  test('bring a theme that the event island can be drawn in', () => {
    for (const { event } of EVENT_SCENES) if (event!.theme) expect(THEMES).toHaveProperty(event!.theme);
    const map = mapFor(['myroom'], SCENES.length);
    expect(landArt(map, 'autumn')).not.toBe(landArt(map, 'snow'));
    expect(landArt(map)).toBe(landArt(map, 'snow'));
  });
});
