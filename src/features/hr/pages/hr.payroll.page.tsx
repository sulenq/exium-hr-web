// src/features/hr/pages/hr.payroll.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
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
  // Stores
  const radii = useThemeRadii();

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
                title={"Belum ada data payroll"}
                description={
                  "Data ringkasan penggajian akan tampil setelah batch payroll dibuat."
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
