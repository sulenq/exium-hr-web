// src/features/hr/pages/hr.attendance-patrol.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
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
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import {
  ContextPanel,
  useContextPanel,
} from "@/design-system/components/overlay/context-panel/context-panel";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { usePatrolListQuery } from "@/features/hr/hooks/use-attendance.query";
import type { PatrolSessionRecord } from "@/features/hr/types/attendance.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { EyeIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<PatrolSessionRecord>[] = [
  {
    key: "guardName",
    th: "Petugas",
    accessor: "guardName",
    sortable: true,
    width: "180px",
    cell: (row) => <P fontWeight={"medium"}>{row.guardName}</P>,
  },
  { key: "siteName", th: "Client Site", accessor: "siteName", width: "170px" },
  {
    key: "routeLabel",
    th: "Rute Sekuensial",
    accessor: "routeLabel",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "progress",
    th: "Progres",
    accessor: "progress",
    align: "end",
    width: "100px",
  },
  {
    key: "syncStatus",
    th: "Status",
    accessor: "syncStatus",
    align: "start",
    width: "160px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.syncStatus}
      </Badge>
    ),
  },
];

export function HrAttendancePatrolPage() {
  // Stores
  const radii = useThemeRadii();

  const { open } = useContextPanel();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = usePatrolListQuery({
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
      itemActions: [
        {
          key: "detail",
          label: "Detail Rute",
          icon: EyeIcon,
          onClick: (row: PatrolSessionRecord) => {
            open(
              <>
                <ContextPanel.Header>
                  <ContextPanel.Title>
                    {`Patroli • ${row.guardName}`}
                  </ContextPanel.Title>
                </ContextPanel.Header>
                <ContextPanel.Body p={0}>
                  <VStack gap={3} py={4} w={"full"}>
                    <P fontSize={"sm"} color={"fg.muted"} px={4}>
                      {`${row.siteName} • Progres ${row.progress}`}
                    </P>
                    {row.checkpoints.map((cp) => (
                      <VStack key={cp.order} px={4} py={2} gap={0.5} w={"full"}>
                        <P fontWeight={"medium"}>{`${cp.order}. ${cp.name}`}</P>
                        <P fontSize={"xs"} color={"fg.subtle"}>
                          {cp.scannedAt
                            ? `Scan: ${cp.scannedAt} • ${cp.synced ? "Tersinkron" : "Menunggu Sync"}`
                            : "Belum di-scan"}
                        </P>
                      </VStack>
                    ))}
                  </VStack>
                </ContextPanel.Body>
              </>,
              { maxW: "400px" },
            );
          },
        },
      ] as DataViewItemActionsGenerator<PatrolSessionRecord>[],
    }),
    [items, open],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Patroli & Checkpoint"}
        description={
          "Monitoring check-in sekuensial petugas lapangan dan status sinkronisasi offline."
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
          <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
            <SearchInput
              value={search}
              onChange={(e) => {
                ((v) => {
                  setSearch(v);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari data..."}
            />

            {Boolean(search.trim()) && (
              <Button
                variant={"ghost"}
                flexShrink={0}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset"}
              </Button>
            )}
          </ActionHeaderScrollContainer>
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
              title={"Belum ada sesi patroli"}
              description={
                "Sesi patroli dan hasil scan checkpoint dari ESS akan tampil di sini."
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
                itemActions={dataList.itemActions}
                withStickyMenu={true}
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
