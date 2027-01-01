import { beforeEach, expect, test, vi } from 'vitest';

let state: string, played: unknown[], rates: number[], allow: () => void;
class FakeAudio {
  get state() { return state; }
  resume() { return new Promise<void>((done) => (allow = done)); }
  decodeAudioData() { return Promise.resolve({}); }
  createBufferSource() {
    return {
      buffer: null as unknown, playbackRate: { value: 1 }, connect: (to: unknown) => to,
      start() {
        played.push(this.buffer);
        rates.push(this.playbackRate.value);
      },
    };
  }
  createGain() { return { gain: { value: 1 }, connect() {} }; }
}

async function load() {
  vi.resetModules();
  const sfx = await import('../src/sfx');
  sfx.loadSfx();
  await new Promise((r) => setTimeout(r, 20));
  return sfx;
}

beforeEach(() => {
  state = 'running';
  played = [];
  rates = [];
  vi.stubGlobal('AudioContext', FakeAudio);
  vi.stubGlobal('fetch', async () => new Response(''));
});

test('plays all three variations, never the same one twice in a row', async () => {
  const { playSfx } = await load();
  for (let i = 0; i < 100; i++) playSfx('take');
  expect(played.length).toBe(100);
  expect(new Set(played).size).toBe(3);
  expect(new Set(rates).size).toBeGreaterThan(90);
  expect(Math.min(...rates)).toBeGreaterThanOrEqual(0.88);
  expect(Math.max(...rates)).toBeLessThanOrEqual(1.12);
  expect(played.some((s, i) => i > 0 && s === played[i - 1])).toBe(false);
});

test('a sound that the browser holds back for too long is skipped', async () => {
  const { playSfx } = await load();
  state = 'suspended';
  const now = vi.spyOn(performance, 'now').mockReturnValue(0);
  playSfx('place');
  now.mockReturnValue(100);
  allow();
  await Promise.resolve();
  expect(played.length).toBe(1);
  now.mockReturnValue(1000);
  playSfx('place');
  now.mockReturnValue(2000);
  allow();
  await Promise.resolve();
  expect(played.length).toBe(1);
  now.mockRestore();
});
