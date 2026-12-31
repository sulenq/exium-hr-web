// src/features/hr/components/master/master-table-shell.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { Box } from "@/design-system/components/layout/box/box";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import type { MasterTableShellProps } from "@/features/hr/types/master/master-ui.type";
import { TableFilterBar } from "@/features/shared/components/table-filter-bar";

export const MasterTableShell = (props: MasterTableShellProps) => {
  // Props
  const {
    search,
    onSearchChange,
    searchPlaceholder = "Cari data...",
    filters,
    isLoading,
    isFetching,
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

  return (
    <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
      <TableFilterBar
        search={search}
        onSearchChange={onSearchChange}
        searchPlaceholder={searchPlaceholder}
        filters={filters}
        hasActiveFilters={Boolean(search.trim())}
        onResetFilters={() => {
          onSearchChange("");
          onPageChange(1);
        }}
      />

      {isLoading && (
        <Box p={4} w={"full"}>
          <Skeleton h={"260px"} w={"full"} />
        </Box>
      )}

      {!isLoading && (
        <Box pos={"relative"} w={"full"}>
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
        </Box>
      )}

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
    </VStack>
  );
};
