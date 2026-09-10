/**
 * Shared layout math for the how-it-works schematics.
 *
 * Each component authors its diagram in a fixed CANVAS_W x CANVAS_H space,
 * then converts node positions to percentages so the box can stretch to
 * fill its container while nodes and connector paths stay aligned. This
 * file only holds the math — every component still owns its own JSX,
 * content, and styling choices.
 */

export const CANVAS_W = 700;
export const CANVAS_H = 400;

/** Evenly spaces `total` source nodes down a vertical column at `x`. */
export function sourcePosition(
  index: number,
  total: number,
  x = 85,
  top = 60,
  bottom = 340
) {
  const y = total === 1 ? (top + bottom) / 2 : top + ((bottom - top) / (total - 1)) * index;
  return { x, y };
}

/** Curved connector from a source node into a central target node. */
export function sourcePath(x: number, y: number, targetX: number, targetY: number) {
  return `M${x},${y} C${x + 175},${y} ${x + 175},${targetY} ${targetX},${targetY}`;
}

/** Curved connector from a central node out to an output node. */
export function outputPath(fromX: number, fromY: number, toX: number, toY: number) {
  return `M${fromX},${fromY} C${fromX + 100},${fromY} ${toX - 100},${toY} ${toX},${toY}`;
}

/** Straight-ish connector between consecutive steps in a left-to-right process row. */
export function processPath(index: number, total: number, left = 62, right = 638, y = 200) {
  const gap = (right - left) / Math.max(total - 1, 1);
  const x1 = left + gap * index;
  const x2 = left + gap * (index + 1);
  return `M${x1},${y} C${x1 + gap * 0.35},${y} ${x2 - gap * 0.35},${y} ${x2},${y}`;
}

/** Converts an authored canvas coordinate into a CSS percentage for absolute positioning. */
export function toPercent(value: number, total: number) {
  return `${(value / total) * 100}%`;
}