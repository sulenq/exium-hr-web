// src/features/hr/pages/hr.data-transfer.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import {
  useThemeColorPalette,
  useThemeRadii,
} from "@/design-system/stores/theme-store";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import {
  useCreateDataExportMutation,
  useDataTransferEntitiesQuery,
  useDataTransferJobsQuery,
} from "@/features/hr/hooks/use-data-transfer.query";
import type { DataTransferJobRecord } from "@/features/hr/types/data-transfer.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { pickChartPalettes } from "@/shared/utils/style/chart-palette.utils";
import {
  ClockCounterClockwiseIcon,
  DatabaseIcon,
  DownloadSimpleIcon,
  UploadSimpleIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<DataTransferJobRecord>[] = [
  { key: "timestamp", th: "Waktu", accessor: "timestamp", width: "170px" },
  {
    key: "direction",
    th: "Aksi",
    accessor: "direction",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.directionPalette}>
        {row.direction}
      </Badge>
    ),
  },
  {
    key: "entity",
    th: "Entitas & File",
    accessor: "entity",
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <>
        <P fontWeight={"medium"}>{row.entity}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {row.fileName}
        </P>
      </>
    ),
  },
  { key: "rowsSummary", th: "Hasil", accessor: "rowsSummary", width: "160px" },
  { key: "actor", th: "Dilakukan oleh", accessor: "actor", width: "170px" },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrDataTransferPage() {
  // Stores
  const radii = useThemeRadii();
  const themeColorPalette = useThemeColorPalette();
  const [, secondaryPalette] = pickChartPalettes(themeColorPalette, 2);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data: entities = [] } = useDataTransferEntitiesQuery();
  const { data, isLoading, isFetching } = useDataTransferJobsQuery({
    page,
    pageSize,
    search,
  });
  const exportMutation = useCreateDataExportMutation();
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
        title={"Pusat Impor & Ekspor"}
        description={
          "Interoperabilitas data terbuka: unduh template, impor massal, dan ekspor CSV/XLSX."
        }
        actions={
          <HStack gap={2}>
            <Button
              variant={"outline"}
              onClick={async () => {
                await exportMutation.mutateAsync({
                  entity: "employees",
                  format: "csv",
                });
                exportRowsToCsv(
                  ["nip", "name", "role", "department", "branch"],
                  [],
                  "template-employees.csv",
                );
                toast.success("Template CSV karyawan berhasil diunduh.");
              }}
            >
              <AppIcon icon={DownloadSimpleIcon} />
              {"Ekspor / Template"}
            </Button>
            <Button
              primary={true}
              variant={"ghost"}
              onClick={() => {
                toast.info(
                  "Wizard impor terhubung ke /api/v1/hr/data-transfer/imports/preview.",
                );
              }}
            >
              <AppIcon icon={UploadSimpleIcon} />
              {"Impor Data"}
            </Button>
          </HStack>
        }
      />
      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          <StatCard.Root variant={"solid"} primary={true}>
            <StatCard.Header>
              <StatCard.Label>{"Entitas Didukung"}</StatCard.Label>

              <StatCard.Icon icon={DatabaseIcon} />
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>{String(entities.length)}</StatCard.Value>

              <StatCard.Helper>
                {"Karyawan, Site, Presensi, Cuti"}
              </StatCard.Helper>
            </StatCard.Body>
          </StatCard.Root>

          <StatCard.Root>
            <StatCard.Header>
              <StatCard.Label>{"Total Aktivitas"}</StatCard.Label>

              <StatCard.Icon
                icon={ClockCounterClockwiseIcon}
                colorPalette={secondaryPalette}
              />
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>
                {String(pagination?.totalItems ?? items.length)}
              </StatCard.Value>

              <StatCard.Helper>{"Tercatat di Audit Log"}</StatCard.Helper>
            </StatCard.Body>
          </StatCard.Root>
        </SimpleGrid>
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
                title={"Belum ada riwayat impor atau ekspor"}
                description={
                  "Aktivitas unduh template, impor massal, dan ekspor data akan tampil di sini."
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
      </VStack>
    </AppContentContainer>
  );
}
