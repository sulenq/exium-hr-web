// src/features/hr/utils/employee-select.utils.ts

import type {
  EmployeeSelectFacetOption,
  EmployeeSelectFilters,
  EmployeeSelectOption,
  EmployeeSelectQuickGroup,
  EmployeeSelectQuickGroupKind,
  EmployeeSelectTab,
} from "@/features/hr/types/employee-select.type";
import type {
  EmployeeRecord,
  EmployeeStatus,
} from "@/features/hr/types/employees.type";

export const EMPTY_EMPLOYEE_FILTERS: EmployeeSelectFilters = {
  department: "",
  role: "",
  branch: "",
  status: "",
};

const EMPLOYEE_STATUS_PALETTE: Record<EmployeeStatus, string> = {
  active: "green",
  on_leave: "orange",
  probation: "blue",
  inactive: "neutral",
};

export function getEmployeeStatusPalette(status: EmployeeStatus): string {
  return EMPLOYEE_STATUS_PALETTE[status] ?? "neutral";
}

export function mapEmployeeRecordsToOptions(
  records: EmployeeRecord[],
): EmployeeSelectOption[] {
  return records.map((record) => ({
    id: record.id,
    nip: record.nip,
    name: record.name,
    role: record.role,
    department: record.department,
    branch: record.branch,
    status: record.status,
    statusLabel: record.statusLabel,
    colorPalette:
      record.colorPalette || getEmployeeStatusPalette(record.status),
  }));
}

export function countActiveEmployeeFilters(
  filters: EmployeeSelectFilters,
): number {
  let count = 0;
  if (filters.department) count += 1;
  if (filters.role) count += 1;
  if (filters.branch) count += 1;
  if (filters.status) count += 1;
  return count;
}

export function hasActiveEmployeeFilters(
  filters: EmployeeSelectFilters,
): boolean {
  return countActiveEmployeeFilters(filters) > 0;
}

export function filterEmployees(
  options: EmployeeSelectOption[],
  search: string,
  filters: EmployeeSelectFilters,
  selectedSet: Set<string>,
  tab: EmployeeSelectTab,
): EmployeeSelectOption[] {
  const query = search.trim().toLowerCase();

  return options.filter((emp) => {
    if (tab === "selected" && !selectedSet.has(emp.id)) return false;
    if (filters.department && emp.department !== filters.department) {
      return false;
    }
    if (filters.role && emp.role !== filters.role) return false;
    if (filters.branch && emp.branch !== filters.branch) return false;
    if (filters.status && emp.status !== filters.status) return false;

    if (!query) return true;
    return (
      emp.name.toLowerCase().includes(query) ||
      emp.nip.toLowerCase().includes(query) ||
      emp.role.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query) ||
      emp.branch.toLowerCase().includes(query)
    );
  });
}

export function buildFacetOptions(
  options: EmployeeSelectOption[],
  getKey: (emp: EmployeeSelectOption) => string,
  getLabel: (emp: EmployeeSelectOption) => string,
  selectedSet: Set<string>,
): EmployeeSelectFacetOption[] {
  const map = new Map<string, EmployeeSelectFacetOption>();

  for (const emp of options) {
    const value = getKey(emp);
    if (!value) continue;
    const existing = map.get(value);
    const isSelected = selectedSet.has(emp.id);

    if (existing) {
      existing.count += 1;
      if (isSelected) existing.selectedCount += 1;
    } else {
      map.set(value, {
        value,
        label: getLabel(emp),
        count: 1,
        selectedCount: isSelected ? 1 : 0,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    a.label.localeCompare(b.label, "id"),
  );
}

export function buildQuickSelectGroups(
  options: EmployeeSelectOption[],
  kind: EmployeeSelectQuickGroupKind,
  selectedSet: Set<string>,
): EmployeeSelectQuickGroup[] {
  const map = new Map<string, EmployeeSelectQuickGroup>();

  for (const emp of options) {
    const label = kind === "department" ? emp.department : emp.role;
    if (!label) continue;
    const key = `${kind}:${label}`;
    const existing = map.get(key);
    const isSelected = selectedSet.has(emp.id);

    if (existing) {
      existing.employeeIds.push(emp.id);
      existing.count += 1;
      if (isSelected) existing.selectedCount += 1;
    } else {
      map.set(key, {
        key,
        kind,
        label,
        employeeIds: [emp.id],
        count: 1,
        selectedCount: isSelected ? 1 : 0,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.count !== a.count) return b.count - a.count;
    return a.label.localeCompare(b.label, "id");
  });
}

export function isEveryIdSelected(
  ids: string[],
  selectedSet: Set<string>,
): boolean {
  if (ids.length === 0) return false;
  return ids.every((id) => selectedSet.has(id));
}

export function isSomeIdSelected(
  ids: string[],
  selectedSet: Set<string>,
): boolean {
  return ids.some((id) => selectedSet.has(id));
}

export function toggleBulkIds(
  currentIds: string[],
  targetIds: string[],
  maxSelection?: number,
): {
  nextIds: string[];
  addedCount: number;
  removedCount: number;
  hitLimit: boolean;
} {
  const currentSet = new Set(currentIds);
  const allSelected = isEveryIdSelected(targetIds, currentSet);

  if (allSelected) {
    const targetSet = new Set(targetIds);
    const nextIds = currentIds.filter((id) => !targetSet.has(id));
    return {
      nextIds,
      addedCount: 0,
      removedCount: currentIds.length - nextIds.length,
      hitLimit: false,
    };
  }

  const nextIds = [...currentIds];
  let addedCount = 0;
  let hitLimit = false;

  for (const id of targetIds) {
    if (currentSet.has(id)) continue;
    if (maxSelection !== undefined && nextIds.length >= maxSelection) {
      hitLimit = true;
      break;
    }
    currentSet.add(id);
    nextIds.push(id);
    addedCount += 1;
  }

  return {
    nextIds,
    addedCount,
    removedCount: 0,
    hitLimit,
  };
}

export function formatSelectedEmployeesSummary(
  selected: EmployeeSelectOption[],
  mode: "single" | "multiple",
): string {
  if (selected.length === 0) return "";
  if (mode === "single" || selected.length === 1) {
    return selected[0].name;
  }
  if (selected.length === 2) {
    return `${selected[0].name}, ${selected[1].name}`;
  }
  return `${selected[0].name} +${selected.length - 1} lainnya`;
}
