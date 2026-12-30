// src/design-system/components/layout/grid/animated-grid.type.ts

import type { SimpleGridProps } from "@/design-system/components/layout/grid/grid.type";

export type AnimatedGridProps = Omit<SimpleGridProps, "minChildWidth"> & {
  /** Minimum card width in pixels before wrapping to fewer columns. Defaults to `140`. */
  minChildWidth?: number;
  /** Gap spacing token on Chakra's 4px scale. Defaults to `2`. */
  gap?: number;
  /** Optional override for FLIP animations; also respects `animationsEnabled` in theme store. */
  animated?: boolean;
};

