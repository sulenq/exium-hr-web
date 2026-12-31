// src/features/shared/components/table-filter-bar.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import {
  AStack,
  HStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import type { TableFilterBarProps } from "@/features/shared/types/table-filter-bar.type";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";

export const TableFilterBar = (props: TableFilterBarProps) => {
  // Props
  const {
    search,
    onSearchChange,
    searchPlaceholder = "Cari data...",
    filters,
    actions,
    hasActiveFilters = false,
    onResetFilters,
  } = props;

  return (
    <AStack
      lgFlexDir={"row"}
      justify={"space-between"}
      gap={2}
      p={4}
      w={"full"}
    >
      <HStack gap={2} flexWrap={"wrap"} align={"center"} flex={1} minW={0}>
        {onSearchChange && (
          <SearchInput
            value={search ?? ""}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            w={"full"}
            maxW={{ base: "full", md: "280px" }}
          />
        )}

        {filters}

        {hasActiveFilters && onResetFilters && (
          <Button variant={"ghost"} onClick={onResetFilters}>
            <AppIcon icon={ArrowCounterClockwiseIcon} />
            {"Reset"}
          </Button>
        )}
      </HStack>

      {actions && (
        <HStack gap={2} flexWrap={"wrap"} flexShrink={0}>
          {actions}
        </HStack>
      )}
    </AStack>
  );
};

