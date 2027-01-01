// src/features/ess/pages/ess.schedules.page.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import {
  DUMMY_SCHEDULE_SUMMARY,
  DUMMY_WEEKLY_SCHEDULES,
} from "@/shared/constants/dummy-data/ess/schedules.dummy";

const SCHEDULE_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_WEEKLY_SCHEDULES)[number]
>[] = [
  {
    key: "day",
    th: "Hari",
    accessor: "day",
    width: "120px",
    cell: (row) => <P fontWeight={"medium"}>{row.day}</P>,
  },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "minmax(150px, 1fr)",
    cell: (row) => <P>{row.dateLabel}</P>,
  },
  {
    key: "hours",
    th: "Jam Kerja",
    accessor: "hours",
    width: "150px",
  },
  {
    key: "location",
    th: "Lokasi",
    accessor: "location",
    width: "160px",
  },
  {
    key: "shift",
    th: "Shift",
    accessor: "shift",
    sortable: true,
    align: "start",
    width: "150px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.shift}
      </Badge>
    ),
  },
];

export function EssSchedulesPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Jadwal Saya"}
        description={"Lihat jadwal shift dan jam kerja Anda minggu ini."}
      />

      <VStack flex={1} gap={4}>
        <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
          {DUMMY_SCHEDULE_SUMMARY.map((item) => (
            <StatCard.Root key={item.label}>
              <StatCard.Header>
                <StatCard.Label>{item.label}</StatCard.Label>
              </StatCard.Header>

              <StatCard.Body>
                <StatCard.Value>{item.value}</StatCard.Value>

                {item.helper && (
                  <StatCard.Helper>{item.helper}</StatCard.Helper>
                )}
              </StatCard.Body>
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
            data={DUMMY_WEEKLY_SCHEDULES}
            columns={SCHEDULE_COLUMNS}
            getRowDim={(row) => row.hours === "-"}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_WEEKLY_SCHEDULES.length}
            totalData={DUMMY_WEEKLY_SCHEDULES.length}
          />
        </VStack>
      </VStack>
    </AppContentContainer>
  );
}
