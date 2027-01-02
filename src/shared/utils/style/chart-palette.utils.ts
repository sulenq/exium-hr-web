// src/shared/utils/style/chart-palette.utils.ts

const DEFAULT_PALETTE_POOL = [
  "orange",
  "teal",
  "purple",
  "green",
  "pink",
  "red",
  "cyan",
  "blue",
  "yellow",
] as const;

// Visually harmonious high-contrast companions ordered by hue separation.
const SIMILAR_HUE_GROUPS: readonly (readonly string[])[] = [
  ["blue", "sky", "indigo", "cyan"],
  ["teal", "emerald", "green"],
  ["orange", "amber", "yellow"],
  ["red", "rose", "pink"],
  ["purple", "violet"],
];

function areSimilarHues(a: string, b: string): boolean {
  if (a === b) return true;
  return SIMILAR_HUE_GROUPS.some(
    (group) => group.includes(a) && group.includes(b),
  );
}

/**
 * Returns `count` distinct Chakra palette names anchored on `themePalette`,
 * never duplicating the user's chosen theme palette or picking near-identical hues
 * when high-contrast alternatives exist.
 */
export function pickChartPalettes(
  themePalette: string,
  count: number,
  preferred: readonly string[] = [],
): string[] {
  if (count <= 0) return [];

  const chosen: string[] = [themePalette];

  const tryAdd = (candidate: string, strictContrast: boolean) => {
    if (chosen.length >= count) return;
    if (chosen.includes(candidate)) return;
    if (
      strictContrast &&
      chosen.some((existing) => areSimilarHues(existing, candidate))
    ) {
      return;
    }
    chosen.push(candidate);
  };

  for (const p of preferred) tryAdd(p, true);
  for (const p of DEFAULT_PALETTE_POOL) tryAdd(p, true);
  // Fallback pass without hue-group exclusion if count exceeds distinct groups.
  for (const p of preferred) tryAdd(p, false);
  for (const p of DEFAULT_PALETTE_POOL) tryAdd(p, false);

  return chosen.slice(0, count);
}

/**
 * Returns `count` distinct Chakra color tokens anchored on `themePalette.solid`,
 * never duplicating the user's chosen theme palette or picking near-identical hues
 * when high-contrast alternatives exist.
 */
export function pickChartSeriesColors(
  themePalette: string,
  count: number,
  preferred: readonly string[] = [],
): string[] {
  return pickChartPalettes(themePalette, count, preferred).map(
    (palette) => `${palette}.solid`,
  );
}
