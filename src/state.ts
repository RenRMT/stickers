import { CX, CY, clampToView } from './art/iso';

// Per-scene editor state: placed stickers (array order = z order), selection, undo/redo,
// and localStorage persistence.

export interface Placed {
  id: string;
  /** sticker definition id */
  sid: string;
  x: number;
  y: number;
  /** rotation in degrees */
  r: number;
  /** scale */
  s: number;
  /** flipped horizontally */
  f: boolean;
}

interface Saved {
  v: 1;
  placed: Placed[];
  /** room geometry the positions were saved in; missing = the original 1000-unit layout */
  g?: 2;
  /** world size of a short-lived intermediate layout (1500) */
  w?: number;
}

const KEY = (scene: string) => `stickers:v1:${scene}`;
const MAX_HISTORY = 80;

export function savedCount(sceneId: string): number {
  try {
    const raw = localStorage.getItem(KEY(sceneId));
    return raw ? (JSON.parse(raw) as Saved).placed.length : 0;
  } catch {
    return 0;
  }
}

export class SceneStore {
  placed: Placed[] = [];
  selected: string | null = null;
  private undoStack: string[] = [];
  private redoStack: string[] = [];
  private pending: string | null = null;
  private listeners = new Set<() => void>();

  constructor(readonly sceneId: string, validIds: Set<string>) {
    try {
      const raw = localStorage.getItem(KEY(sceneId));
      if (raw) {
        const data = JSON.parse(raw) as Saved;
        if (data.v === 1 && Array.isArray(data.placed)) {
          // older layouts: keep stickers on the same spot relative to the room's back corner
          if (data.g !== 2) {
            const k = data.w ? 1000 / data.w : 1;
            for (const p of data.placed) {
              p.x = p.x * k + CX - 500;
              p.y = p.y * k + CY - 500;
            }
          }
          const seen = new Set<string>();
          this.placed = data.placed.filter((p) => validIds.has(p.sid) && !seen.has(p.sid) && seen.add(p.sid));
          // the scene used to have a wider margin around the room
          for (const p of this.placed) Object.assign(p, clampToView(p.x, p.y));
        }
      }
    } catch {
      /* corrupt save: start fresh */
    }
  }

  onChange(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Notify views. Cheap enough to call on every pointer move. */
  emit() {
    for (const fn of this.listeners) fn();
  }

  get(id: string | null) {
    return id ? this.placed.find((p) => p.id === id) : undefined;
  }

  isUsed(sid: string) {
    return this.placed.some((p) => p.sid === sid);
  }

  byStickerId(sid: string) {
    return this.placed.find((p) => p.sid === sid);
  }

  // --- history -------------------------------------------------------------

  /** Remember the state before a (possibly multi-step) change such as a drag. */
  begin() {
    if (this.pending == null) this.pending = JSON.stringify(this.placed);
  }

  /** Finish a change started with begin(); records undo only if something changed. */
  end() {
    if (this.pending == null) return;
    const now = JSON.stringify(this.placed);
    if (now !== this.pending) {
      this.undoStack.push(this.pending);
      if (this.undoStack.length > MAX_HISTORY) this.undoStack.shift();
      this.redoStack = [];
      this.save();
    }
    this.pending = null;
    this.emit();
  }

  /** One-shot change: begin, mutate, end. */
  change(fn: () => void) {
    this.begin();
    fn();
    this.end();
  }

  /** A multi-step change (drag, resize, wheel) is in progress. */
  get busy() {
    return this.pending != null;
  }

  get canUndo() {
    return this.undoStack.length > 0;
  }
  get canRedo() {
    return this.redoStack.length > 0;
  }

  undo() {
    const prev = this.undoStack.pop();
    if (prev == null) return;
    this.redoStack.push(JSON.stringify(this.placed));
    this.restore(prev);
  }

  redo() {
    const next = this.redoStack.pop();
    if (next == null) return;
    this.undoStack.push(JSON.stringify(this.placed));
    this.restore(next);
  }

  private restore(json: string) {
    this.placed = JSON.parse(json);
    if (!this.get(this.selected)) this.selected = null;
    this.save();
    this.emit();
  }

  private save() {
    try {
      const data: Saved = { v: 1, placed: this.placed, g: 2 };
      localStorage.setItem(KEY(this.sceneId), JSON.stringify(data));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }

  // --- actions -------------------------------------------------------------

  add(sid: string, x: number, y: number, s: number) {
    if (this.isUsed(sid)) return;
    const p: Placed = { id: Math.random().toString(36).slice(2, 10), sid, x, y, r: 0, s, f: false };
    this.change(() => this.placed.push(p));
    this.select(p.id);
  }

  select(id: string | null) {
    if (this.selected === id) return;
    this.selected = id;
    this.emit();
  }

  remove(id: string) {
    this.change(() => (this.placed = this.placed.filter((p) => p.id !== id)));
    if (this.selected === id) this.select(null);
  }

  flip(id: string) {
    const p = this.get(id);
    if (p) this.change(() => (p.f = !p.f));
  }

  /** dir: +1 bring forward, -1 send backward, +Infinity to front, -Infinity to back */
  reorder(id: string, dir: number) {
    const i = this.placed.findIndex((p) => p.id === id);
    if (i < 0) return;
    const j = Math.max(0, Math.min(this.placed.length - 1, dir === Infinity ? this.placed.length - 1 : dir === -Infinity ? 0 : i + dir));
    if (i === j) return;
    this.change(() => {
      const [p] = this.placed.splice(i, 1);
      this.placed.splice(j, 0, p);
    });
  }

  clear() {
    this.change(() => (this.placed = []));
    this.select(null);
  }
}
