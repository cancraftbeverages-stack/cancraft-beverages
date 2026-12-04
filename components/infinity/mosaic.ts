/**
 * The triangle pattern printed on the INFINITY can, as plain geometry. Rows are 100 units high and
 * the triangles are equilateral, as on the can. Everything is deterministic, so the server and the
 * browser draw the same tiles.
 */
export const ROW = 100;
export const HALF = ROW / Math.sqrt(3);

export type Tile = { points: string; fill: string; delay?: number };

const r = (n: number) => Math.round(n * 10) / 10;

/** Corner points of the triangle in `col` of `row`; neighbours alternate pointing up and down. */
export function trianglePoints(col: number, row: number): string {
  const x = col * HALF;
  const top = row * ROW;
  const bottom = top + ROW;
  return (col + row) % 2 === 0
    ? `${r(x)},${bottom} ${r(x + 2 * HALF)},${bottom} ${r(x + HALF)},${top}`
    : `${r(x)},${top} ${r(x + 2 * HALF)},${top} ${r(x + HALF)},${bottom}`;
}

/** Repeatable 0–1 value for a tile, so the pattern looks hand-set rather than regular. */
function vary(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

const MIDNIGHT = "#060d24";
const ROYAL = "#1546c4";
const ELECTRIC = "#1e86f5";
const CYAN = "#35b4f0";
const SILVER = "#c9d1dc";

/**
 * Hero seam: where the midnight side meets the photograph, stepped like the split on the can.
 * Each row lists how many midnight tiles come first, then its coloured tiles (null = photo shows).
 */
const SEAM: [number, (string | null)[]][] = [
  [4, [ROYAL, ELECTRIC]],
  [3, [ELECTRIC, ROYAL]],
  [2, [ROYAL]],
  [2, [SILVER]],
  [1, [ELECTRIC, null]],
  [1, [ROYAL, SILVER]],
  [0, [ROYAL, ELECTRIC, SILVER]],
  [0, [ELECTRIC, CYAN, null, SILVER]],
];
export const SEAM_WIDTH = r(9 * HALF);
export const SEAM_HEIGHT = SEAM.length * ROW;

export function seamTiles(): Tile[] {
  return SEAM.flatMap(([cover, colours], row) => [
    // One extra column on the left closes the gap the first slanted tile leaves.
    ...Array.from({ length: cover + 1 }, (_, i) => ({
      points: trianglePoints(i - 1, row),
      fill: MIDNIGHT,
    })),
    ...colours.flatMap((fill, i) =>
      fill ? [{ points: trianglePoints(cover + i, row), fill, delay: 250 + row * 70 + i * 90 }] : [],
    ),
  ]);
}

/**
 * Can stage: the can's pattern carried on behind it as one diagonal band, blue on the left and silver
 * on the right. The band leaves plain midnight at top left and bottom right, where the words sit.
 */
export const STAGE_COLS = 30;
export const STAGE_ROWS = 8;
export const STAGE_WIDTH = r((STAGE_COLS + 1) * HALF);
export const STAGE_HEIGHT = STAGE_ROWS * ROW;

const BLUES = ["#0d2f8f", ROYAL, "#1763dc", ELECTRIC];
const SILVERS = ["#8f9bb0", "#aeb8c8", SILVER, "#e6ebf1"];

export function stageTiles(): Tile[] {
  const tiles: Tile[] = [];
  for (let row = 0; row < STAGE_ROWS; row++) {
    const middle = STAGE_COLS / 2 + (STAGE_ROWS / 2 - 0.5 - row) * 1.7;
    for (let col = -1; col <= STAGE_COLS; col++) {
      const v = vary(col, row);
      // A ragged, stepped edge rather than a straight one.
      if (Math.abs(col - middle) > 4.2 + v * 1.6) continue;
      const silver = col > middle;
      const distance = Math.hypot((col - STAGE_COLS / 2) * 0.58, row + 0.5 - STAGE_ROWS / 2);
      const palette = silver ? SILVERS : BLUES;
      tiles.push({
        points: trianglePoints(col, row),
        fill: !silver && v < 0.06 ? CYAN : palette[Math.floor(v * 37) % palette.length]!,
        delay: Math.round(distance * 110),
      });
    }
  }
  return tiles;
}
