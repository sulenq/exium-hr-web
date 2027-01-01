// src/features/hr/pages/hr.audit-logs.page.tsx

import { useThemeRadii } from "@/design-system/stores/theme-store";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { TableFilterBar } from "@/features/shared/components/table-filter-bar";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useAuditLogsQuery } from "@/features/hr/hooks/use-audit-logs.query";
import type {
  AuditLogItem,
  AuditLogLevel,
} from "@/shared/types/audit-log.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { useMemo, useState } from "react";

const LEVEL_META: Record<
  AuditLogLevel,
  { label: string; colorPalette: string }
> = {
  info: { label: "Info", colorPalette: "blue" },
  warning: { label: "Peringatan", colorPalette: "orange" },
  critical: { label: "Sensitif", colorPalette: "red" },
};

const COLUMNS: DataViewTableColumn<AuditLogItem>[] = [
  { key: "createdAt", th: "Waktu", accessor: "createdAt", width: "160px" },
  {
    key: "actorName",
    th: "Pelaku",
    accessor: "actorName",
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.actorName}</P>,
  },
  { key: "module", th: "Modul", accessor: "module", width: "130px" },
  {
    key: "action",
    th: "Aktivitas",
    accessor: "action",
    width: "minmax(240px, 1fr)",
  },
  {
    key: "level",
    th: "Level",
    accessor: "level",
    align: "start",
    width: "120px",
    cell: (row) => {
      const meta = LEVEL_META[row.level];
      return (
        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      );
    },
  },
];

export function HrAuditLogsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = useAuditLogsQuery({
    page,
    pageSize,
    search,
  });
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;
  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [],
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Audit Log"}
        description={
          "Jejak audit polimorfik seluruh aktivitas sensitif dan perubahan data."
        }
      />
      <VStack
        flex={1}
        w={"full"}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        {(!(!isLoading && items.length === 0) || Boolean(search.trim())) && (
          <TableFilterBar
            search={search}
            onSearchChange={(v) => {
              setSearch(v);
              setPage(1);
            }}
            searchPlaceholder={"Cari data..."}
            hasActiveFilters={Boolean(search.trim())}
            onResetFilters={() => {
              ((v) => {
                setSearch(v);
                setPage(1);
              })("");
              setPage(1);
            }}
          />
        )}

        {isLoading && (
          <VStack flex={1} minH={"260px"} p={4} w={"full"}>
            <Skeleton flex={1} minH={"260px"} w={"full"} />
          </VStack>
        )}

        {!isLoading && items.length === 0 && Boolean(search.trim()) && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoResult query={search.trim() || "filter"}>
              <Button
                variant={"ghost"}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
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

        {!isLoading && items.length === 0 && !search.trim() && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoData
              title={"Belum ada audit log"}
              description={
                "Seluruh aktivitas perubahan data penting akan tercatat secara otomatis di sini."
              }
            />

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

        {!isLoading && items.length > 0 && (
          <>
            <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
              <DataViewTable.Root
                data={dataList.data}
                columns={dataList.columns}
              >
                <DataViewTable.Header />
                <DataViewTable.Body />
              </DataViewTable.Root>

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
              currentDataLength={items.length}
              totalData={pagination?.totalItems ?? items.length}
              totalPage={pagination?.totalPages ?? 1}
              setPage={setPage}
              setPageSize={(nextSize) => {
                setPageSize(nextSize);
                setPage(1);
              }}
            />
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
