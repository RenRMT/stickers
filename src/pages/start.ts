// The start menu, where the game opens: the player's sticker on a card with the title, and what to do next.

import { CLOUD_RATIO, artUrl } from '../art/map';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { felt } from '../ui';

/** Clouds over the sea: number of the drawing, then left, top (% of the page) and width (px). */
const CLOUDS = [[1, 4, 7, 150], [3, 68, 15, 130], [2, 76, 76, 170], [4, -8, 70, 160]];

function player() {
  const me = avatarSticker() ?? sampleAvatar();
  measureStickers([me]);
  const [, , w, h] = me.box;
  return `<svg class="hero" viewBox="${-w / 2} ${-h / 2} ${w} ${h}" aria-hidden="true">${stickerInner(me)}</svg>`;
}

export function mountStart(root: HTMLElement, signal: AbortSignal) {
  root.innerHTML = `
    <div class="page start">
      ${CLOUDS.map(([no, x, y, w], i) => `<img class="drifting" src="${artUrl(`cloud-${no}`)}" alt="" draggable="false" style="left:${x}%;top:${y}%;width:${w}px;height:${w * CLOUD_RATIO}px;animation-duration:${5 + i}s">`).join('')}
      <main>
        ${player()}
        <div class="patch">
          <h1>My sticker world</h1>
          <div class="menu">
            <a class="tap" href="#/world" draggable="false">${felt('go', 'green', 108)}<b>Start</b></a>
            <button type="button" class="tap" data-act="settings" aria-haspopup="dialog">${felt('gear', 'cream', 76)}<b>Settings</b></button>
          </div>
        </div>
      </main>
      <dialog class="ask patch" aria-labelledby="settings-title">
        <div class="body settings">
          <h2 id="settings-title">Settings</h2>
          <p>There is nothing to set yet.</p>
          <button type="button" class="tap" data-act="close">${felt('done', 'green', 76)}<b>Done</b></button>
        </div>
      </dialog>
    </div>`;
  const settings = root.querySelector<HTMLDialogElement>('.ask')!;
  root.querySelector('[data-act="settings"]')!.addEventListener('click', () => settings.showModal(), { signal });
  settings.addEventListener('click', (e) => {
    // the button, or next to the card
    if (e.target === settings || (e.target as Element).closest('[data-act="close"]')) settings.close();
  }, { signal });
}
