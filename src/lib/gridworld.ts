// A small stochastic gridworld solved by value iteration: the model behind the home page exhibit.
// The same code runs at build time (the exhibit is drawn whole without JavaScript) and in the
// browser (the discount slider, the wave of values spreading from the goals, new random mazes).
//
// Cells: "." floor, "#" wall, "S" start, "G" big goal (+1), "g" small goal (+SMALL), "X" pit.
// Entering a goal or a pit ends the episode; a pit pays nothing, so falling in only costs the
// future. A move goes where it was meant with probability 1 - SLIP and slips to either side with
// probability SLIP / 2; a move into a wall or off the grid leaves the agent where it is.
//
// The discount decides the trade-offs: an impatient agent (low gamma) grabs the small prize next
// to it or gambles on a short corridor along the pits; a patient one walks the long, safe way to
// the big prize.

export const W = 12;
export const H = 7;
export const SLIP = 0.1;
export const SMALL = 0.15;
export type Cell = "." | "#" | "S" | "G" | "g" | "X";

/** The default maze. Sliding the discount from 0.5 up, the agent first grabs the small prize, then
 *  gambles on the corridor along the pits (from about 0.72), then walks round (from about 0.90). */
export const MAP = [
  "..g.........",
  "..##....##..",
  "............",
  "............",
  ".##########.",
  "S..........G",
  "XXXXXXXXXXXX",
];

const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const; // up, right, down, left
export const isTerminal = (c: Cell) => c === "G" || c === "g" || c === "X";


export interface World {
  map: string[];
  cells: Cell[];
  start: number;
  /** The small prize's reward. */
  small: number;
  /** Where action d leads from cell i: next[i * 4 + d]. */
  next: Int16Array;
}

export function makeWorld(map: string[], small = SMALL): World {
  const cells = map.join("").split("") as Cell[];
  const next = new Int16Array(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const x = i % W, y = Math.floor(i / W);
    for (let d = 0; d < 4; d++) {
      const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
      const blocked = nx < 0 || ny < 0 || nx >= W || ny >= H || cells[ny * W + nx] === "#";
      next[i * 4 + d] = blocked ? i : ny * W + nx;
    }
  }
  return { map, cells, start: cells.indexOf("S"), small, next };
}

export const DEFAULT_WORLD = makeWorld(MAP);

function q(w: World, v: Float64Array, i: number, d: number, gamma: number): number {
  let s = 0;
  for (const [dd, p] of [[d, 1 - SLIP], [(d + 1) % 4, SLIP / 2], [(d + 3) % 4, SLIP / 2]] as const) {
    const j = w.next[i * 4 + dd], c = w.cells[j];
    s += p * ((c === "G" ? 1 : c === "g" ? w.small : 0) + (isTerminal(c) ? 0 : gamma * v[j]));
  }
  return s;
}

export interface Solution {
  /** The values after every sweep, the first all zeros; the last is converged. Only the final
   *  values when solved without keeping the sweeps. */
  sweeps: Float64Array[];
  /** Greedy action per cell (0 up, 1 right, 2 down, 3 left), -1 on walls and terminals. */
  policy: Int8Array;
  /** The greedy route from the start, as cell indices, until a terminal or a repeat. */
  route: number[];
}

export function solve(w: World, gamma: number, { tol = 1e-12, maxSweeps = 600, keep = true } = {}): Solution {
  const n = W * H;
  let v = new Float64Array(n);
  const sweeps = [v];
  for (let k = 0; k < maxSweeps; k++) {
    const next = new Float64Array(n);
    let delta = 0;
    for (let i = 0; i < n; i++) {
      const c = w.cells[i];
      if (c === "#" || isTerminal(c)) continue;
      let best = -Infinity;
      for (let d = 0; d < 4; d++) best = Math.max(best, q(w, v, i, d, gamma));
      next[i] = best;
      delta = Math.max(delta, Math.abs(best - v[i]));
    }
    v = next;
    if (keep) sweeps.push(v);
    else sweeps[0] = v;
    if (delta < tol) break;
  }
  const policy = new Int8Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = w.cells[i];
    if (c === "#" || isTerminal(c)) continue;
    let best = -Infinity;
    for (let d = 0; d < 4; d++) {
      const val = q(w, v, i, d, gamma);
      if (val > best + 1e-15) { best = val; policy[i] = d; }
    }
  }
  const route = [w.start];
  const seen = new Set(route);
  let i = w.start;
  while (!isTerminal(w.cells[i]) && policy[i] >= 0) {
    i = w.next[i * 4 + policy[i]];
    if (seen.has(i)) break;
    seen.add(i);
    route.push(i);
  }
  return { sweeps, policy, route };
}

export interface Summary {
  steps: number;
  /** The cell the route ends on: a goal, or something else if the greedy route loops. */
  end: Cell;
  /** Steps on the route where slipping sideways drops the agent into a pit. */
  risk: number;
}

export function summarize(w: World, sol: Solution): Summary {
  const { route, policy } = sol;
  let risk = 0;
  for (const i of route) {
    const d = policy[i];
    if (d < 0) continue;
    if (w.cells[w.next[i * 4 + (d + 1) % 4]] === "X" || w.cells[w.next[i * 4 + (d + 3) % 4]] === "X") risk++;
  }
  return { steps: route.length - 1, end: w.cells[route[route.length - 1]], risk };
}

/** The route in a few words, for the readout and the exhibit's label. */
export function describe(s: Summary, small = SMALL): string {
  if (s.end === "g") return `settles for the nearby +${small}`;
  if (s.end !== "G") return "wanders without a plan";
  return s.risk === 0 ? "keeps clear of the pits" : `${s.risk} ${s.risk === 1 ? "step" : "steps"} one slip from a pit`;
}
// ---------------------------------------------------------------------------------------------
// Random mazes

/** A small seeded generator (mulberry32), so a maze can be rebuilt from its seed. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomMap(rand: () => number): string[] | null {
  const g: Cell[][] = Array.from({ length: H }, () => Array<Cell>(W).fill("."));
  const int = (a: number, b: number) => a + Math.floor(rand() * (b - a + 1));
  const sy = int(0, H - 1), gy = int(0, H - 1);
  const free = (x: number, y: number) => !(x === 0 && y === sy) && !(x === W - 1 && y === gy);
  // Straight runs of walls and of pits: corridors and cliffs, rather than noise.
  const runs = (kind: Cell, count: number, min: number, max: number) => {
    for (let k = 0; k < count; k++) {
      const horizontal = rand() < 0.6, len = int(min, max);
      const x0 = int(horizontal ? 1 : 1, horizontal ? W - 1 - len : W - 2), y0 = int(0, horizontal ? H - 1 : H - len);
      for (let t = 0; t < len; t++) {
        const x = horizontal ? x0 + t : x0, y = horizontal ? y0 : y0 + t;
        if (x >= 0 && x < W && y >= 0 && y < H && free(x, y)) g[y][x] = kind;
      }
    }
  };
  runs("#", int(2, 4), 3, 7);
  runs("X", int(2, 3), 3, 8);
  g[sy][0] = "S";
  g[gy][W - 1] = "G";
  // The small prize, a few steps from the start, on open floor.
  const spots: [number, number][] = [];
  for (let y = 0; y < H; y++) for (let x = 1; x < 6; x++) {
    const dist = x + Math.abs(y - sy);
    if (g[y][x] === "." && dist >= 3 && dist <= 5) spots.push([x, y]);
  }
  if (!spots.length) return null;
  const [px, py] = spots[int(0, spots.length - 1)];
  g[py][px] = "g";
  return g.map((r) => r.join(""));
}

/** How many genuinely different routes the discount produces, from impatient to patient. */
/** Stops counting once it reaches `enough`. */
export function variety(w: World, enough = Infinity): number {
  const kinds = new Set<string>();
  for (const gamma of [0.5, 0.6, 0.7, 0.8, 0.85, 0.9, 0.95, 0.99]) {
    // A rough solve is enough to tell routes apart; the exhibit shows a full one.
    const sol = solve(w, gamma, { tol: 1e-7, maxSweeps: 150, keep: false });
    const s = summarize(w, sol);
    if (s.end !== "G" && s.end !== "g") return 0; // a greedy route that loops: a dull maze
    kinds.add(s.end === "g" ? "g" : `G|${s.steps}|${s.risk}`);
    if (kinds.size >= enough) break;
  }
  return kinds.size;
}

/** A random maze in which the discount matters: at least three different routes. */
export function randomWorld(seed: number, tries = 80): World {
  const rand = rng(seed);
  let best: World | null = null, bestScore = 0;
  for (let t = 0; t < tries; t++) {
    const map = randomMap(rand);
    if (!map) continue;
    const w = makeWorld(map);
    const score = variety(w, 3);
    if (score >= 3) return w;
    if (score > bestScore) { best = w; bestScore = score; }
  }
  return best ?? DEFAULT_WORLD;
}

// ---------------------------------------------------------------------------------------------
// Drawing, shared by the build and the browser

/** Fill opacity for a value: squared, so the gradient from the start to the goal reads. */
export function shade(x: number, vmax: number): number {
  return x <= 0 || vmax <= 0 ? 0 : 0.05 + 0.9 * Math.pow(x / vmax, 2);
}

/** Arrow from the centre of a cell towards its action, as an SVG path (cell = 1). */
export function arrowPath(i: number, d: number): string {
  const cx = (i % W) + 0.5, cy = Math.floor(i / W) + 0.5;
  const [dx, dy] = DIRS[d];
  const r = 0.24, s = 0.14;
  const x1 = cx - dx * r, y1 = cy - dy * r, x2 = cx + dx * r, y2 = cy + dy * r;
  const f = (n: number) => n.toFixed(3);
  return `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}M${f(x2 - dx * s - dy * s)} ${f(y2 - dy * s + dx * s)}L${f(x2)} ${f(y2)}L${f(x2 - dx * s + dy * s)} ${f(y2 - dy * s - dx * s)}`;
}

export const routePoints = (route: number[]) => route.map((i) => `${(i % W) + 0.5},${Math.floor(i / W) + 0.5}`).join(" ");

/** The inside of the exhibit's SVG for a maze and its solution. */
export function svgInner(w: World, sol: Solution): string {
  const v = sol.sweeps[sol.sweeps.length - 1];
  const vmax = Math.max(...v);
  const out: string[] = ['<g class="vi-cells">'];
  const marks: string[] = [];
  w.cells.forEach((c, i) => {
    const x = i % W, y = Math.floor(i / W);
    const box = `x="${x + 0.06}" y="${y + 0.06}" width="0.88" height="0.88"`;
    if (c === "#") out.push(`<rect class="vi-wall" x="${x}" y="${y}" width="1" height="1"/>`);
    else if (c === "X") out.push(`<rect class="vi-pit" ${box}/>`);
    else if (c === "G" || c === "g") {
      out.push(`<rect class="vi-goal${c === "g" ? " vi-goal--small" : ""}" ${box}/>`);
      marks.push(c === "G"
        ? `<text class="vi-mark" x="${x + 0.5}" y="${y + 0.67}">+1</text>`
        : `<text class="vi-mark vi-mark--small" x="${x + 0.5}" y="${y + 0.63}">+${String(w.small).replace(/^0/, "")}</text>`);
    } else out.push(`<rect class="vi-cell" data-i="${i}" ${box} fill-opacity="${shade(v[i], vmax).toFixed(3)}"/>`);
  });
  out.push('</g><g class="vi-arrows">');
  w.cells.forEach((c, i) => {
    if (c !== "#" && !isTerminal(c) && sol.policy[i] >= 0) out.push(`<path data-i="${i}" d="${arrowPath(i, sol.policy[i])}"/>`);
  });
  out.push(`</g><polyline class="vi-route" points="${routePoints(sol.route)}"/>`);
  out.push(`<circle class="vi-start" cx="${(w.start % W) + 0.5}" cy="${Math.floor(w.start / W) + 0.5}" r="0.22"/>`);
  out.push(...marks);
  return out.join("");
}
