// src/features/hr/types/master/master-ui.type.ts

import type { ComponentType, ReactNode } from "react";

export type MasterFormFieldOption = {
  value: string;
  label: string;
};

export type MasterFormFieldDef = {
  name: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "switch" | "date";
  placeholder?: string;
  optional?: boolean;
  options?: MasterFormFieldOption[];
  defaultValue?: string | number | boolean;
  min?: number;
  max?: number;
};

export type MasterFormModalProps = {
  modalKey: string;
  children?: ReactNode;
  title: string;
  submitLabel?: string;
  fields: MasterFormFieldDef[];
  initialValues?: Record<string, string | number | boolean | null | undefined>;
  isSubmitting?: boolean;
  onSubmitValues: (
    values: Record<string, string | number | boolean>,
  ) => Promise<void> | void;
};

export type MasterTableShellProps = {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: ReactNode;
  filtersLayout?: "inline" | "stacked";
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
  isLoading: boolean;
  isFetching: boolean;
  isError?: boolean;
  errorTitle?: string;
  errorDescription?: string;
  onRetry?: () => void;
  emptyState?: ReactNode;
  emptyIcon?: ComponentType;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyActionLabel?: string;
  emptyActionIcon?: ComponentType;
  onEmptyAction?: () => void;
  page: number;
  pageSize: number;
  currentDataLength: number;
  totalData: number;
  totalPage: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  children: ReactNode;
};
