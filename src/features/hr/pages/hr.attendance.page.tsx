// src/features/hr/pages/hr.attendance.page.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useAttendanceListQuery,
  useAttendanceSummaryQuery,
} from "@/features/hr/hooks/use-attendance.query";
import type { AttendanceRecord } from "@/features/hr/types/attendance.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<AttendanceRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "shiftName", th: "Shift", accessor: "shiftName", width: "130px" },
  { key: "clockIn", th: "Masuk", accessor: "clockIn", width: "90px" },
  { key: "clockOut", th: "Pulang", accessor: "clockOut", width: "90px" },
  { key: "branchName", th: "Cabang", accessor: "branchName", width: "150px" },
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

export function HrAttendancePage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const { data: stats = [] } = useAttendanceSummaryQuery();
  const { data, isLoading, isFetching } = useAttendanceListQuery({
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
        title={"Presensi"}
        description={"Ringkasan kehadiran harian seluruh karyawan."}
      />
      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {stats.map((item) => (
            <StatCard.Root key={item.label}>
              <StatCard.Header>
                <StatCard.Label>{item.label}</StatCard.Label>

                {item.badge && (
                  <Badge
                    variant={"subtle"}
                    colorPalette={item.badgeColorPalette ?? "neutral"}
                  >
                    {item.badge}
                  </Badge>
                )}
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value
                  primary={item.primary}
                  colorPalette={item.valueColorPalette}
                >
                  {item.value}
                </StatCard.Value>

                {item.helper && (
                  <StatCard.Helper>{item.helper}</StatCard.Helper>
                )}
              </StatCard.Body>

              {(item.progress !== undefined || item.trend) && (
                <StatCard.Footer flexDir={"column"} align={"stretch"} gap={2}>
                  {item.progress !== undefined && (
                    <Progress.Root
                      value={item.progress}
                      colorPalette={item.progressColorPalette ?? "blue"}
                      w={"full"}
                    >
                      <Progress.Track>
                        <Progress.Range />
                      </Progress.Track>
                    </Progress.Root>
                  )}

                  {item.trend && (
                    <Sparkline
                      data={[...item.trend]}
                      dataKey={"value"}
                      color={item.trendColor}
                      width={"full"}
                      height={"36px"}
                    />
                  )}
                </StatCard.Footer>
              )}
            </StatCard.Root>
          ))}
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
          emptyTitle={"Belum ada rekap presensi"}
          emptyDescription={
            "Rekap kehadiran harian karyawan akan muncul setelah ada data presensi."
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
