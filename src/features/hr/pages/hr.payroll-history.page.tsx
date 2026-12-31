// src/features/hr/pages/hr.payroll-history.page.tsx

import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { usePayrollHistoryQuery } from "@/features/hr/hooks/use-payroll.query";
import type { PayrollHistoryRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { formatNumber } from "@/shared/utils/formatter/number.formatter";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<PayrollHistoryRecord>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  { key: "paidAt", th: "Tanggal Bayar", accessor: "paidAt", width: "140px" },
  {
    key: "slips",
    th: "Slip Terbit",
    accessor: "slips",
    align: "end",
    width: "110px",
  },
  {
    key: "totalNet",
    th: "Total Netto",
    accessor: "totalNet",
    align: "end",
    width: "180px",
    cell: (row) => `Rp ${formatNumber(row.totalNet, { locale: "id-ID" })}`,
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

export function HrPayrollHistoryPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = usePayrollHistoryQuery({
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
          key: "download",
          label: "Unduh Rekap CSV",
          icon: DownloadSimpleIcon,
          onClick: (row: PayrollHistoryRecord) => {
            exportRowsToCsv(
              [
                "Periode",
                "Tanggal Bayar",
                "Jumlah Slip",
                "Total Netto",
                "Status",
              ],
              [[row.period, row.paidAt, row.slips, row.totalNet, row.status]],
              `payroll-${row.id}.csv`,
            );
          },
        },
      ] as DataViewItemActionsGenerator<PayrollHistoryRecord>[],
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Riwayat & Slip"}
        description={"Arsip payroll periode final dan ekspor rekap."}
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
        emptyTitle={"Belum ada riwayat payroll"}
        emptyDescription={
          "Batch payroll yang telah difinalisasi beserta slip gaji akan tampil di sini."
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
