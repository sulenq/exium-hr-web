// src/features/hr/pages/hr.reports-attendance.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import { useAttendanceReportsQuery } from "@/features/hr/hooks/use-reports.query";
import type { AttendanceReportRecord } from "@/features/hr/types/reports.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<AttendanceReportRecord>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    align: "end",
    width: "120px",
  },
  {
    key: "attendanceRateLabel",
    th: "Tingkat Hadir",
    accessor: "attendanceRate",
    align: "end",
    width: "140px",
  },
];

export function HrReportsAttendancePage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = useAttendanceReportsQuery({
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
          label: "Unduh CSV",
          icon: DownloadSimpleIcon,
          onClick: (row: AttendanceReportRecord) => {
            exportRowsToCsv(
              ["Periode", "Jumlah Karyawan", "Tingkat Hadir"],
              [[row.period, row.employees, row.attendanceRateLabel]],
              `laporan-kehadiran-${row.id}.csv`,
            );
          },
        },
      ] as DataViewItemActionsGenerator<AttendanceReportRecord>[],
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Laporan Kehadiran"}
        description={
          "Rekapitulasi bulanan tingkat kehadiran dan keterlambatan."
        }
        actions={
          <Button
            variant={"outline"}
            onClick={() => {
              exportRowsToCsv(
                ["Periode", "Jumlah Karyawan", "Tingkat Hadir"],
                items.map((r) => [
                  r.period,
                  r.employees,
                  r.attendanceRateLabel,
                ]),
                "laporan-kehadiran-rekap.csv",
              );
            }}
          >
            <AppIcon icon={DownloadSimpleIcon} />
            {"Ekspor CSV"}
          </Button>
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
        emptyTitle={"Belum ada data laporan kehadiran"}
        emptyDescription={
          "Rekap laporan kehadiran akan tampil setelah data presensi tersedia."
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
