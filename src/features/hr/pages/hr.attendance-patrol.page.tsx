// src/features/hr/pages/hr.attendance-patrol.page.tsx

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
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { usePatrolListQuery } from "@/features/hr/hooks/use-attendance.query";
import type { PatrolSessionRecord } from "@/features/hr/types/attendance.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { EyeIcon } from "@phosphor-icons/react";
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
                <ContextPanel.Header pl={{ base: 4, md: 2 }} pr={4}>
                  <P fontWeight={"semibold"} lineClamp={1}>
                    {`Patroli • ${row.guardName}`}
                  </P>
                </ContextPanel.Header>
                <ContextPanel.Body pl={{ base: 4, md: 0 }} pr={4} pt={2} pb={0}>
                  <VStack gap={3} w={"full"}>
                    <P fontSize={"sm"} color={"fg.muted"}>
                      {`${row.siteName} • Progres ${row.progress}`}
                    </P>
                    {row.checkpoints.map((cp) => (
                      <VStack
                        key={cp.order}
                        p={3}
                        bg={"bg.body"}
                        rounded={"md"}
                        gap={0.5}
                        w={"full"}
                      >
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
        emptyTitle={"Belum ada sesi patroli"}
        emptyDescription={
          "Sesi patroli dan hasil scan checkpoint dari ESS akan tampil di sini."
        }
      >
        <DataViewTable.Root
          data={dataList.data}
          columns={dataList.columns}
          itemActions={dataList.itemActions}
          withStickyMenu={true}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
    </AppContentContainer>
  );
}
