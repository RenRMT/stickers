import './styles.css';
import { DEFS } from './art/defs';
import { SCENES } from './art/scenes';
import { mountEditor } from './editor';
import { SURPRISE_ICON, foundEggs } from './editor/eggs';
import { savedCount } from './state';
import { WORLD } from './world';

document.getElementById('global-defs')!.innerHTML = DEFS;
const app = document.getElementById('app')!;
let ctrl: AbortController | null = null;

function picker() {
  app.innerHTML = `
    <div class="picker">
      <header class="hero">
        <h1>Sticker Scenes</h1>
        <p>Pick a scene, then peel stickers off the sheet and place them anywhere.</p>
      </header>
      <ul class="cards">
        ${SCENES.map((s) => {
          const n = savedCount(s.id);
          const found = foundEggs(s).size, total = s.eggs?.length ?? 0;
          return `<li><a class="card" href="#/s/${s.id}" style="--mat:${s.mat}">
            <svg viewBox="0 0 ${WORLD} ${WORLD}" aria-hidden="true">${s.background()}</svg>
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
  } else {
    document.title = 'Sticker Scenes';
    picker();
  }
}

window.addEventListener('hashchange', route);
route();
