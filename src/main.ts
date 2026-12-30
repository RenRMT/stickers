import './styles.css';
import { DEFS } from './art/defs';
import { SCENES } from './art/scenes';
import { avatarSticker } from './avatar';
import { mountEditor } from './editor';
import { mountCreative } from './pages/creative';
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
  const title = (s: string) => (document.title = `${s} · My sticker world`);
  const [, page, id] = location.hash.split('/');
  window.scrollTo(0, 0);

  const scene = SCENES.find((s) => s.id === id && isOpen(s));

  if (page === 'my-sticker') {
    title('My sticker');
    return mountMaker(app, signal, scene ? `#/world/${scene.id}` : '#/world');
  }
  if (scene && (page === 'world' || page === 'creative')) {
    // the player is the main character of the world
    if (page === 'world' && !avatarSticker() && !REVIEW) return location.replace(`#/my-sticker/${scene.id}`);
    title(scene.name);
    if (page === 'world') markSeen(scene);
    return mountEditor(app, scene, page, signal);
  }
  if (id) return location.replace(`#/${page}`);
  if (page === 'creative') {
    title('My creations');
    return mountCreative(app, signal);
  }
  title('My world');
  mountMap(app, signal);
}

window.addEventListener('hashchange', route);
route();
