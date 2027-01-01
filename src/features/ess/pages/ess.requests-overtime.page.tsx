// src/features/ess/pages/ess.requests-overtime.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { Sparkline } from "@/design-system/components/chart/sparkline/sparkline";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Progress } from "@/design-system/components/feedback/progress/progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import {
  DUMMY_OVERTIME_SUMMARY,
  DUMMY_OVERTIME_REQUESTS,
} from "@/shared/constants/dummy-data/ess/requests/overtime.dummy";

const OVERTIME_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_OVERTIME_REQUESTS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "timeRange",
    th: "Rentang Jam",
    accessor: "timeRange",
    width: "140px",
  },
  {
    key: "hours",
    th: "Durasi",
    accessor: "hours",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.hours} jam`}</P>,
  },
  {
    key: "note",
    th: "Keterangan",
    accessor: "note",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function EssRequestsOvertimePage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Lembur"}
        description={
          "Pantau riwayat lembur Anda. Pengajuan mandiri aktif di P1 (sementara diinput manual oleh HR)."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            disabled={true}
            tooltip={"Sementara diinput manual oleh HR (aktif di P1)"}
          >
            <AppIcon icon={PlusIcon} />

            {"Ajukan Lembur"}
          </Button>
        }
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_OVERTIME_SUMMARY.map((item) => (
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
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={DUMMY_OVERTIME_REQUESTS}
            columns={OVERTIME_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_OVERTIME_REQUESTS.length}
            totalData={DUMMY_OVERTIME_REQUESTS.length}
          />
        </VStack>
      </VStack>
    </AppContentContainer>
  );
}
