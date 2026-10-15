import type { Diff } from '../history/history';
import type { Boundary, Cells, Dims } from '../sim/rules';

/**
 * Draws a frame. Reads simulation state, never writes it: halos, trails and
 * markers are presentation only.
 */

export interface Camera {
  /** World cell at the centre of the screen. */
  x: number;
  y: number;
  zoom: number;
}

export interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface Pattern {
  w: number;
  h: number;
  cells: Uint8Array;
}

export interface Frame {
  now: Cells;
  prev1: Cells | null;
  prev2: Cells | null;
  /** Interventions on this thread in the last few steps, newest last. */
  recent: Array<{ age: number; cells: readonly number[] }>;
  diff: Diff | null;
  /** The boundary in force: it shapes the next step. */
  boundary: Boundary | null;
  selection: Rect | null;
  ghost: { x: number; y: number; pattern: Pattern } | null;
  /** The structure the camera follows; `coasting` when its position is an estimate. */
  follow: { x: number; y: number; radius: number; coasting: boolean } | null;
}

const BASE_CELL = 12;
const C = {
  void: '#050608',
  lattice: '#1C252D',
  live: '#E8F1F4',
  halo: 'rgba(159,216,224,0.09)',
  cyan: '#9FD8E0',
  memory: '74,106,138',
  cause: '224,164,88',
};

export class Renderer {
  private readonly g: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;

  constructor(private readonly canvas: HTMLCanvasElement, private readonly dims: Dims) {
    this.g = canvas.getContext('2d')!;
  }

  resize(): void {
    const r = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** Zoom at which the whole world fits the canvas. */
  fitZoom(): number {
    return Math.min(this.w / (this.dims.width * BASE_CELL), this.h / (this.dims.height * BASE_CELL));
  }

  /** Zoom at which the world fills the canvas, cropping one axis. */
  coverZoom(): number {
    return Math.max(this.w / (this.dims.width * BASE_CELL), this.h / (this.dims.height * BASE_CELL));
  }

  screenToCell(px: number, py: number, cam: Camera): { x: number; y: number } | null {
    const s = BASE_CELL * cam.zoom;
    const x = Math.floor((px - this.w / 2) / s + cam.x);
    const y = Math.floor((py - this.h / 2) / s + cam.y);
    if (x < 0 || y < 0 || x >= this.dims.width || y >= this.dims.height) return null;
    return { x, y };
  }

  /** Top-left corner of a cell, in canvas pixels. */
  cellToScreen(x: number, y: number, cam: Camera): { x: number; y: number } {
    const s = BASE_CELL * cam.zoom;
    return { x: this.w / 2 + (x - cam.x) * s, y: this.h / 2 + (y - cam.y) * s };
  }

  get size(): { w: number; h: number } {
    return { w: this.w, h: this.h };
  }

  cellSize(cam: Camera): number {
    return BASE_CELL * cam.zoom;
  }

  draw(f: Frame, cam: Camera): void {
    const { g, dims } = this;
    const W = dims.width;
    const s = BASE_CELL * cam.zoom;
    const ox = this.w / 2 - cam.x * s;
    const oy = this.h / 2 - cam.y * s;
    const cx = (i: number) => ox + ((i % W) + 0.5) * s;
    const cy = (i: number) => oy + (Math.floor(i / W) + 0.5) * s;
    const r = (v: number) => Math.max(0.6, v * cam.zoom);

    g.fillStyle = C.void;
    g.fillRect(0, 0, this.w, this.h);

    if (s >= 5) {
      g.fillStyle = C.lattice;
      for (let y = 0; y < dims.height; y++) {
        for (let x = 0; x < W; x++) g.fillRect(ox + (x + 0.5) * s - 0.5, oy + (y + 0.5) * s - 0.5, 1, 1);
      }
    } else {
      g.strokeStyle = C.lattice;
      g.strokeRect(ox, oy, W * s, dims.height * s);
    }

    const dots = (src: Cells, keep: (i: number) => boolean, radius: number, style: string) => {
      g.fillStyle = style;
      g.beginPath();
      for (let i = 0; i < src.length; i++) {
        if (!keep(i)) continue;
        const x = cx(i), y = cy(i);
        g.moveTo(x + radius, y);
        g.arc(x, y, radius, 0, Math.PI * 2);
      }
      g.fill();
    };

    if (f.prev2) dots(f.prev2, (i) => f.prev2![i] === 1 && f.now[i] === 0, r(2), `rgba(${C.memory},0.28)`);
    if (f.prev1) dots(f.prev1, (i) => f.prev1![i] === 1 && f.now[i] === 0, r(2), `rgba(${C.memory},0.6)`);

    const d = f.diff;
    if (d && d.box) {
      const [x0, y0, x1, y1] = d.box;
      const bx = ox + x0 * s - 4, by = oy + y0 * s - 4;
      const bw = (x1 - x0 + 1) * s + 8, bh = (y1 - y0 + 1) * s + 8;
      g.save();
      g.beginPath();
      g.rect(bx, by, bw, bh);
      g.clip();
      g.strokeStyle = `rgba(${C.cause},0.22)`;
      g.lineWidth = 1;
      g.beginPath();
      for (let k = -bh; k < bw; k += 8) {
        g.moveTo(bx + k, by + bh);
        g.lineTo(bx + k + bh, by);
      }
      g.stroke();
      g.restore();
      g.strokeStyle = `rgb(${C.cause})`;
      g.strokeRect(bx + 0.5, by + 0.5, bw, bh);
      g.strokeStyle = `rgba(${C.cause},0.9)`;
      for (const i of d.onlyB) {
        g.beginPath();
        g.arc(cx(i), cy(i), r(4), 0, Math.PI * 2);
        g.stroke();
      }
      const half = r(5.5);
      for (const i of d.onlyA) g.strokeRect(cx(i) - half, cy(i) - half, half * 2, half * 2);
    }

    dots(f.now, (i) => f.now[i] === 1, r(8), C.halo);
    dots(f.now, (i) => f.now[i] === 1, r(2.6), C.live);

    for (const { age, cells } of f.recent) {
      const a = 1 - age / 6;
      for (const i of cells) {
        g.fillStyle = `rgba(${C.cause},${0.14 * a})`;
        g.beginPath();
        g.arc(cx(i), cy(i), r(9), 0, Math.PI * 2);
        g.fill();
        g.fillStyle = `rgba(${C.cause},${a})`;
        const q = r(3);
        g.fillRect(cx(i) - q, cy(i) - q, q * 2, q * 2);
      }
    }

    if (f.boundary) {
      const { x0, y0, x1, y1, mode } = f.boundary;
      const bx = ox + x0 * s, by = oy + y0 * s, bw = (x1 - x0 + 1) * s, bh = (y1 - y0 + 1) * s;
      g.fillStyle = 'rgba(5,6,8,0.45)';
      g.beginPath();
      g.rect(0, 0, this.w, this.h);
      g.rect(bx, by, bw, bh);
      g.fill('evenodd');
      if (mode === 'wall') {
        g.strokeStyle = C.live;
        g.lineWidth = 2;
        g.strokeRect(bx, by, bw, bh);
      } else {
        // Edges that join: a dashed frame with paired ticks on opposite sides.
        g.strokeStyle = C.cyan;
        g.lineWidth = 1;
        g.setLineDash([6, 4]);
        g.strokeRect(bx + 0.5, by + 0.5, bw, bh);
        g.setLineDash([]);
        const t = 7;
        g.beginPath();
        for (const [x, y, dx, dy] of [
          [bx + bw / 2, by, 0, t], [bx + bw / 2, by + bh, 0, -t],
          [bx, by + bh / 2, t, 0], [bx + bw, by + bh / 2, -t, 0],
        ]) {
          g.moveTo(x - dy / 2, y - dx / 2);
          g.lineTo(x + dx, y + dy);
          g.lineTo(x + dy / 2, y + dx / 2);
        }
        g.stroke();
      }
      g.lineWidth = 1;
      g.fillStyle = mode === 'wall' ? C.live : C.cyan;
      g.font = '11px "IBM Plex Mono", ui-monospace, monospace';
      g.textBaseline = 'bottom';
      g.fillText(mode === 'wall' ? 'wall' : 'wrap · edges join', bx, by - 6);
    }

    if (f.selection) {
      const { x0, y0, x1, y1 } = f.selection;
      const sx = ox + x0 * s, sy = oy + y0 * s, sw = (x1 - x0 + 1) * s, sh = (y1 - y0 + 1) * s;
      g.fillStyle = 'rgba(5,6,8,0.6)';
      g.beginPath();
      g.rect(0, 0, this.w, this.h);
      g.rect(sx, sy, sw, sh);
      g.fill('evenodd');
      g.strokeStyle = 'rgba(232,241,244,0.75)';
      g.lineWidth = 1;
      g.strokeRect(sx + 0.5, sy + 0.5, sw, sh);
    }

    if (f.follow) {
      const { x, y, radius, coasting } = f.follow;
      const fx = ox + x * s, fy = oy + y * s;
      const fr = (radius + 1.8) * s;
      g.strokeStyle = 'rgba(159,216,224,0.7)';
      g.lineWidth = 1;
      if (coasting) g.setLineDash([3, 4]);
      g.beginPath();
      g.arc(fx, fy, fr, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
    }

    if (f.ghost) {
      const { x, y, pattern: p } = f.ghost;
      const gx = ox + x * s, gy = oy + y * s;
      g.fillStyle = 'rgba(159,216,224,0.05)';
      g.fillRect(gx, gy, p.w * s, p.h * s);
      g.setLineDash([4, 4]);
      g.strokeStyle = C.cyan;
      g.strokeRect(gx + 0.5, gy + 0.5, p.w * s, p.h * s);
      g.setLineDash([]);
      g.beginPath();
      for (let j = 0; j < p.h; j++) {
        for (let k = 0; k < p.w; k++) {
          if (!p.cells[j * p.w + k]) continue;
          const px = gx + (k + 0.5) * s, py = gy + (j + 0.5) * s;
          g.moveTo(px + r(2.6), py);
          g.arc(px, py, r(2.6), 0, Math.PI * 2);
        }
      }
      g.stroke();
    }
  }
}
