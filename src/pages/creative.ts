// My creations: pick one of the open scenes.

import { viewBox, viewOf } from '../art/iso';
import { SCENES } from '../art/scenes';
import { lookOf, openScenes } from '../progress';
import { savedCount } from '../state';
import { icon } from '../ui';

export function mountCreative(root: HTMLElement) {
  const open = openScenes(), locked = SCENES.length - open.length;
  root.innerHTML = `
    <div class="picker">
      <a class="btn ghost back" href="#/">${icon('back')}<span>Home</span></a>
      <header class="hero">
        <h1>My creations</h1>
        <p>Pick a scene, then use every sticker you have as often as you like.</p>
      </header>
      <ul class="cards">
        ${open.map((s) => {
          const n = savedCount('creative', s.id), look = lookOf(s);
          return `<li><a class="card" href="#/creative/${s.id}">
            <svg class="gingham" style="--mat:${s.mat}" viewBox="${viewBox(viewOf(look.picture))}" aria-hidden="true">${look.background}</svg>
            <span class="name">${s.name}</span>
            ${n ? `<span class="badge">${n} placed</span>` : ''}
          </a></li>`;
        }).join('')}
        ${locked ? `<li><a class="card more" href="#/world">${icon('lock')}<span class="name">${locked} more to discover</span>
          <span class="about">Open new places in My world</span></a></li>` : ''}
      </ul>
    </div>`;
}
