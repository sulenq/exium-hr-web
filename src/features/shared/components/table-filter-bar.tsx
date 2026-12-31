// src/features/shared/components/table-filter-bar.tsx

import { Button } from "@/design-system/components/button/button/button";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import {
  AStack,
  HStack,
  VStack,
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
    filtersLayout = "inline",
    actions,
    hasActiveFilters = false,
    onResetFilters,
  } = props;

  if (filtersLayout === "stacked") {
    return (
      <VStack gap={3} p={4} w={"full"} flexShrink={0}>
        {(filters || actions) && (
          <AStack
            lgFlexDir={"row"}
            justify={"space-between"}
            align={{ base: "stretch", lg: "center" }}
            gap={2}
            w={"full"}
          >
            {filters && (
              <HStack gap={2} flexWrap={"wrap"} align={"center"} minW={0}>
                {filters}
              </HStack>
            )}

            {actions && (
              <HStack gap={2} flexWrap={"wrap"} flexShrink={0}>
                {actions}
              </HStack>
            )}
          </AStack>
        )}

        {onSearchChange && (
          <HStack gap={2} flexWrap={"wrap"} align={"center"} w={"full"}>
            <SearchInput
              value={search ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              w={"full"}
            />

            {hasActiveFilters && onResetFilters && (
              <Button variant={"ghost"} onClick={onResetFilters}>
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset"}
              </Button>
            )}
          </HStack>
        )}
      </VStack>
    );
  }

  return (
    <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
      {onSearchChange && (
        <SearchInput
          value={search ?? ""}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
        />
      )}

      {filters}

      {hasActiveFilters && onResetFilters && (
        <Button variant={"ghost"} flexShrink={0} onClick={onResetFilters}>
          <AppIcon icon={ArrowCounterClockwiseIcon} />
          {"Reset"}
        </Button>
      )}

      {actions && (
        <HStack gap={2} ml={"auto"} flexShrink={0}>
          {actions}
        </HStack>
      )}
    </ActionHeaderScrollContainer>
  );
};
