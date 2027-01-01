// Small HTML helpers shared by the pages: the icons and the round felt buttons.

const INK = '#5e4238';
const ROUND = `stroke="${INK}" stroke-linejoin="round" stroke-linecap="round"`;
const shape = (d: string, fill: string) => `<path d="${d}" fill="${fill}" ${ROUND} stroke-width="3.4"/>`;
const line = (d: string, w = 5) => `<path d="${d}" fill="none" ${ROUND} stroke-width="${w}"/>`;
const box = (x: number, size: number, fill: string) => `<rect x="${x}" y="${x}" width="${size}" height="${size}" rx="8" fill="${fill}" ${ROUND} stroke-width="3.4"/>`;
const oval = (cx: number, cy: number, rx: number, ry: number, fill: string) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${ROUND} stroke-width="3.4"/>`;
const pip = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${INK}"/>`;

/** Drawn in a 48 x 48 box. */
const ICONS = {
  // felt buttons
  flip: shape('M20 10v28L5 33Z', '#fff8ec') + shape('M28 10v28l15-5Z', '#ffe39a') + line('M24 4v5M24 15v5M24 28v5M24 39v5', 3.4),
  front: box(17, 26, '#fff8ec') + box(5, 25, '#ffe39a'),
  behind: box(5, 25, '#ffe39a') + box(17, 26, '#fff8ec'),
  away: shape('M6 27v9q0 6 6 6h24q6 0 6-6v-9', '#fff8ec') + line('M24 5v22M15 19l9 9 9-9', 4.6),
  done: line('M9 26l10 10L39 13', 6.5),
  undo: line('M12 18H29a10.5 10.5 0 0 1 0 21H19') + line('M20 8 10 18l10 10'),
  redo: `<g transform="matrix(-1 0 0 1 48 0)">${line('M12 18H29a10.5 10.5 0 0 1 0 21H19') + line('M20 8 10 18l10 10')}</g>`,
  plus: line('M24 9v30M9 24h30', 6),
  minus: line('M9 24h30', 6),
  restart: line('M37 16A16 16 0 1 0 40 26') + line('M39 7v11H28'),
  dice: `<rect x="7" y="7" width="34" height="34" rx="9" fill="#fffaf0" ${ROUND} stroke-width="3.4"/>` + pip(16, 16) + pip(32, 16) + pip(24, 24) + pip(16, 32) + pip(32, 32),
  go: shape('M16 9.5Q16 6 19 7.8L38 21Q41 24 38 27L19 40.2Q16 42 16 38.5Z', '#fffaf0'),
  skip: shape('M6 12.5Q6 9 9 10.8L23 21Q26 24 23 27L9 37.2Q6 39 6 35.5Z', '#fffaf0') + shape('M25 12.5Q25 9 28 10.8L42 21Q45 24 42 27L28 37.2Q25 39 25 35.5Z', '#fffaf0'),
  gear: shape('M20.6 10.4L20.9 4.7L27.1 4.7L27.4 10.4L31.2 12.0L35.5 8.2L39.8 12.5L36.0 16.8L37.6 20.6L43.3 20.9L43.3 27.1L37.6 27.4L36.0 31.2L39.8 35.5L35.5 39.8L31.2 36.0L27.4 37.6L27.1 43.3L20.9 43.3L20.6 37.6L16.8 36.0L12.5 39.8L8.2 35.5L12.0 31.2L10.4 27.4L4.7 27.1L4.7 20.9L10.4 20.6L12.0 16.8L8.2 12.5L12.5 8.2L16.8 12.0Z', '#a9cbe8') + oval(24, 24, 6, 6, '#fffaf0'),
  // kinds of wishes
  near: shape('M24 41C1 27 7 8 17 8c5 0 7 6 7 6s2-6 7-6c10 0 16 19-7 33Z', '#f08e9b'),
  facing: shape('M4 24Q24 4 44 24 24 44 4 24Z', '#fffdf7') + oval(24, 24, 8.5, 8.5, '#8bb9d8') + `<circle cx="24" cy="24" r="3" fill="${INK}"/>`,
  inside: shape('M6 28v8q0 6 6 6h24q6 0 6-6v-8', '#ffe39a') + line('M24 5v24M15 21l9 9 9-9', 4.6),
  group: oval(24, 12, 8, 8, '#f7b9c4') + oval(12, 32, 8, 8, '#a9cbe8') + oval(36, 32, 8, 8, '#a5d692'),
  // the things in the drawer
  chair: line('M12 38v5M36 38v5') + shape('M11 24V13Q11 6 18 6H30Q37 6 37 13V24Z', '#a9cbe8') + shape('M5 24Q5 19 9.5 19 14 19 14 24V28H34V24Q34 19 38.5 19 43 19 43 24V38H5Z', '#86b5d9'),
  // drawer tabs of the sticker maker
  paw: oval(24, 32, 12, 9.5, '#f4a0ae') + oval(9, 22, 4.5, 5.5, '#f4a0ae') + oval(19, 12, 4.5, 6, '#f4a0ae') + oval(30, 12, 4.5, 6, '#f4a0ae') + oval(40, 22, 4.5, 5.5, '#f4a0ae'),
  shirt: shape('M17 7Q24 14 31 7L44 15 39 25 34 22V42H14V22L9 25 4 15Z', '#86b5d9'),
  hat: shape('M12 34 14 15Q24 6 34 15L36 34Z', '#ddbd8b') + '<path d="M13 28h22" stroke="#d9687c" stroke-width="6"/>' + shape('M3 34Q24 44 45 34 24 28 3 34Z', '#ddbd8b'),
  glasses: oval(13, 25, 9, 9, '#dff0f3') + oval(35, 25, 9, 9, '#dff0f3') + line('M22 23q2-2 4 0', 3.4),
  balloon: line('M24 33q-3 6 1 12', 3.4) + shape('M24 4C35 4 39 12 37 20 35 28 28 33 24 33S13 28 11 20C9 12 13 4 24 4Z', '#ee7d8c'),
  smile: oval(24, 24, 18, 18, '#ffd97a') + line('M14 21q3-4 6 0M28 21q3-4 6 0M15 29q9 9 18 0', 3.4),
  // other
  none: '<circle cx="24" cy="24" r="16" fill="none" stroke="#a5816b" stroke-width="4.5"/><path d="M13 13l22 22" stroke="#a5816b" stroke-width="4.5"/>',
  star: shape('M24 5.5Q25.6 5.5 26.4 7.2L30.6 16.2 40.4 17.5Q43.6 18 41.3 20.4L34.2 27.3 36 37.1Q36.4 40.2 33.6 38.8L24 33.8 14.4 38.8Q11.6 40.2 12 37.1L13.8 27.3 6.7 20.4Q4.4 18 7.6 17.5L17.4 16.2 21.6 7.2Q22.4 5.5 24 5.5Z', '#ffe39a'),
};
export type Icon = keyof typeof ICONS;
export const icon = (k: Icon) => `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[k]}</svg>`;

/** What a colour means: go or done, size or surprise, turn, order, put back, quiet helpers. */
type Felt = 'green' | 'peach' | 'lilac' | 'blue' | 'pink' | 'cream';
/** The face of a round felt button. Put it in a button or link with the class `tap`. */
export const felt = (k: Icon, colour: Felt, size: number) => `<span class="felt ${colour}" style="--s:${size}px">${icon(k)}</span>`;
export const feltButton = (k: Icon, colour: Felt, size: number, label: string, attrs = '') =>
  `<button type="button" class="tap" aria-label="${label}" title="${label}" ${attrs}>${felt(k, colour, size)}</button>`;

/** A sewn-on button for a wish that came true, or the hole that waits for it. Drawn around (x, y). */
export const sewn = (on: boolean, x: number, y: number, r = 10) => (on
  ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#f08e9b" stroke="${INK}" stroke-width="${r * 0.42}"/>` +
    [-1, 1].map((s) => `<circle cx="${x + s * r * 0.28}" cy="${y}" r="${r * 0.17}" fill="${INK}"/>`).join('')
  : `<circle cx="${x}" cy="${y}" r="${r * 0.92}" fill="#fffaf0" stroke="#a5816b" stroke-width="${r * 0.34}" stroke-dasharray="${r * 0.5} ${r * 0.42}"/>`);

/** A tap that was handled on pointerup can change what is under the finger. Keep its click from landing there. */
export function swallowClick() {
  const done = new AbortController(), { signal } = done;
  window.addEventListener('click', (e) => {
    if (e.detail === 0) return; // from the keyboard
    e.preventDefault();
    e.stopPropagation();
    done.abort();
  }, { capture: true, signal });
  window.addEventListener('pointerdown', () => done.abort(), { capture: true, signal });
  setTimeout(() => done.abort(), 500);
}

/** Escape text typed by the user before it goes into markup. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
