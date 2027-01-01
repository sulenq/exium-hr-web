// src/features/hr/pages/hr.payroll.page.tsx

import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  usePayrollOverviewQuery,
  usePayrollSummaryQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { PayrollOverviewRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { formatNumber } from "@/shared/utils/formatter/number.formatter";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<PayrollOverviewRecord>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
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
  { key: "paidAt", th: "Tanggal Bayar", accessor: "paidAt", width: "140px" },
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

export function HrPayrollPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data: stats = [] } = usePayrollSummaryQuery();
  const { data, isLoading, isFetching } = usePayrollOverviewQuery({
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
        title={"Proses Payroll"}
        description={"Ringkasan penggajian bulanan dan status periode."}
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
          emptyTitle={"Belum ada data payroll"}
          emptyDescription={
            "Data ringkasan penggajian akan tampil setelah batch payroll dibuat."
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
