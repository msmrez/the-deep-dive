import { Follower, locate, PICK_RADIUS } from '../analysis/follow';
import { History, type BoundaryEvent } from '../history/history';
import { panFor, Sound } from '../sound/sound';
import { compatibility, keep, listKept, loadSettings, MAX_KEPT, saveSettings, type KeptExperiment, type Model } from '../persist/storage';
import { Renderer, type Camera, type Pattern, type Rect } from '../render/renderer';
import { RULE_ID, type Boundary, type BoundaryMode } from '../sim/rules';
import { initialCells, MODEL_VERSION, READABLE_VERSIONS, SEED_ID, WORLD } from '../sim/world';

type Mode = 'touch' | 'select' | 'place';
type Undo =
  | { kind: 'cells'; thread: number; t: number; cells: number[] }
  | { kind: 'bound'; thread: number; t: number; previous: BoundaryEvent };

const BOUNDARY_SAYS: Record<BoundaryMode | 'open', string> = {
  wall: 'wall · neither side can see the other',
  wrap: 'wrap · the region’s edges join; outside it is empty',
  open: 'open · no boundary',
};

const SPEEDS = [4, 8, 16, 30];
const MAX_STEPS_PER_FRAME = 8;
const MODEL: Model = { modelVersion: MODEL_VERSION, readable: READABLE_VERSIONS, rule: RULE_ID, seedId: SEED_ID, dims: WORLD };

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing #${id}`);
  return el as T;
}

export class App {
  private history = new History(initialCells(), WORLD);
  private cur = 0;
  private cmp = -1;
  private t = 0;
  private playing = false;
  private speedIdx = 1;
  private mode: Mode = 'touch';
  private selection: Rect | null = null;
  private clipboard: Pattern | null = null;
  private hover: { x: number; y: number } | null = null;
  /** Camera follow: observation only, it never feeds back into the simulation. */
  private follower: Follower | null = null;
  private followedAt: { thread: number; t: number } | null = null;
  private reducedMotion = false;
  private readonly sound = new Sound();
  /** Last compared-thread difference the sound layer heard, to notice divergence. */
  private heard: { key: string; delta: number } | null = null;
  private undoStack: Undo[] = [];
  private cam: Camera = { x: WORLD.width / 2, y: WORLD.height / 2, zoom: 1 };
  private dirty = true;
  private acc = 0;
  private last = 0;
  private messageTimer = 0;

  private readonly canvas = $<HTMLCanvasElement>('world');
  private readonly renderer = new Renderer(this.canvas, WORLD);
  private readonly scrub = $<HTMLInputElement>('scrub');

  start(): void {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.reducedMotion = reduced;
    if (reduced) this.speedIdx = 0;
    this.renderer.resize();
    this.cam.zoom = window.innerWidth < 700 ? this.renderer.coverZoom() : this.renderer.fitZoom();
    window.addEventListener('resize', () => {
      this.renderer.resize();
      this.dirty = true;
    });
    if (loadSettings().sound) this.sound.setEnabled(true);
    // A context created without a gesture starts suspended; any gesture wakes it.
    window.addEventListener('pointerdown', () => this.sound.wake());
    window.addEventListener('keydown', () => this.sound.wake());
    this.bindPointer();
    this.bindControls();
    window.addEventListener('keydown', (e) => this.onKey(e));
    this.setPlaying(!reduced);
    requestAnimationFrame((ts) => this.frame(ts));
  }

  // ---- loop -------------------------------------------------------------

  /** Simulation advances at a fixed rate in steps; frame timing only decides when we draw. */
  private frame(ts: number): void {
    const dt = this.last ? Math.min(0.25, (ts - this.last) / 1000) : 0;
    this.last = ts;
    if (this.playing) {
      this.acc += dt;
      const per = 1 / SPEEDS[this.speedIdx];
      let n = 0;
      while (this.acc >= per && n < MAX_STEPS_PER_FRAME && this.playing) {
        this.advance();
        this.acc -= per;
        n++;
      }
      if (n === MAX_STEPS_PER_FRAME) this.acc = 0;
    }
    this.trackFollowed();
    if (this.dirty) {
      this.draw();
      this.updateBand();
      this.dirty = false;
    }
    requestAnimationFrame((t) => this.frame(t));
  }

  private advance(): void {
    if (this.t >= this.history.limits.maxTime) {
      this.setPlaying(false);
      this.say('the end of this thread — branch from earlier to continue');
      return;
    }
    this.t++;
    this.history.reach(this.cur, this.t);
    if (this.cmp >= 0) this.history.reach(this.cmp, this.t);
    this.listen();
    this.dirty = true;
  }

  /** Turn the step that just happened into sound: how much changed, where, and whether threads split. */
  private listen(): void {
    if (!this.sound.on) return;
    const h = this.history;
    const before = h.stateAt(this.cur, this.t - 1);
    const now = h.stateAt(this.cur, this.t);
    let changes = 0;
    let sumX = 0;
    for (let i = 0; i < now.length; i++) {
      if (before[i] !== now[i]) {
        changes++;
        sumX += i % WORLD.width;
      }
    }
    const half = this.renderer.size.w / this.renderer.cellSize(this.cam) / 2;
    this.sound.activity(changes, changes ? panFor(sumX / changes + 0.5, this.cam.x, half) : 0);
    if (this.cmp < 0) {
      this.heard = null;
      return;
    }
    const key = `${this.cur}:${this.cmp}`;
    const delta = h.diff(this.cur, this.cmp, this.t).count;
    if (this.heard?.key === key) {
      if (this.heard.delta === 0 && delta > 0) this.sound.diverged();
      else if (this.heard.delta > 0 && delta === 0) this.sound.reconverged();
    }
    this.heard = { key, delta };
  }

  private toggleSound(): void {
    const on = !this.sound.on;
    this.sound.setEnabled(on);
    this.heard = null;
    saveSettings({ sound: on });
    this.say(on ? 'sound on' : 'sound off');
    this.dirty = true;
  }

  private draw(): void {
    const h = this.history;
    const th = h.threads[this.cur];
    const recent = [];
    for (let s = Math.max(0, this.t - 5); s <= this.t; s++) {
      const cells = th.interventions.get(s);
      if (cells) recent.push({ age: this.t - s, cells });
    }
    const prev2 = this.t >= 2 ? h.stateAt(this.cur, this.t - 2) : null;
    const prev1 = this.t >= 1 ? h.stateAt(this.cur, this.t - 1) : null;
    this.renderer.draw(
      {
        now: h.stateAt(this.cur, this.t),
        prev1,
        prev2,
        recent,
        diff: this.cmp >= 0 ? h.diff(this.cur, this.cmp, this.t) : null,
        boundary: h.boundaryAt(this.cur, this.t),
        selection: this.selection,
        ghost: this.mode === 'place' && this.clipboard && this.hover ? { ...this.hover, pattern: this.clipboard } : null,
        follow: this.follower ? { ...this.follower.at, coasting: this.follower.coasting } : null,
      },
      this.cam,
    );
  }

  // ---- actions ----------------------------------------------------------

  private setPlaying(on: boolean): void {
    this.playing = on;
    this.acc = 0;
    this.dirty = true;
  }

  private seek(t: number): void {
    this.setPlaying(false);
    this.t = Math.max(0, Math.min(t, this.history.threads[this.cur].maxT));
  }

  private intervene(cells: number[]): void {
    if (!cells.length) return;
    const t = this.t;
    const r = this.history.intervene(this.cur, t, cells);
    this.followFork(r);
    this.sound.cause();
    this.undoStack.push({ kind: 'cells', thread: r.thread, t, cells });
    this.dirty = true;
  }

  private followFork(r: { thread: number; forked: boolean }): void {
    if (!r.forked) return;
    this.cmp = this.cur;
    this.cur = r.thread;
    this.say(`new thread ${this.name(this.cur)} — compared with ${this.name(this.cmp)}`);
  }

  /**
   * Put a boundary around the selection (or re-mode the one in force), or with
   * 'open' remove it. Recorded at the current time like any other change.
   */
  private setBoundary(mode: BoundaryMode | 'open'): void {
    const active = this.history.boundaryAt(this.cur, this.t);
    const region = this.selection ?? active;
    if (!region) return this.say('choose a region first · S');
    const value: Boundary | null =
      mode === 'open' ? null : { x0: region.x0, y0: region.y0, x1: region.x1, y1: region.y1, mode };
    if (!value && !active) {
      this.selection = null;
      this.mode = 'touch';
      this.dirty = true;
      return;
    }
    const t = this.t;
    const r = this.history.bound(this.cur, t, value);
    this.followFork(r);
    this.sound.cause();
    this.undoStack.push({ kind: 'bound', thread: r.thread, t, previous: r.previous });
    this.selection = null;
    this.mode = 'touch';
    if (!r.forked) this.say(BOUNDARY_SAYS[mode]);
    this.dirty = true;
  }

  /** W: none → wall → wrap → open, for the selection or the boundary in force. */
  private cycleBoundary(): void {
    const active = this.history.boundaryAt(this.cur, this.t);
    const sameRegion =
      active && (!this.selection ||
        (this.selection.x0 === active.x0 && this.selection.y0 === active.y0 &&
         this.selection.x1 === active.x1 && this.selection.y1 === active.y1));
    const current = sameRegion && active ? active.mode : 'open';
    this.setBoundary(current === 'open' ? 'wall' : current === 'wall' ? 'wrap' : 'open');
  }

  private undo(): void {
    const u = this.undoStack.pop();
    if (!u) return;
    if (u.kind === 'cells') this.history.toggleAt(u.thread, u.t, u.cells);
    else this.history.setBoundaryEvent(u.thread, u.t, u.previous);
    this.cur = u.thread;
    if (this.cmp === this.cur) this.cmp = -1;
    this.t = Math.min(u.t, this.history.threads[u.thread].maxT);
    this.setPlaying(false);
    this.say('undone');
  }

  private branchNow(): void {
    if (!this.history.canFork) return this.say('six threads is the limit');
    const nb = this.history.fork(this.cur, this.t);
    this.cmp = this.cur;
    this.cur = nb;
    this.dirty = true;
  }

  private toggleCompare(): void {
    if (this.cmp >= 0) this.cmp = -1;
    else {
      const p = this.history.threads[this.cur].parent;
      this.cmp = p >= 0 ? p : this.history.threads.findIndex((_, i) => i !== this.cur);
    }
    this.dirty = true;
  }

  private selectThread(i: number): void {
    if (i === this.cur) return;
    if (i === this.cmp) this.cmp = this.cur;
    this.cur = i;
    this.t = Math.min(this.t, this.history.threads[i].maxT);
    this.dirty = true;
  }

  private setMode(m: Mode): void {
    this.mode = this.mode === m ? 'touch' : m;
    if (this.mode !== 'select') this.selection = this.mode === 'place' ? null : this.selection;
    this.dirty = true;
  }

  private copySelection(): void {
    const sel = this.selection;
    if (!sel) return this.say('choose a region first');
    const now = this.history.stateAt(this.cur, this.t);
    const w = sel.x1 - sel.x0 + 1;
    const h = sel.y1 - sel.y0 + 1;
    const cells = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) cells[j * w + k] = now[(sel.y0 + j) * WORLD.width + sel.x0 + k];
    this.clipboard = { w, h, cells };
    this.selection = null;
    this.mode = 'place';
    this.say('place the copy · esc to cancel');
    this.dirty = true;
  }

  /** A copy lands as an ordinary intervention: only the cells that differ are flipped. */
  private place(at: { x: number; y: number }): void {
    const p = this.clipboard;
    if (!p) return;
    const now = this.history.stateAt(this.cur, this.t);
    const flips: number[] = [];
    for (let j = 0; j < p.h; j++) {
      for (let k = 0; k < p.w; k++) {
        const i = ((at.y + j) % WORLD.height) * WORLD.width + ((at.x + k) % WORLD.width);
        if (now[i] !== p.cells[j * p.w + k]) flips.push(i);
      }
    }
    this.mode = 'touch';
    this.intervene(flips);
  }

  // ---- follow -----------------------------------------------------------

  /** Follow the structure under the selection, or under the pointer. */
  private startFollow(): void {
    const sel = this.selection;
    const near = sel
      ? { x: (sel.x0 + sel.x1 + 1) / 2, y: (sel.y0 + sel.y1 + 1) / 2 }
      : this.hover
        ? { x: this.hover.x + 0.5, y: this.hover.y + 0.5 }
        : null;
    if (!near) return this.say('point at something, then F');
    const radius = sel ? Math.max(PICK_RADIUS, (sel.x1 - sel.x0 + sel.y1 - sel.y0) / 4 + 1) : PICK_RADIUS;
    const r = locate(this.history.stateAt(this.cur, this.t), WORLD, near, radius);
    if (!r.found) return this.say(r.reason === 'merged' ? 'too large to follow' : 'nothing there to follow');
    this.follower = new Follower(r.at, WORLD);
    this.followedAt = { thread: this.cur, t: this.t };
    this.selection = null;
    this.mode = 'touch';
    this.say('following · drag or F to stop');
    this.dirty = true;
  }

  private stopFollow(message?: string): void {
    if (!this.follower) return;
    this.follower = null;
    this.followedAt = null;
    if (message) this.say(message);
    this.dirty = true;
  }

  /** Re-find the followed structure whenever the shown state changes, and steer the camera. */
  private trackFollowed(): void {
    const f = this.follower;
    const last = this.followedAt;
    if (!f || !last) return;
    if (last.thread !== this.cur || last.t !== this.t) {
      const steps = last.thread === this.cur ? this.t - last.t : 0;
      const r = f.update(this.history.stateAt(this.cur, this.t), steps);
      this.followedAt = { thread: this.cur, t: this.t };
      if (!r.found) {
        // "gone" only means nothing is near where it should be: it may have died, or
        // jumped across a wrap region's joined edge, which the tracker doesn't model.
        this.sound.lost();
        return this.stopFollow(r.reason === 'merged' ? 'lost it — it merged into something larger' : 'lost it');
      }
      this.dirty = true;
    }
    const dx = f.at.x - this.cam.x;
    const dy = f.at.y - this.cam.y;
    // Crossing the world's seam: cut rather than sweep the camera across the world.
    const snap = this.reducedMotion || Math.abs(dx) > WORLD.width / 3 || Math.abs(dy) > WORLD.height / 3;
    const k = snap ? 1 : 0.2;
    if (Math.abs(dx) > 0.01 || Math.abs(dy) > 0.01) {
      this.cam.x += dx * k;
      this.cam.y += dy * k;
      this.dirty = true;
    }
  }

  private resetAll(): void {
    this.stopFollow();
    this.history = new History(initialCells(), WORLD);
    this.cur = 0;
    this.cmp = -1;
    this.t = 0;
    this.undoStack = [];
    this.selection = null;
    this.mode = 'touch';
    this.setPlaying(false);
  }

  private keepNow(): void {
    const entry: KeptExperiment = {
      format: 1,
      modelVersion: MODEL.modelVersion,
      rule: MODEL.rule,
      seedId: MODEL.seedId,
      dims: MODEL.dims,
      savedAt: new Date().toISOString(),
      current: { thread: this.cur, t: this.t },
      threads: this.history.serialize(),
    };
    this.say(keep(entry) ? `kept · ${listKept().length} of ${MAX_KEPT}` : 'this browser won’t keep anything here');
    this.renderShelf();
  }

  private restore(e: KeptExperiment): void {
    const c = compatibility(e, MODEL);
    if (!c.ok) return this.say(c.reason);
    this.stopFollow();
    this.history = History.restore(initialCells(), WORLD, e.threads);
    this.cur = Math.min(e.current.thread, this.history.threads.length - 1);
    this.cmp = -1;
    this.t = Math.min(e.current.t, this.history.threads[this.cur].maxT);
    this.undoStack = [];
    this.setPlaying(false);
    $('shelf').hidden = true;
  }

  // ---- input ------------------------------------------------------------

  private bindPointer(): void {
    let down: { px: number; py: number; cell: { x: number; y: number } | null; cam: Camera; moved: boolean } | null = null;
    const local = (e: PointerEvent | WheelEvent) => {
      const r = this.canvas.getBoundingClientRect();
      return { px: e.clientX - r.left, py: e.clientY - r.top };
    };
    this.canvas.addEventListener('pointerdown', (e) => {
      const { px, py } = local(e);
      down = { px, py, cell: this.renderer.screenToCell(px, py, this.cam), cam: { ...this.cam }, moved: false };
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener('pointermove', (e) => {
      const { px, py } = local(e);
      const cell = this.renderer.screenToCell(px, py, this.cam);
      this.hover = cell;
      if (this.mode === 'place') this.dirty = true;
      if (!down) return;
      if (Math.hypot(px - down.px, py - down.py) > 4) down.moved = true;
      if (!down.moved) return;
      if (this.mode === 'select' && down.cell) {
        const c = this.clampCell(px, py);
        this.selection = {
          x0: Math.min(down.cell.x, c.x), y0: Math.min(down.cell.y, c.y),
          x1: Math.max(down.cell.x, c.x), y1: Math.max(down.cell.y, c.y),
        };
      } else {
        this.stopFollow('stopped following');
        const s = this.renderer.cellSize(this.cam);
        this.cam.x = down.cam.x - (px - down.px) / s;
        this.cam.y = down.cam.y - (py - down.py) / s;
      }
      this.dirty = true;
    });
    this.canvas.addEventListener('pointerup', () => {
      const d = down;
      down = null;
      if (!d || d.moved) return;
      if (this.mode === 'select') {
        this.selection = null;
        this.dirty = true;
        return;
      }
      if (!d.cell) return;
      if (this.mode === 'place') this.place(d.cell);
      else this.intervene([d.cell.y * WORLD.width + d.cell.x]);
    });
    this.canvas.addEventListener('pointerleave', () => {
      this.hover = null;
      if (this.mode === 'place') this.dirty = true;
    });
    this.canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const { px, py } = local(e);
        this.zoomAt(px, py, e.deltaY < 0 ? 1.15 : 1 / 1.15);
      },
      { passive: false },
    );
  }

  private clampCell(px: number, py: number): { x: number; y: number } {
    const s = this.renderer.cellSize(this.cam);
    const r = this.canvas.getBoundingClientRect();
    const x = Math.floor((px - r.width / 2) / s + this.cam.x);
    const y = Math.floor((py - r.height / 2) / s + this.cam.y);
    return { x: Math.max(0, Math.min(WORLD.width - 1, x)), y: Math.max(0, Math.min(WORLD.height - 1, y)) };
  }

  private zoomAt(px: number, py: number, factor: number): void {
    const r = this.canvas.getBoundingClientRect();
    const s0 = this.renderer.cellSize(this.cam);
    const wx = (px - r.width / 2) / s0 + this.cam.x;
    const wy = (py - r.height / 2) / s0 + this.cam.y;
    const fit = this.renderer.fitZoom();
    this.cam.zoom = Math.max(fit * 0.5, Math.min(Math.max(fit * 8, this.renderer.coverZoom() * 2), this.cam.zoom * factor));
    const s1 = this.renderer.cellSize(this.cam);
    this.cam.x = wx - (px - r.width / 2) / s1;
    this.cam.y = wy - (py - r.height / 2) / s1;
    this.dirty = true;
  }

  private onKey(e: KeyboardEvent): void {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement;
    const onControl = target.tagName === 'BUTTON' || target.tagName === 'INPUT' || target.tagName === 'AUDIO';
    if (onControl && (e.key === ' ' || e.key === 'Enter' || target.tagName === 'INPUT')) return;
    const help = $('help');
    const pan = 4 / this.cam.zoom;
    const actions: Record<string, () => void> = {
      ' ': () => this.setPlaying(!this.playing),
      '.': () => { this.setPlaying(false); this.advance(); },
      ',': () => this.seek(this.t - 1),
      ']': () => this.cycleSpeed(1),
      '[': () => this.cycleSpeed(-1),
      r: () => this.seek(0),
      b: () => this.branchNow(),
      c: () => this.toggleCompare(),
      s: () => this.setMode('select'),
      d: () => this.copySelection(),
      w: () => this.cycleBoundary(),
      f: () => (this.follower ? this.stopFollow('stopped following') : this.startFollow()),
      z: () => this.undo(),
      k: () => this.keepNow(),
      o: () => this.toggleShelf(),
      '?': () => { help.hidden = !help.hidden; },
      m: () => this.toggleSound(),
      '+': () => this.zoomCenter(1.25),
      '=': () => this.zoomCenter(1.25),
      '-': () => this.zoomCenter(0.8),
      ArrowLeft: () => { this.stopFollow('stopped following'); this.cam.x -= pan; },
      ArrowRight: () => { this.stopFollow('stopped following'); this.cam.x += pan; },
      ArrowUp: () => { this.stopFollow('stopped following'); this.cam.y -= pan; },
      ArrowDown: () => { this.stopFollow('stopped following'); this.cam.y += pan; },
      Escape: () => {
        help.hidden = true;
        $('shelf').hidden = true;
        this.mode = 'touch';
        this.selection = null;
      },
    };
    const run = actions[e.key] ?? actions[e.key.toLowerCase()];
    if (!run) return;
    e.preventDefault();
    run();
    this.dirty = true;
  }

  private zoomCenter(f: number): void {
    const r = this.canvas.getBoundingClientRect();
    this.zoomAt(r.width / 2, r.height / 2, f);
  }

  private cycleSpeed(dir: number): void {
    this.speedIdx = (this.speedIdx + dir + SPEEDS.length) % SPEEDS.length;
    this.dirty = true;
  }

  private toggleShelf(): void {
    const shelf = $('shelf');
    shelf.hidden = !shelf.hidden;
    if (!shelf.hidden) this.renderShelf();
  }

  // ---- controls ---------------------------------------------------------

  private bindControls(): void {
    const on = (id: string, fn: () => void) =>
      $(id).addEventListener('click', (e) => {
        fn();
        // A pointer click shouldn't leave focus behind, or Space would press the button again.
        if (e.detail > 0) (e.currentTarget as HTMLElement).blur();
        this.dirty = true;
      });
    on('btn-start', () => this.seek(0));
    on('btn-back', () => this.seek(this.t - 1));
    on('btn-play', () => this.setPlaying(!this.playing));
    on('btn-fwd', () => { this.setPlaying(false); this.advance(); });
    on('btn-speed', () => this.cycleSpeed(1));
    on('btn-select', () => this.setMode('select'));
    on('btn-copy', () => this.copySelection());
    on('btn-follow', () => this.startFollow());
    on('btn-wall', () => this.setBoundary('wall'));
    on('btn-wrap', () => this.setBoundary('wrap'));
    on('btn-open', () => this.setBoundary('open'));
    on('btn-branch', () => this.branchNow());
    on('btn-compare', () => this.toggleCompare());
    on('btn-undo', () => this.undo());
    on('btn-keep', () => this.keepNow());
    on('btn-kept', () => this.toggleShelf());
    on('btn-forget', () => this.resetAll());
    on('btn-help', () => { $('help').hidden = !$('help').hidden; });
    on('btn-sound', () => this.toggleSound());
    on('help-close', () => { $('help').hidden = true; });
    // The episode is served by the Deep Dive site, not by the dev server.
    const listen = $('listen-audio') as HTMLAudioElement;
    const noEpisode = () => { listen.hidden = true; $('listen-missing').hidden = false; };
    if (listen.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) noEpisode();
    listen.addEventListener('error', noEpisode);
    on('shelf-close', () => { $('shelf').hidden = true; });
    this.scrub.addEventListener('input', () => {
      this.seek(parseInt(this.scrub.value, 10) || 0);
      this.dirty = true;
    });
  }

  private name(i: number): string {
    return this.history.threads[i]?.name ?? '';
  }

  private say(text: string): void {
    const el = $('message');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this.messageTimer);
    this.messageTimer = window.setTimeout(() => el.classList.remove('show'), 3200);
  }

  private updateBand(): void {
    const h = this.history;
    const maxAll = Math.max(...h.threads.map((t) => t.maxT));
    const T = Math.ceil(Math.max(240, maxAll) * 1.08);
    const pct = (v: number) => `${Math.min(100, (v / T) * 100)}%`;
    const rowTop = (i: number) => 8 + i * 15;

    const threads = $('threads');
    threads.replaceChildren();
    h.threads.forEach((th, i) => {
      const isCur = i === this.cur;
      const isCmp = i === this.cmp;
      const top = rowTop(i);
      const btn = document.createElement('button');
      btn.className = 'thread-hit';
      btn.style.top = `${top - 7}px`;
      btn.setAttribute('aria-label', `Thread ${th.name}${isCur ? ', current' : ''}${isCmp ? ', compared' : ''}`);
      btn.addEventListener('click', () => this.selectThread(i));
      threads.append(btn);
      if (th.parent >= 0) {
        const pt = rowTop(th.parent);
        const conn = this.el('thread-conn', { left: pct(th.forkT), top: `${Math.min(top, pt)}px`, height: `${Math.abs(top - pt)}px` });
        threads.append(conn);
      }
      const kind = isCur ? 'cur' : isCmp ? 'cmp' : '';
      threads.append(this.el(`thread-line ${kind}`, { left: pct(th.forkT), width: `calc(${pct(th.maxT)} - ${pct(th.forkT)} + 1px)`, top: `${top}px` }));
      let shown = 0;
      for (const k of th.interventions.keys()) {
        if (i > 0 && k < th.forkT) continue;
        if (shown++ > 80) break;
        threads.append(this.el('thread-iv', { left: pct(k), top: `${top - 3}px` }));
      }
      for (const k of th.boundaries.keys()) {
        if (i > 0 && k < th.forkT) continue;
        threads.append(this.el('thread-bd', { left: pct(k), top: `${top - 4}px` }));
      }
      const label = this.el(`thread-label ${kind}`, { left: `calc(${pct(th.maxT)} + 8px)`, top: `${top - 7}px` });
      label.textContent = th.name;
      threads.append(label);
    });
    threads.append(this.el('thread-now', { left: pct(this.t), top: `${rowTop(this.cur) - 5}px` }));

    this.scrub.max = String(T);
    this.scrub.value = String(this.t);

    const diff = this.cmp >= 0 ? h.diff(this.cur, this.cmp, this.t) : null;
    $('readout-t').textContent = `t ${String(this.t).padStart(4, '0')}`;
    $('readout-thread').textContent = `thread ${this.name(this.cur)}`;
    $('readout-diff').textContent = diff ? `vs ${this.name(this.cmp)} · Δ ${diff.count} cells` : '';
    const bound = h.boundaryAt(this.cur, this.t);
    $('readout-mode').textContent =
      this.mode === 'select' ? 'drag to choose a region'
      : this.mode === 'place' ? 'click to place the copy'
      : [
          this.follower ? (this.follower.coasting ? 'following · estimated' : 'following') : '',
          bound ? `${bound.mode} ${bound.x1 - bound.x0 + 1}×${bound.y1 - bound.y0 + 1}` : '',
        ].filter(Boolean).join(' · ');

    $('btn-play').setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    $('icon-pause').toggleAttribute('hidden', !this.playing);
    $('icon-play').toggleAttribute('hidden', this.playing);
    $('btn-speed').textContent = `${SPEEDS[this.speedIdx]} / s`;
    $('btn-sound').setAttribute('aria-pressed', String(this.sound.on));
    $('btn-sound').setAttribute('aria-label', this.sound.on ? 'Sound on' : 'Sound off');
    $('icon-sound-on').toggleAttribute('hidden', !this.sound.on);
    $('icon-sound-off').toggleAttribute('hidden', this.sound.on);
    $('btn-select').setAttribute('aria-pressed', String(this.mode === 'select'));
    ($('btn-copy') as HTMLButtonElement).disabled = !this.selection;
    this.placeRegionTools(bound);
    ($('btn-follow') as HTMLButtonElement).disabled = !this.selection;
    const canBound = !!(this.selection || bound);
    for (const m of ['wall', 'wrap', 'open'] as const) {
      const b = $(`btn-${m}`) as HTMLButtonElement;
      b.disabled = !canBound;
      b.setAttribute('aria-checked', String(!this.selection && (bound ? bound.mode === m : m === 'open')));
    }
    ($('btn-branch') as HTMLButtonElement).disabled = !h.canFork;
    ($('btn-compare') as HTMLButtonElement).disabled = h.threads.length < 2;
    $('btn-compare').setAttribute('aria-pressed', String(this.cmp >= 0));
    ($('btn-undo') as HTMLButtonElement).disabled = !this.undoStack.length;
  }

  /**
   * The region chip sits under the selection, or under the boundary in force while
   * paused (it stays out of the way of a running world); above it if there's no room.
   */
  private placeRegionTools(bound: Boundary | null): void {
    const chip = $('region-tools');
    const rect = this.selection ?? bound;
    const show = this.mode !== 'place' && (!!this.selection || (!!bound && !this.playing && this.mode === 'touch'));
    chip.hidden = !show;
    if (!show || !rect) return;
    const { w, h } = this.renderer.size;
    const tl = this.renderer.cellToScreen(rect.x0, rect.y0, this.cam);
    const br = this.renderer.cellToScreen(rect.x1 + 1, rect.y1 + 1, this.cam);
    const cw = chip.offsetWidth || 300;
    const ch = chip.offsetHeight || 48;
    let top = br.y + 10;
    if (top + ch > h - 8) top = tl.y - ch - 28;
    chip.style.left = `${Math.max(8, Math.min(w - cw - 8, tl.x))}px`;
    chip.style.top = `${Math.max(8, Math.min(h - ch - 8, top))}px`;
  }

  private renderShelf(): void {
    const list = $('shelf-list');
    list.replaceChildren();
    const kept = listKept();
    $('shelf-count').textContent = `kept on this device · ${kept.length} of ${MAX_KEPT}`;
    if (!kept.length) {
      const empty = document.createElement('p');
      empty.className = 'shelf-empty';
      empty.textContent = 'nothing kept yet';
      list.append(empty);
    }
    for (const e of kept) {
      const item = document.createElement('div');
      item.className = 'shelf-item';
      const c = compatibility(e, MODEL);
      const title = document.createElement('div');
      title.className = 'shelf-title';
      title.textContent = new Date(e.savedAt).toLocaleString();
      const meta = document.createElement('div');
      meta.className = 'shelf-meta';
      meta.textContent = c.ok
        ? `${e.seedId} · t ${e.current.t} · ${e.threads.length} thread${e.threads.length === 1 ? '' : 's'}`
        : c.reason;
      const btn = document.createElement('button');
      btn.className = 'pill';
      btn.textContent = 'return to it';
      btn.disabled = !c.ok;
      btn.addEventListener('click', () => {
        this.restore(e);
        this.dirty = true;
      });
      item.append(title, meta, btn);
      list.append(item);
    }
  }

  private el(className: string, style: Record<string, string>): HTMLDivElement {
    const d = document.createElement('div');
    d.className = className;
    Object.assign(d.style, style);
    return d;
  }
}
