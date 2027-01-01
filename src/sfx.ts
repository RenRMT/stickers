// Sound effects. Each has a few variations, so it doesn't get boring. The files are in src/assets/sfx/, as <name>-<number>.mp3.

const FILES = import.meta.glob<string>('./assets/sfx/*.mp3', { eager: true, query: '?url', import: 'default' });
export type Sfx = 'take' | 'place';

/** A sound that can't start within this time (milliseconds) is skipped, because it would no longer match what happens. */
const LATE = 150;
/** The variations are much alike, so each play also differs this much in speed (and with it pitch), and is up to this much softer. */
const PITCH = 0.12, SOFTER = 0.25;

let ctx: AudioContext | undefined;
const sounds: Record<Sfx, AudioBuffer[]> = { take: [], place: [] };
const last: Partial<Record<Sfx, AudioBuffer>> = {};

/** Browsers only allow sound after a tap or a key, and may pause it again when the player was in another app. */
const wake = () => {
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
};

/** Get the sounds ready to play. Without them, the game is just silent. */
export function loadSfx() {
  if (ctx || !('AudioContext' in window)) return;
  const audio = (ctx = new AudioContext({ latencyHint: 'interactive' }));
  for (const type of ['pointerdown', 'pointerup', 'keydown']) window.addEventListener(type, wake, { capture: true });
  for (const [path, url] of Object.entries(FILES)) {
    const name = path.match(/(\w+)-\d+\.mp3$/)![1] as Sfx;
    fetch(url).then((r) => r.arrayBuffer()).then((b) => audio.decodeAudioData(b))
      .then((sound) => sounds[name].push(sound), (err) => console.warn(`No sound: ${path}`, err));
  }
}

/** Play one of the variations, a little higher or lower each time, but never the same one twice in a row. */
export function playSfx(name: Sfx) {
  if (!ctx) return;
  const audio = ctx, all = sounds[name], others = all.filter((s) => s !== last[name]);
  const pool = others.length ? others : all;
  if (!pool.length) return;
  const sound = pool[Math.floor(Math.random() * pool.length)];
  const start = () => {
    last[name] = sound;
    const source = audio.createBufferSource();
    source.buffer = sound;
    source.playbackRate.value = 1 + PITCH * (Math.random() * 2 - 1);
    const volume = audio.createGain();
    volume.gain.value = 1 - SOFTER * Math.random();
    source.connect(volume).connect(audio.destination);
    source.start();
  };
  if (audio.state === 'running') return start();
  const asked = performance.now();
  audio.resume().then(() => {
    if (performance.now() - asked < LATE) start();
  }, () => {});
}
