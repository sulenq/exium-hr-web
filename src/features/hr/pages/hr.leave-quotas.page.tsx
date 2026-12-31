// src/features/hr/pages/hr.leave-quotas.page.tsx

import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { useLeaveQuotasQuery } from "@/features/hr/hooks/use-leave.query";
import type { LeaveQuotaRecord } from "@/features/hr/types/leave.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<LeaveQuotaRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employeeName}</P>,
  },
  { key: "department", th: "Divisi", accessor: "department", width: "180px" },
  {
    key: "used",
    th: "Terpakai",
    accessor: "used",
    align: "end",
    width: "100px",
  },
  {
    key: "remaining",
    th: "Sisa",
    accessor: "remaining",
    align: "end",
    width: "100px",
  },
  {
    key: "total",
    th: "Kuota",
    accessor: "total",
    align: "end",
    width: "100px",
  },
];

export function HrLeaveQuotasPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = useLeaveQuotasQuery({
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
        title={"Kuota Cuti"}
        description={"Saldo cuti tahunan per karyawan."}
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
