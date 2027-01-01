// src/features/hr/pages/hr.data-transfer.page.tsx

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
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateDataExportMutation,
  useDataTransferEntitiesQuery,
  useDataTransferJobsQuery,
} from "@/features/hr/hooks/use-data-transfer.query";
import type { DataTransferJobRecord } from "@/features/hr/types/data-transfer.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import {
  ClockCounterClockwiseIcon,
  DatabaseIcon,
  DownloadSimpleIcon,
  UploadSimpleIcon,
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
          <StatCard.Root>
            <StatCard.Header>
              <StatCard.Label>{"Entitas Didukung"}</StatCard.Label>

              <StatCard.Icon icon={DatabaseIcon} primary={true} />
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

              <StatCard.Icon icon={ClockCounterClockwiseIcon} />
            </StatCard.Header>

            <StatCard.Body>
              <StatCard.Value>
                {String(pagination?.totalItems ?? items.length)}
              </StatCard.Value>

              <StatCard.Helper>{"Tercatat di Audit Log"}</StatCard.Helper>
            </StatCard.Body>
          </StatCard.Root>
        </SimpleGrid>
        <MasterTableShell
          search={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          isLoading={isLoading}
          isFetching={isFetching}
          page={page}
          pageSize={pageSize}
          currentDataLength={items.length}
          totalData={pagination?.totalItems ?? items.length}
          totalPage={pagination?.totalPages ?? 1}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          emptyTitle={"Belum ada riwayat impor atau ekspor"}
          emptyDescription={
            "Aktivitas unduh template, impor massal, dan ekspor data akan tampil di sini."
          }
        >
          <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
        </MasterTableShell>
      </VStack>
    </AppContentContainer>
  );
}
