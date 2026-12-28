// A small stochastic gridworld solved by value iteration: the model behind the home page exhibit.
// The same code runs at build time (the exhibit is drawn whole without JavaScript) and in the
// browser (the discount slider and the wave of values spreading from the goal).
//
// Cells: "." floor, "#" wall, "S" start, "G" goal (reward 1), "X" pit. Entering G or X ends the
// episode; a pit pays nothing, so falling in only costs the future. A move goes where it was
// meant with probability 1 - SLIP and slips to either side with probability SLIP / 2; a move
// into a wall or off the grid leaves the agent where it is.
//
// The corridor S..G runs along the pits: short, but each step risks a fall. The safe way climbs
// round the wall. Which one the greedy policy takes depends on the discount: an impatient agent
// (low gamma) gambles on the corridor, a patient one (high gamma) walks round.

export const MAP = [
  "............",
  "..##....##..",
  "............",
  "............",
  ".##########.",
  "S..........G",
  "XXXXXXXXXXXX",
];

export const W = MAP[0].length;
export const H = MAP.length;
export const SLIP = 0.1;
export type Cell = "." | "#" | "S" | "G" | "X";

const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const; // up, right, down, left
const at = (x: number, y: number): Cell => MAP[y][x] as Cell;
export const cellAt = (i: number): Cell => at(i % W, Math.floor(i / W));
export const isTerminal = (c: Cell) => c === "G" || c === "X";
const reward = (c: Cell) => (c === "G" ? 1 : 0);
export const START = MAP.join("").indexOf("S");

function step(i: number, d: number): number {
  const x = i % W, y = Math.floor(i / W);
  const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
  if (nx < 0 || ny < 0 || nx >= W || ny >= H || at(nx, ny) === "#") return i;
  return ny * W + nx;
}

// Outcomes of each action from each cell: [next cell, probability].
const outcomes: [number, number][][][] = Array.from({ length: W * H }, (_, i) =>
  DIRS.map((_, d) => [
    [step(i, d), 1 - SLIP],
    [step(i, (d + 1) % 4), SLIP / 2],
    [step(i, (d + 3) % 4), SLIP / 2],
  ] as [number, number][]),
);

function q(v: Float64Array, i: number, d: number, gamma: number): number {
  let s = 0;
  for (const [j, p] of outcomes[i][d]) {
    const c = cellAt(j);
    s += p * (reward(c) + (isTerminal(c) ? 0 : gamma * v[j]));
  }
  return s;
}

export interface Solution {
  /** The values after every sweep, the first all zeros; the last is converged. */
  sweeps: Float64Array[];
  /** Greedy action per cell (0 up, 1 right, 2 down, 3 left), -1 on walls and terminals. */
  policy: Int8Array;
  /** The greedy route from the start, as cell indices, until a terminal or a repeat. */
  route: number[];
}

export function solve(gamma: number, tol = 1e-9, maxSweeps = 600): Solution {
  const n = W * H;
  let v = new Float64Array(n);
  const sweeps = [v];
  for (let k = 0; k < maxSweeps; k++) {
    const next = new Float64Array(n);
    let delta = 0;
    for (let i = 0; i < n; i++) {
      const c = cellAt(i);
      if (c === "#" || isTerminal(c)) continue;
      let best = -Infinity;
      for (let d = 0; d < 4; d++) best = Math.max(best, q(v, i, d, gamma));
      next[i] = best;
      delta = Math.max(delta, Math.abs(best - v[i]));
    }
    v = next;
    sweeps.push(v);
    if (delta < tol) break;
  }
  const policy = new Int8Array(n).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = cellAt(i);
    if (c === "#" || isTerminal(c)) continue;
    let best = -Infinity;
    for (let d = 0; d < 4; d++) {
      const val = q(v, i, d, gamma);
      if (val > best + 1e-12) { best = val; policy[i] = d; }
    }
  }
  const route = [START];
  const seen = new Set(route);
  let i = START;
  while (!isTerminal(cellAt(i)) && policy[i] >= 0) {
    i = step(i, policy[i]);
    if (seen.has(i)) break;
    seen.add(i);
    route.push(i);
  }
  return { sweeps, policy, route };
}

/** Fill opacity for a value: squared, so the gradient from the start to the goal reads. */
export function shade(x: number, vmax: number): number {
  return x <= 0 || vmax <= 0 ? 0 : 0.05 + 0.9 * Math.pow(x / vmax, 2);
}

/** Arrow from the centre of a cell towards its action, in grid units (cell = 1). */
export function arrow(i: number, d: number) {
  const cx = (i % W) + 0.5, cy = Math.floor(i / W) + 0.5;
  const [dx, dy] = DIRS[d];
  const r = 0.24;
  return { x1: cx - dx * r, y1: cy - dy * r, x2: cx + dx * r, y2: cy + dy * r };
}

/** Number of route cells that sit next to a pit: the corridor is the risky way. */
export function routeRisk(route: number[]): number {
  let near = 0;
  for (const i of route) {
    for (let d = 0; d < 4; d++) {
      const j = step(i, d);
      if (j !== i && cellAt(j) === "X") { near++; break; }
    }
  }
  return near;
}
