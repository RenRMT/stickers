// Small HTML helpers shared by the pages.

const ICONS: Record<string, string> = {
  back: 'M15 5 L8 12 L15 19',
  undo: 'M9 5 L4 10 L9 15 M4 10 H14 A5 5 0 0 1 14 20 H10',
  redo: 'M15 5 L20 10 L15 15 M20 10 H10 A5 5 0 0 0 10 20 H14',
  flip: 'M12 3 V21 M9 7 L3 17 H9 Z M15 7 L21 17 H15 Z',
  front: 'M5 9 H15 V19 H5 Z M9 5 H19 V15',
  backward: 'M9 5 H19 V15 H9 Z M5 9 V19 H15',
  trash: 'M5 7 H19 M10 7 V4 H14 V7 M7 7 L8 20 H16 L17 7',
  download: 'M12 4 V15 M7 10 L12 15 L17 10 M5 20 H19',
  plus: 'M12 5 V19 M5 12 H19',
  minus: 'M5 12 H19',
  fit: 'M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15',
  dice: 'M5 5 H19 V19 H5 Z M9 9 V9.01 M15 9 V9.01 M12 12 V12.01 M9 15 V15.01 M15 15 V15.01',
  paw: 'M12 12 C8 12 6 15 6 17.5 C6 20 9 20 12 20 C15 20 18 20 18 17.5 C18 15 16 12 12 12 Z M6 8 V10 M10 4.5 V7 M14 4.5 V7 M18 8 V10',
  shirt: 'M8 4 L3 8 L5.5 11 L7 10 V20 H17 V10 L18.5 11 L21 8 L16 4 C15 6.5 9 6.5 8 4 Z',
  hat: 'M3 18 H21 M6 18 V7 C6 5 18 5 18 7 V18 M6 14 H18',
  glasses: 'M3 13 A3.5 3.5 0 1 0 10 13 A3.5 3.5 0 1 0 3 13 M14 13 A3.5 3.5 0 1 0 21 13 A3.5 3.5 0 1 0 14 13 M10 12 C11 11 13 11 14 12',
  balloon: 'M12 3 C8 3 6 6 6 9 C6 12.5 9 15.5 12 15.5 C15 15.5 18 12.5 18 9 C18 6 16 3 12 3 Z M12 15.5 V21',
  smile: 'M3 12 A9 9 0 1 0 21 12 A9 9 0 1 0 3 12 M9 10 V10.01 M15 10 V10.01 M8 14 C10 17 14 17 16 14',
  none: 'M4 12 A8 8 0 1 0 20 12 A8 8 0 1 0 4 12 M6.5 6.5 L17.5 17.5',
  lock: 'M8 11 V8 A4 4 0 0 1 16 8 V11 M6 11 H18 V20 H6 Z M12 15 V16',
  reset: 'M4 12 A8 8 0 1 0 7 6 M4 4 V9 H9',
};
export const icon = (k: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;

/** Escape text typed by the user before it goes into markup. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
