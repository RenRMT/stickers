import './styles.css';
import { DEFS } from './art/defs';
import { ALL_SCENES, BALLOON } from './art/scenes';
import { avatarSticker } from './avatar';
import { mountEditor } from './editor';
import { currentEvent } from './events';
import { mountCreative } from './pages/creative';
import { mountMap } from './pages/map';
import { mountStart } from './pages/start';
import { REVIEW, dropOldSaves, isOpen, isUnlocked, markSeen, syncProgress } from './progress';
import { mountMaker } from './studio';
import { ROOM, isGuided, mayLeave, mayMakeSticker, reachMap, startTutorial } from './tutorial';

dropOldSaves();
startTutorial();
document.getElementById('global-defs')!.innerHTML = DEFS;
const app = document.getElementById('app')!;
let ctrl: AbortController | null = null;
/** the event on the map that is on screen */
let event = currentEvent();

function route() {
  ctrl?.abort();
  ctrl = new AbortController();
  const { signal } = ctrl;
  syncProgress();
  const title = (s: string) => (document.title = `${s} · My sticker world`);
  const [, page, id] = location.hash.split('/');
  window.scrollTo(0, 0);

  if (!page) {
    document.title = 'My sticker world';
    return mountStart(app, signal);
  }

  let landing = false;
  if (isGuided()) {
    // the tutorial opens the three features one by one; on the map it only shows how to choose a place
    const inRoom = page === 'world' && id === ROOM.id;
    if (page === 'world' && !id && mayLeave()) {
      reachMap();
      landing = true;
    } else if (!inRoom && !(page === 'my-sticker' && mayMakeSticker())) return location.replace(`#/world/${ROOM.id}`);
  }

  // a scene of a past event can still be decorated in My creations
  const scene = id === BALLOON.id && page !== 'creative' ? BALLOON
    : ALL_SCENES.find((s) => s.id === id && (page === 'creative' ? isUnlocked(s) : isOpen(s)));

  if (page === 'my-sticker') {
    title('My sticker');
    return mountMaker(app, signal, isGuided() ? `#/world/${ROOM.id}` : scene ? `#/world/${scene.id}` : '#/world');
  }
  if (scene && (page === 'world' || page === 'creative')) {
    // the player is the main character of the world
    if (page === 'world' && !avatarSticker() && !REVIEW && !isGuided()) return location.replace(`#/my-sticker/${scene.id}`);
    title(scene.name);
    if (page === 'world') markSeen(scene);
    return mountEditor(app, scene, page, signal, route);
  }
  if (id) return location.replace(`#/${page}`);
  if (page === 'creative') {
    title('My creations');
    return mountCreative(app, signal);
  }
  title('My world');
  event = currentEvent();
  mountMap(app, signal, landing);
}

window.addEventListener('hashchange', route);
/** Another tab made progress: show it on the map. The editor looks after itself. */
const refreshMap = () => {
  if (!document.hidden && app.querySelector('.town') && syncProgress()) route();
};
window.addEventListener('storage', refreshMap);
// an event may have started or ended while the map was in the background
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && app.querySelector('.world') && currentEvent() !== event) route();
  else refreshMap();
});
route();
