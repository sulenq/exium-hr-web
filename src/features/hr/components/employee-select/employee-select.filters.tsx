// src/features/hr/components/employee-select/employee-select.filters.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { FocusSelectInput } from "@/design-system/components/input/focus-select/focus-select";
import type { FocusSelectOption } from "@/design-system/components/input/focus-select/focus-select.type";
import { HScrollContainer } from "@/design-system/components/layout/scroll-container/scroll-container";
import { useThemeStore } from "@/design-system/stores/theme-store";
import type {
  EmployeeSelectFacetOption,
  EmployeeSelectFilters as EmployeeSelectFiltersState,
  EmployeeSelectFiltersProps,
} from "@/features/hr/types/employee-select.type";
import { CaretDownIcon } from "@phosphor-icons/react";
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

  // Stores
  const themeColorPalette = useThemeStore((s) => s.theme.colorPalette);

  // Derived Values
  const filterItems = useMemo(() => {
    const items: {
      key: keyof EmployeeSelectFiltersState;
      title: string;
      defaultLabel: string;
      value: string;
      options: FocusSelectOption[];
    }[] = [
      {
        key: "department",
        title: "Filter Unit Kerja",
        defaultLabel: "Unit Kerja",
        value: filters.department,
        options: toFocusOptions(departmentFacets),
      },
      {
        key: "role",
        title: "Filter Jabatan",
        defaultLabel: "Jabatan",
        value: filters.role,
        options: toFocusOptions(roleFacets),
      },
      {
        key: "branch",
        title: "Filter Cabang",
        defaultLabel: "Cabang",
        value: filters.branch,
        options: toFocusOptions(branchFacets),
      },
    ];

    if (showStatusFilter) {
      items.push({
        key: "status",
        title: "Filter Status",
        defaultLabel: "Status",
        value: filters.status,
        options: toFocusOptions(statusFacets),
      });
    }

    return items;
  }, [
    filters,
    departmentFacets,
    roleFacets,
    branchFacets,
    statusFacets,
    showStatusFilter,
  ]);

  return (
    <HScrollContainer gap={2} w={"full"} showScrollButtons={false}>
      {filterItems.map((item) => {
        const isActive = Boolean(item.value);
        const activeLabel = isActive
          ? (item.options.find((opt) => opt.value === item.value)?.label ??
            item.value)
          : item.defaultLabel;

        return (
          <FocusSelectInput
            key={item.key}
            modalKey={`${parentModalKey}.filter-${item.key}`}
            title={item.title}
            options={item.options}
            value={item.value}
            onValueChange={(val) => onFilterChange(item.key, val)}
            clearable={true}
            floatingLabel={false}
          >
            <Button
              variant={isActive ? "subtle" : "outline"}
              colorPalette={isActive ? themeColorPalette : "neutral"}
              flexShrink={0}
            >
              {activeLabel}
              <AppIcon icon={CaretDownIcon} size={"sm"} />
            </Button>
          </FocusSelectInput>
        );
      })}
    </HScrollContainer>
  );
};
