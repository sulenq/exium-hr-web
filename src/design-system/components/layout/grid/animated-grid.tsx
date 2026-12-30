// src/design-system/components/layout/grid/animated-grid.tsx

import type { AnimatedGridProps } from "@/design-system/components/layout/grid/animated-grid.type";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { useFlipLayout } from "@/design-system/hooks/use-flip-layout";
import { useThemeAnimationsEnabled } from "@/design-system/stores/theme-store";
import { useEffect, useState } from "react";

const SPACE_UNIT_PX = 4;

/**
 * Fluid responsive grid with built-in ResizeObserver and FLIP reflow animations.
 * Automatically respects the user's `animationsEnabled` preference in `useThemeStore`.
 */
export const AnimatedGrid = (props: AnimatedGridProps) => {
  // Props
  const {
    minChildWidth = 140,
    gap = 2,
    animated = true,
    children,
    ...restProps
  } = props;

  // Stores
  const animationsEnabled = useThemeAnimationsEnabled();

  // States
  const [colCount, setColCount] = useState(0);

  // Derived Values
  const gapPx = gap * SPACE_UNIT_PX;
  const shouldAnimate = animated && animationsEnabled && colCount > 0;

  // Hooks
  const { ref: gridRef } = useFlipLayout<HTMLDivElement>({
    layoutKey: String(colCount),
    enabled: shouldAnimate,
  });

  // Effects — track fluid column count; FLIP activates only after first measurement
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const updateCols = () => {
      const next = Math.max(
        1,
        Math.floor((el.clientWidth + gapPx) / (minChildWidth + gapPx)),
      );
      setColCount((prev) => (prev === next ? prev : next));
    };

    updateCols();
    const observer = new ResizeObserver(updateCols);
    observer.observe(el);
    return () => observer.disconnect();
  }, [gridRef, minChildWidth, gapPx]);

  return (
    <SimpleGrid
      ref={gridRef}
      pos={"relative"}
      minChildWidth={`${minChildWidth}px`}
      gap={gap}
      {...restProps}
    >
      {children}
    </SimpleGrid>
  );
};

