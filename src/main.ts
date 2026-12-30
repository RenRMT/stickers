import './styles.css';
import { DEFS } from './art/defs';
import { SCENES } from './art/scenes';
import { avatarSticker } from './avatar';
import { mountEditor } from './editor';
import { mountCreative } from './pages/creative';
import { mountHome } from './pages/home';
import { mountMap } from './pages/map';
import { REVIEW, dropOldSaves, isOpen, markSeen } from './progress';
import { mountMaker } from './studio';

dropOldSaves();
document.getElementById('global-defs')!.innerHTML = DEFS;
const app = document.getElementById('app')!;
let ctrl: AbortController | null = null;

function route() {
  ctrl?.abort();
  ctrl = new AbortController();
  const { signal } = ctrl;
  const title = (s?: string) => (document.title = s ? `${s} · My sticker world` : 'My sticker world');
  const [, page, id] = location.hash.split('/');
  window.scrollTo(0, 0);

  if (page === 'my-sticker') {
    title('My sticker');
    return mountMaker(app, signal, id === 'world' ? '#/world' : '#/');
  }
  if (page === 'world' || page === 'creative') {
    // the player is the main character of the world
    if (page === 'world' && !avatarSticker() && !REVIEW) return location.replace('#/my-sticker/world');
    const scene = SCENES.find((s) => s.id === id);
    if (scene && isOpen(scene)) {
      title(scene.name);
      if (page === 'world') markSeen(scene);
      return mountEditor(app, scene, page, signal);
    }
    if (id) return location.replace(`#/${page}`);
    title(page === 'world' ? 'My world' : 'My creations');
    return page === 'world' ? mountMap(app, signal) : mountCreative(app);
  }
  title();
  mountHome(app);
}

window.addEventListener('hashchange', route);
route();
