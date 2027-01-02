// src/design-system/components/feedback/segmented-progress/segmented-progress.tsx

import type {
  SegmentedProgressProps,
  SegmentedProgressSize,
} from "@/design-system/components/feedback/segmented-progress/segmented-progress.type";
import { Box } from "@/design-system/components/layout/box/box";
import { HStack } from "@/design-system/components/layout/flex-box/flex-box";
import {
  useThemeRadii,
  useThemeStore,
} from "@/design-system/stores/theme-store";

const SIZE_HEIGHT_MAP: Record<SegmentedProgressSize, number | string> = {
  xs: 1.5,
  sm: 2,
  md: 2.5,
  lg: 3,
  xl: 4,
};

export const SegmentedProgress = (props: SegmentedProgressProps) => {
  // Props
  const {
    value,
    max = 100,
    colorPalette,
    size = "md",
    gap,
    rounded,
    trackColor = "bg.muted",
    activeColor,
    h,
    height,
    w = "full",
    ...restProps
  } = props;

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);
  const radii = useThemeRadii();

  // Derived Values
  const resolvedColorPalette = colorPalette ?? themeColorPalette;
  const resolvedActiveColor = activeColor ?? `${resolvedColorPalette}.solid`;
  const safeMax = Number.isFinite(max) && max > 0 ? Math.floor(max) : 0;
  const clampedValue = Number.isFinite(value)
    ? Math.min(Math.max(value, 0), safeMax)
    : 0;
  const activeCount = Math.round(clampedValue);
  const barHeight = h ?? height ?? SIZE_HEIGHT_MAP[size];
  const barGap = gap ?? (safeMax > 60 ? "1px" : safeMax > 24 ? "2px" : 1);
  const barRounded = rounded ?? radii.component;
  const segments = Array.from({ length: safeMax }, (_, index) => index);

  return (
    <HStack
      role={"progressbar"}
      aria-valuenow={activeCount}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      gap={barGap}
      w={w}
      {...restProps}
    >
      {segments.map((index) => {
        const isActive = index < activeCount;

        return (
          <Box
            key={index}
            flex={1}
            minW={0}
            h={barHeight}
            bg={isActive ? resolvedActiveColor : trackColor}
            rounded={barRounded}
            transition={"background-color 0.2s ease"}
          />
        );
      })}
    </HStack>
  );
};
