// src/features/hr/pages/hr.audit-logs.page.tsx

import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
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
        emptyTitle={"Belum ada audit log"}
        emptyDescription={
          "Seluruh aktivitas perubahan data penting akan tercatat secara otomatis di sini."
        }
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
    </AppContentContainer>
  );
}
