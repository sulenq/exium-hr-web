// src/design-system/components/feedback/segmented-progress/segmented-progress.type.ts

import type { BoxProps } from "@/design-system/components/layout/box/box.type";
import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";

export type SegmentedProgressSize = "xs" | "sm" | "md" | "lg" | "xl";

export type SegmentedProgressProps = Omit<
  StackProps,
  "value" | "max" | "size" | "gap" | "rounded"
> & {
  value: number;
  max?: number;
  colorPalette?: string;
  size?: SegmentedProgressSize;
  gap?: StackProps["gap"];
  rounded?: BoxProps["rounded"];
  trackColor?: BoxProps["bg"];
  activeColor?: BoxProps["bg"];
};
