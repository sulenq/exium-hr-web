// src/features/shared/types/stat-card.type.ts

import type { AppIconProps } from "@/design-system/components/icon/app-icon/app-icon.type";
import type { CenterProps } from "@/design-system/components/layout/center/center.type";
import type { StackProps } from "@/design-system/components/layout/flex-box/flex-box.type";
import type { SimpleGridProps } from "@/design-system/components/layout/grid/grid.type";
import type { HeadingProps } from "@/design-system/components/typography/heading/heading.type";
import type { PProps } from "@/design-system/components/typography/p/p.type";

export type StatCardVariant = "default" | "solid" | "tinted";

export type StatCardRootProps = StackProps & {
  variant?: StatCardVariant;
  primary?: boolean;
  colorPalette?: string;
};

export type StatCardHeaderProps = StackProps;

export type StatCardLabelProps = PProps;

export type StatCardIconProps = CenterProps & {
  icon?: AppIconProps["icon"];
  primary?: boolean;
  colorPalette?: string;
  iconProps?: Omit<AppIconProps, "icon">;
};

export type StatCardBodyProps = StackProps;

export type StatCardValueProps = HeadingProps & {
  primary?: boolean;
  colorPalette?: string;
};

export type StatCardHelperProps = PProps;

export type StatCardFooterProps = StackProps;

export type StatSummaryTrendPoint = {
  value: number;
};

export type StatSummaryVisual = {
  primary?: boolean;
  valueColorPalette?: string;
  badge?: string;
  badgeColorPalette?: string;
  progress?: number;
  progressColorPalette?: string;
  trend?: readonly StatSummaryTrendPoint[];
  trendColor?: string;
};

export type StatSummaryItem = StatSummaryVisual & {
  label: string;
  value: string;
  helper?: string;
};

export type StatSummaryGridProps = SimpleGridProps & {
  items: readonly StatSummaryItem[];
};
