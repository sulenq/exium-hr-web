// src/features/hr/pages/hr.schedules-roster.page.tsx

import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { useSchedulesRosterQuery } from "@/features/hr/hooks/use-schedules.query";
import type { RosterDaySummary } from "@/features/hr/types/schedules.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<RosterDaySummary>[] = [
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "date",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "morning",
    th: "Shift Pagi",
    accessor: "morning",
    align: "end",
    width: "120px",
  },
  {
    key: "afternoon",
    th: "Shift Siang",
    accessor: "afternoon",
    align: "end",
    width: "120px",
  },
  {
    key: "off",
    th: "Libur / Off",
    accessor: "off",
    align: "end",
    width: "120px",
  },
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

export function HrSchedulesRosterPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(31);
  const { data, isLoading, isFetching } = useSchedulesRosterQuery({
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
        title={"Roster Matrix (1–31)"}
        description={
          "Distribusi jadwal shift harian per client site untuk deteksi pos kosong."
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
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
    </AppContentContainer>
  );
}
