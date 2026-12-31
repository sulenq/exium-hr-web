// src/features/hr/components/master/master-table-shell.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { Box } from "@/design-system/components/layout/box/box";
import { Center } from "@/design-system/components/layout/center/center";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { MasterTableShellProps } from "@/features/hr/types/master/master-ui.type";
import { TableFilterBar } from "@/features/shared/components/table-filter-bar";
import { ArrowCounterClockwiseIcon, PlusIcon } from "@phosphor-icons/react";

export const MasterTableShell = (props: MasterTableShellProps) => {
  // Props
  const {
    search,
    onSearchChange,
    searchPlaceholder = "Cari data...",
    filters,
    filtersLayout,
    hasActiveFilters,
    onResetFilters,
    isLoading,
    isFetching,
    isError = false,
    errorTitle,
    errorDescription,
    onRetry,
    emptyState,
    emptyIcon,
    emptyTitle,
    emptyDescription,
    emptyActionLabel,
    emptyActionIcon = PlusIcon,
    onEmptyAction,
    page,
    pageSize,
    currentDataLength,
    totalData,
    totalPage,
    onPageChange,
    onPageSizeChange,
    children,
  } = props;

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const resolvedHasActiveFilters = hasActiveFilters ?? Boolean(search.trim());
  const isEmpty = !isLoading && !isError && currentDataLength === 0;
  const showTable = !isLoading && !isError && currentDataLength > 0;
  const showFilterBar =
    !isEmpty || resolvedHasActiveFilters || Boolean(filters);

  // Handlers
  const handleResetFilters = () => {
    if (onResetFilters) {
      onResetFilters();
      return;
    }

    onSearchChange("");
    onPageChange(1);
  };

  return (
    <VStack
      flex={1}
      w={"full"}
      minH={0}
      rounded={radii.container}
      bg={"bg.body"}
      overflow={"hidden"}
    >
      {showFilterBar && (
        <TableFilterBar
          search={search}
          onSearchChange={onSearchChange}
          searchPlaceholder={searchPlaceholder}
          filters={filters}
          filtersLayout={filtersLayout}
          hasActiveFilters={resolvedHasActiveFilters}
          onResetFilters={handleResetFilters}
        />
      )}

      {isLoading && (
        <VStack flex={1} minH={"260px"} p={4} w={"full"}>
          <Skeleton flex={1} minH={"260px"} w={"full"} />
        </VStack>
      )}

      {!isLoading && isError && (
        <Center flex={1} p={8} w={"full"}>
          <StateRetry
            title={errorTitle}
            description={errorDescription}
            onRetry={onRetry}
          />
        </Center>
      )}

      {isEmpty && resolvedHasActiveFilters && (
        <Center flex={1} pos={"relative"} p={8} w={"full"}>
          <StateNoResult query={search.trim() || "filter"}>
            <Button variant={"ghost"} onClick={handleResetFilters}>
              <AppIcon icon={ArrowCounterClockwiseIcon} />

              {"Reset Pencarian"}
            </Button>
          </StateNoResult>

          {isFetching && (
            <Box
              pos={"absolute"}
              inset={0}
              bg={"bg.canvas/50"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              zIndex={2}
            >
              <Loader size={"md"} />
            </Box>
          )}
        </Center>
      )}

      {isEmpty && !resolvedHasActiveFilters && (
        <Center flex={1} pos={"relative"} p={8} w={"full"}>
          {emptyState ?? (
            <StateNoData
              icon={emptyIcon}
              title={emptyTitle}
              description={emptyDescription}
            >
              {emptyActionLabel && onEmptyAction && (
                <Button primary={true} onClick={onEmptyAction}>
                  <AppIcon icon={emptyActionIcon} />

                  {emptyActionLabel}
                </Button>
              )}
            </StateNoData>
          )}

          {isFetching && (
            <Box
              pos={"absolute"}
              inset={0}
              bg={"bg.canvas/50"}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              zIndex={2}
            >
              <Loader size={"md"} />
            </Box>
          )}
        </Center>
      )}

      {showTable && (
        <>
          <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
            {children}

            {isFetching && (
              <Box
                pos={"absolute"}
                inset={0}
                bg={"bg.canvas/50"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                zIndex={2}
              >
                <Loader size={"md"} />
              </Box>
            )}
          </VStack>

          <DataViewFooter
            page={page}
            pageSize={pageSize}
            currentDataLength={currentDataLength}
            totalData={totalData}
            totalPage={totalPage}
            setPage={onPageChange}
            setPageSize={(nextSize) => {
              onPageSizeChange(nextSize);
              onPageChange(1);
            }}
          />
        </>
      )}
    </VStack>
  );
};
