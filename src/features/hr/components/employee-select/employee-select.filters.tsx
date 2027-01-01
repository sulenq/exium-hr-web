// src/features/hr/components/employee-select/employee-select.filters.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import type { FocusSelectOption } from "@/design-system/components/input/focus-select/focus-select.type";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type {
  EmployeeSelectFacetOption,
  EmployeeSelectFiltersProps,
} from "@/features/hr/types/employee-select.type";
import { hasActiveEmployeeFilters } from "@/features/hr/utils/employee-select.utils";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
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
    onResetFilters,
  } = props;

  // Stores
  const radii = useThemeStore((s) => s.theme.radii);

  // Derived Values
  const hasFilters = hasActiveEmployeeFilters(filters);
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
    <VStack
      gap={3}
      p={3}
      rounded={radii.container}
      bg={"bg.subtle/70"}
      w={"full"}
    >
      <HStack justify={"space-between"} align={"center"} w={"full"}>
        <P fontSize={"sm"} fontWeight={"medium"} color={"fg.muted"}>
          Filter Karyawan
        </P>

        {hasFilters && (
          <Button variant={"ghost"} onClick={onResetFilters}>
            <AppIcon icon={ArrowCounterClockwiseIcon} />
            Reset filter
          </Button>
        )}
      </HStack>

      <SimpleGrid
        columns={{ base: 1, sm: 2, lg: showStatusFilter ? 4 : 3 }}
        gap={2}
        w={"full"}
      >
        <FocusSelectInput
          modalKey={`${parentModalKey}.filter-department`}
          title={"Filter Unit Kerja"}
          placeholder={"Semua unit kerja"}
          options={departmentOptions}
          value={filters.department}
          onValueChange={(val) => onFilterChange("department", val)}
          clearable={true}
          floatingLabel={false}
          bg={"bg.body"}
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
          bg={"bg.body"}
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
          bg={"bg.body"}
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
            bg={"bg.body"}
            w={"full"}
          />
        )}
      </SimpleGrid>
    </VStack>
  );
};
