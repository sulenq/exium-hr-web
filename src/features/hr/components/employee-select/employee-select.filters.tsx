// src/features/hr/components/employee-select/employee-select.filters.tsx

import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import type { FocusSelectOption } from "@/design-system/components/input/focus-select/focus-select.type";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import type {
  EmployeeSelectFacetOption,
  EmployeeSelectFiltersProps,
} from "@/features/hr/types/employee-select.type";
import { useMemo } from "react";

function toFocusOptions(
  facets: EmployeeSelectFacetOption[],
): FocusSelectOption[] {
  return facets.map((facet) => ({
    value: facet.value,
    label: facet.label,
    description:
      facet.selectedCount > 0
        ? `${facet.count} karyawan · ${facet.selectedCount} dipilih`
        : `${facet.count} karyawan`,
  }));
}

export const EmployeeSelectFilters = (props: EmployeeSelectFiltersProps) => {
  // Props
  const {
    parentModalKey,
    filters,
    departmentFacets,
    roleFacets,
    branchFacets,
    statusFacets,
    showStatusFilter,
    onFilterChange,
  } = props;

  // Derived Values
  const departmentOptions = useMemo(
    () => toFocusOptions(departmentFacets),
    [departmentFacets],
  );
  const roleOptions = useMemo(() => toFocusOptions(roleFacets), [roleFacets]);
  const branchOptions = useMemo(
    () => toFocusOptions(branchFacets),
    [branchFacets],
  );
  const statusOptions = useMemo(
    () => toFocusOptions(statusFacets),
    [statusFacets],
  );

  return (
    <SimpleGrid
      columns={{ base: 2, md: showStatusFilter ? 4 : 3 }}
      gap={2}
      w={"full"}
    >
      <FocusSelectInput
        modalKey={`${parentModalKey}.filter-department`}
        title={"Filter Unit Kerja"}
        placeholder={"Semua unit"}
        options={departmentOptions}
        value={filters.department}
        onValueChange={(val) => onFilterChange("department", val)}
        clearable={true}
        floatingLabel={false}
        size={"sm"}
        w={"full"}
      />

      <FocusSelectInput
        modalKey={`${parentModalKey}.filter-role`}
        title={"Filter Jabatan"}
        placeholder={"Semua jabatan"}
        options={roleOptions}
        value={filters.role}
        onValueChange={(val) => onFilterChange("role", val)}
        clearable={true}
        floatingLabel={false}
        size={"sm"}
        w={"full"}
      />

      <FocusSelectInput
        modalKey={`${parentModalKey}.filter-branch`}
        title={"Filter Cabang"}
        placeholder={"Semua cabang"}
        options={branchOptions}
        value={filters.branch}
        onValueChange={(val) => onFilterChange("branch", val)}
        clearable={true}
        floatingLabel={false}
        size={"sm"}
        w={"full"}
      />

      {showStatusFilter && (
        <FocusSelectInput
          modalKey={`${parentModalKey}.filter-status`}
          title={"Filter Status"}
          placeholder={"Semua status"}
          options={statusOptions}
          value={filters.status}
          onValueChange={(val) => onFilterChange("status", val)}
          clearable={true}
          floatingLabel={false}
          size={"sm"}
          w={"full"}
        />
      )}
    </SimpleGrid>
  );
};
