// Home page: the three ways to play.

import { mapSvg } from './map';
import { FLOOR_CENTER, viewBox, viewOf } from '../art/iso';
import type { StickerDef } from '../art/types';
import { avatarSticker, sampleAvatar } from '../avatar';
import { measureStickers, stickerInner } from '../editor/stage';
import { thumb } from '../editor/tray';
import { lookOf, openScenes } from '../progress';
import { takeSaved } from '../studio';
import { esc } from '../ui';
import { unlockedStickers } from '../unlocks';

/** The newest open scene with a few of its stickers. */
function creativePicture() {
  const scene = openScenes().at(-1)!, look = lookOf(scene);
  const { stickers } = unlockedStickers().find((g) => g.scene === scene)!;
  const chars = stickers.filter((d) => d.spec), props = stickers.filter((d) => !d.spec);
  const spots: Array<[StickerDef | undefined, number, number]> = [[props[0], 170, -40], [chars[0], -190, 0], [chars[1], 10, 130]];
  const shown = spots.filter((s): s is [StickerDef, number, number] => !!s[0]);
  measureStickers(shown.map(([d]) => d));
  return `<svg class="gingham" style="--mat:${scene.mat}" viewBox="${viewBox(viewOf(look.picture))}" aria-hidden="true">${look.background}${shown.map(([d, dx, dy]) =>
    `<g transform="translate(${FLOOR_CENTER[0] + dx} ${FLOOR_CENTER[1] + dy}) scale(${d.scale * 1.3})">${stickerInner(d)}</g>`).join('')}</svg>`;
}

export function mountHome(root: HTMLElement) {
  const saved = takeSaved();
  const me = avatarSticker() ?? sampleAvatar();
  measureStickers([me]);
  const card = (href: string, cls: string, picture: string, name: string, text: string) =>
    `<li><a class="card ${cls}" href="${href}">${picture}<span class="name">${name}</span><span class="about">${text}</span></a></li>`;
  root.innerHTML = `
    <div class="picker">
      <header class="hero">
        <h1>My sticker world</h1>
        ${saved
          ? `<p class="saved" role="status"><b>${esc(saved)}</b> is ready! Find them in My world and My creations.</p>`
          : '<p>What would you like to do?</p>'}
      </header>
      <ul class="cards modes">
        ${card('#/my-sticker', 'avatar-card', thumb(me), 'My sticker', 'Make your own character')}
        ${card('#/world', 'world-card', mapSvg(), 'My world', 'Explore the town and open new places')}
        ${card('#/creative', '', creativePicture(), 'My creations', 'Build any scene you like')}
      </ul>
    </div>`;
}
