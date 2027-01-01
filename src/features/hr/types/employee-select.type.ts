// src/features/hr/types/employee-select.type.ts

import type { EmployeeStatus } from "@/features/hr/types/employees.type";
import type React from "react";

export type EmployeeSelectMode = "single" | "multiple";

export type EmployeeSelectTab = "all" | "selected";

export type EmployeeSelectQuickGroupKind = "department" | "role";

export type EmployeeSelectOption = {
  id: string;
  nip: string;
  name: string;
  role: string;
  department: string;
  branch: string;
  status: EmployeeStatus;
  statusLabel: string;
  colorPalette: string;
};

export type EmployeeSelectFilters = {
  department: string;
  role: string;
  branch: string;
  status: string;
};

export type EmployeeSelectFacetOption = {
  value: string;
  label: string;
  count: number;
  selectedCount: number;
};

export type EmployeeSelectQuickGroup = {
  key: string;
  kind: EmployeeSelectQuickGroupKind;
  label: string;
  employeeIds: string[];
  count: number;
  selectedCount: number;
};

export type EmployeeSelectTriggerContext = {
  selected: EmployeeSelectOption[];
  count: number;
  placeholder: string;
  disabled: boolean;
  clearable: boolean;
  isOpen: boolean;
  handleClear: (e: React.MouseEvent) => void;
};

export type EmployeeSelectBaseProps = {
  modalKey: string;
  title?: string;
  placeholder?: string;
  options?: EmployeeSelectOption[];
  disabled?: boolean;
  clearable?: boolean;
  showQuickSelect?: boolean;
  showStatusFilter?: boolean;
  defaultFilters?: Partial<EmployeeSelectFilters>;
  maxSelection?: number;
  size?: "sm" | "md" | "lg";
  variant?: "outline" | "ghost";
  w?: string | number;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  children?:
    React.ReactNode | ((ctx: EmployeeSelectTriggerContext) => React.ReactNode);
};

export type EmployeeSelectSingleProps = EmployeeSelectBaseProps & {
  mode: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, option?: EmployeeSelectOption) => void;
};

export type EmployeeSelectMultipleProps = EmployeeSelectBaseProps & {
  mode?: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[], options: EmployeeSelectOption[]) => void;
};

export type EmployeeSelectProps =
  EmployeeSelectSingleProps | EmployeeSelectMultipleProps;

export type EmployeeSelectTriggerProps = {
  selected: EmployeeSelectOption[];
  mode: EmployeeSelectMode;
  placeholder: string;
  disabled: boolean;
  clearable: boolean;
  isLoading: boolean;
  size: "sm" | "md" | "lg";
  variant: "outline" | "ghost";
  w: string | number;
  onClear: (e: React.MouseEvent) => void;
};

export type EmployeeSelectFiltersProps = {
  parentModalKey: string;
  filters: EmployeeSelectFilters;
  departmentFacets: EmployeeSelectFacetOption[];
  roleFacets: EmployeeSelectFacetOption[];
  branchFacets: EmployeeSelectFacetOption[];
  statusFacets: EmployeeSelectFacetOption[];
  showStatusFilter: boolean;
  onFilterChange: (key: keyof EmployeeSelectFilters, value: string) => void;
  onResetFilters: () => void;
};

export type EmployeeSelectQuickSelectProps = {
  kind: EmployeeSelectQuickGroupKind;
  groups: EmployeeSelectQuickGroup[];
  onKindChange: (kind: EmployeeSelectQuickGroupKind) => void;
  onToggleGroup: (group: EmployeeSelectQuickGroup) => void;
  maxSelection?: number;
  currentCount: number;
};

export type EmployeeSelectRowProps = {
  employee: EmployeeSelectOption;
  mode: EmployeeSelectMode;
  isSelected: boolean;
  disabled?: boolean;
  onSelect: (employee: EmployeeSelectOption) => void;
};
