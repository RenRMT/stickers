import { clampTo, type View } from './art/iso';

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
  placed: Placed[];
}

/** world: one of each sticker, like a real sheet. creative: as many copies as you like. */
export type Mode = 'world' | 'creative';

const KEY = (mode: Mode, scene: string) => `stickers:v2:${mode}:${scene}`;
const MAX_HISTORY = 80;

/** What is in a saved scene, for a picture of it. */
export function savedStickers(mode: Mode, sceneId: string): Placed[] {
  try {
    const { placed } = JSON.parse(localStorage.getItem(KEY(mode, sceneId)) ?? '{}') as Partial<Saved>;
    return Array.isArray(placed) ? placed : [];
  } catch {
    return [];
  }
}

export class SceneStore {
  placed: Placed[] = [];
  selected: string | null = null;
  /** the sticker that is being dragged right now */
  moving: string | null = null;
  private undoStack: string[] = [];
  private redoStack: string[] = [];
  private pending: string | null = null;
  /** the save as this page last read or wrote it */
  private known: string | null = null;
  private listeners = new Set<() => void>();

  constructor(readonly mode: Mode, readonly sceneId: string, validIds: Set<string>, view: View) {
    try {
      const raw = this.known = localStorage.getItem(KEY(mode, sceneId));
      if (raw) {
        const data = JSON.parse(raw) as Saved;
        if (Array.isArray(data.placed)) {
          const seen = new Set<string>();
          this.placed = data.placed.filter((p) => validIds.has(p.sid) && (this.copies || !seen.has(p.sid)) && seen.add(p.sid));
          for (const p of this.placed) Object.assign(p, clampTo(view, p.x, p.y));
        }
      }
    } catch {
      /* corrupt save: start fresh */
    }
  }

  /** Can a sticker be placed more than once? */
  get copies() {
    return this.mode === 'creative';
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

  /** One-shot change: begin, mutate, end. During a drag it becomes part of the drag, which is saved when it ends. */
  change(fn: () => void) {
    if (this.busy) {
      fn();
      this.emit();
      return;
    }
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
      const data: Saved = { placed: this.placed }, raw = JSON.stringify(data);
      localStorage.setItem(KEY(this.mode, this.sceneId), raw);
      this.known = raw;
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }

  /** Did another tab save this scene since? */
  get stale() {
    try {
      return localStorage.getItem(KEY(this.mode, this.sceneId)) !== this.known;
    } catch {
      return false;
    }
  }

  // --- actions -------------------------------------------------------------

  /** Returns the id of the new sticker, or null if it is already used. */
  add(sid: string, x: number, y: number, s: number): string | null {
    if (!this.copies && this.isUsed(sid)) return null;
    const p: Placed = { id: Math.random().toString(36).slice(2, 10), sid, x, y, r: 0, s, f: false };
    this.selected = null; // keep the sheet open for the next sticker
    this.change(() => this.placed.push(p));
    return p.id;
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
