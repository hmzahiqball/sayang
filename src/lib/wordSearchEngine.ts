export interface GridCoord {
  row: number;
  col: number;
}

export interface PlacedWord {
  word: string;
  cells: GridCoord[];
  direction: [dr: number, dc: number];
}

export interface GeneratedWordSearch {
  seed: number;
  size: number;
  grid: string[][];
  placements: PlacedWord[];
}

export type SelectionValidationResult =
  | { status: 'found'; word: string; cells: GridCoord[] }
  | { status: 'duplicate'; word: string }
  | { status: 'invalid' };

/** All 8 compass directions: horizontal, vertical, and diagonal (forward & reverse) */
const DIRECTIONS: Array<[number, number]> = [
  [0, 1], // right
  [0, -1], // left
  [1, 0], // down
  [-1, 0], // up
  [1, 1], // down-right
  [-1, -1], // up-left
  [1, -1], // down-left
  [-1, 1], // up-right
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Deterministic seeded PRNG (Mulberry32) */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function coordKey(row: number, col: number): string {
  return `${row},${col}`;
}

/**
 * Counts how many times a word occurs in the grid across all 8 directions.
 */
function countOccurrences(grid: string[][], word: string): number {
  const size = grid.length;
  const len = word.length;
  let count = 0;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] !== word[0]) continue;
      for (const [dr, dc] of DIRECTIONS) {
        const endR = r + dr * (len - 1);
        const endC = c + dc * (len - 1);
        if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;

        let match = true;
        for (let i = 1; i < len; i++) {
          if (grid[r + dr * i][c + dc * i] !== word[i]) {
            match = false;
            break;
          }
        }
        if (match) count++;
      }
    }
  }
  return count;
}

/**
 * Deterministically generates a valid word search grid containing all target words
 * across horizontal, vertical, and diagonal directions (forwards and backwards),
 * avoiding accidental duplicate target occurrences where possible.
 */
export function generateWordSearch(
  targetWords: readonly string[],
  size = 11,
  seed = 20261224
): GeneratedWordSearch {
  const normalizedWords = [...targetWords]
    .map((w) => w.trim().toUpperCase())
    .sort((a, b) => b.length - a.length);

  // Try up to 40 deterministic seed offsets to guarantee every word fits cleanly
  for (let attempt = 0; attempt < 40; attempt++) {
    const rng = createRng(seed + attempt * 7919);
    const grid: string[][] = Array.from({ length: size }, () =>
      Array.from({ length: size }, () => '')
    );
    const placements: PlacedWord[] = [];
    let allPlaced = true;

    // Encourage balanced mix of horizontal, vertical, and diagonal directions
    const preferredGroups: Array<Array<[number, number]>> = [
      [
        [0, 1],
        [0, -1],
      ],
      [
        [1, 0],
        [-1, 0],
      ],
      [
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
      ],
    ];

    for (let wIdx = 0; wIdx < normalizedWords.length; wIdx++) {
      const word = normalizedWords[wIdx];
      const len = word.length;
      const primaryGroup = preferredGroups[wIdx % preferredGroups.length];
      const orderedDirs = [
        ...shuffleWithRng(primaryGroup, rng),
        ...shuffleWithRng(
          DIRECTIONS.filter(
            (d) => !primaryGroup.some((p) => p[0] === d[0] && p[1] === d[1])
          ),
          rng
        ),
      ];

      let placed = false;

      for (const [dr, dc] of orderedDirs) {
        const candidates: Array<{ r: number; c: number; overlaps: number }> = [];

        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            const endR = r + dr * (len - 1);
            const endC = c + dc * (len - 1);
            if (endR < 0 || endR >= size || endC < 0 || endC >= size) continue;

            let valid = true;
            let overlaps = 0;
            for (let i = 0; i < len; i++) {
              const cell = grid[r + dr * i][c + dc * i];
              if (cell !== '' && cell !== word[i]) {
                valid = false;
                break;
              }
              if (cell === word[i]) overlaps++;
            }

            if (valid) {
              candidates.push({ r, c, overlaps });
            }
          }
        }

        if (candidates.length > 0) {
          // Slightly prefer natural letter intersections for an authentic puzzle feel
          const shuffled = shuffleWithRng(candidates, rng);
          shuffled.sort((a, b) => b.overlaps - a.overlaps);
          const pick = shuffled[Math.floor(rng() * Math.min(4, shuffled.length))];

          const cells: GridCoord[] = [];
          for (let i = 0; i < len; i++) {
            const rr = pick.r + dr * i;
            const cc = pick.c + dc * i;
            grid[rr][cc] = word[i];
            cells.push({ row: rr, col: cc });
          }

          placements.push({ word, cells, direction: [dr, dc] });
          placed = true;
          break;
        }
      }

      if (!placed) {
        allPlaced = false;
        break;
      }
    }

    if (!allPlaced) continue;

    // Fill remaining empty cells with seeded random uppercase letters,
    // avoiding accidental extra occurrences of any target word
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] !== '') continue;

        const letters = shuffleWithRng(ALPHABET.split(''), rng);
        let chosen = letters[0];

        for (const ch of letters) {
          grid[r][c] = ch;
          const createsDuplicate = normalizedWords.some(
            (w) => countOccurrences(grid, w) > 1
          );
          if (!createsDuplicate) {
            chosen = ch;
            break;
          }
        }
        grid[r][c] = chosen;
      }
    }

    return { seed: seed + attempt * 7919, size, grid, placements };
  }

  throw new Error('Unable to generate a valid word search grid.');
}

/**
 * Computes the straight-line cell sequence from `start` to `end`, snapping
 * naturally to the nearest of the 8 compass directions so diagonal dragging
 * feels responsive on both desktop and mobile touch screens.
 */
export function getSnappedLineCells(
  start: GridCoord,
  end: GridCoord,
  gridSize: number
): GridCoord[] {
  const drRaw = end.row - start.row;
  const dcRaw = end.col - start.col;

  if (drRaw === 0 && dcRaw === 0) {
    return [start];
  }

  const angle = Math.atan2(drRaw, dcRaw);
  const octant = Math.round(angle / (Math.PI / 4));
  const snappedAngle = octant * (Math.PI / 4);

  const stepR = Math.round(Math.sin(snappedAngle));
  const stepC = Math.round(Math.cos(snappedAngle));

  const distance =
    stepR !== 0 && stepC !== 0
      ? Math.round((Math.abs(drRaw) + Math.abs(dcRaw)) / 2)
      : Math.max(Math.abs(drRaw), Math.abs(dcRaw));

  const cells: GridCoord[] = [];
  for (let i = 0; i <= distance; i++) {
    const r = start.row + stepR * i;
    const c = start.col + stepC * i;
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) break;
    cells.push({ row: r, col: c });
  }

  return cells;
}

/**
 * Validates a selected cell path against the target word list in both forward
 * and reverse directions.
 */
export function validateWordSelection(
  grid: string[][],
  cells: GridCoord[],
  targetWords: readonly string[],
  alreadyFound: readonly string[]
): SelectionValidationResult {
  if (cells.length < 2) {
    return { status: 'invalid' };
  }

  const forward = cells.map((c) => grid[c.row]?.[c.col] ?? '').join('');
  const reversed = forward.split('').reverse().join('');

  const matched = targetWords.find((w) => w === forward || w === reversed);
  if (!matched) {
    return { status: 'invalid' };
  }

  if (alreadyFound.includes(matched)) {
    return { status: 'duplicate', word: matched };
  }

  return { status: 'found', word: matched, cells };
}
