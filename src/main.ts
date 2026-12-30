import './styles.css';
import { char } from './art/animals/base';
import { DEFS } from './art/defs';
import { VIEW_BOX } from './art/iso';
import { SCENES } from './art/scenes';
import { avatarSticker } from './avatar';
import { mountEditor } from './editor';
import { SURPRISE_ICON, foundEggs } from './editor/eggs';
import { measureStickers } from './editor/stage';
import { thumb } from './editor/tray';
import { savedCount } from './state';
import { mountMaker, takeSaved } from './studio';
import { esc } from './ui';

document.getElementById('global-defs')!.innerHTML = DEFS;
const app = document.getElementById('app')!;
let ctrl: AbortController | null = null;

/** Home page card of the player's avatar. */
function avatarCard() {
  const def = avatarSticker() ?? char('avatar-sample', 'Sample', { sp: 'fox', body: ['hoodie', '#cab4fd'], hat: 'beret', pose: 'wave' });
  measureStickers([def]);
  return `<li><a class="card avatar-card" href="#/my-sticker">${thumb(def)}<span class="name">My sticker</span></a></li>`;
}

function picker() {
  const saved = takeSaved();
  app.innerHTML = `
    <div class="picker">
      <header class="hero">
        <h1>Sticker Scenes</h1>
        ${saved
          ? `<p class="saved" role="status"><b>${esc(saved)}</b> is ready! Pick a scene and find it on the sticker sheet.</p>`
          : '<p>Pick a scene, then peel stickers off the sheet and place them anywhere.</p>'}
      </header>
      <ul class="cards">
        ${avatarCard()}
        ${SCENES.map((s) => {
          const n = savedCount(s.id);
          const found = foundEggs(s).size, total = s.eggs?.length ?? 0;
          return `<li><a class="card" href="#/s/${s.id}" style="--mat:${s.mat}">
            <svg viewBox="${VIEW_BOX}" aria-hidden="true">${s.background()}</svg>
            <span class="name">${s.name}</span>
            ${n ? `<span class="badge">${n} placed</span>` : ''}
            ${found ? `<span class="badge eggs${found === total ? ' done' : ''}" title="Hidden surprises found">${SURPRISE_ICON}${found}/${total}</span>` : ''}
          </a></li>`;
        }).join('')}
      </ul>
    </div>`;
}

function route() {
  ctrl?.abort();
  ctrl = new AbortController();
  const m = location.hash.match(/^#\/s\/([\w-]+)/);
  const scene = m && SCENES.find((s) => s.id === m[1]);
  window.scrollTo(0, 0);
  if (scene) {
    document.title = `${scene.name} · Sticker Scenes`;
    mountEditor(app, scene, ctrl.signal);
  } else if (location.hash === '#/my-sticker') {
    document.title = 'My sticker · Sticker Scenes';
    mountMaker(app, ctrl.signal);
  } else {
    document.title = 'Sticker Scenes';
    picker();
  }
}

window.addEventListener('hashchange', route);
route();
