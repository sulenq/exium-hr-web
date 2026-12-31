// src/features/shared/types/table-filter-bar.type.ts

import type { ReactNode } from "react";

export type TableFilterBarProps = {
  search?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  filters?: ReactNode;
  filtersLayout?: "inline" | "stacked";
  actions?: ReactNode;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
};
