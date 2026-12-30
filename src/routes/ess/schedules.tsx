// src/routes/ess/schedules.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/ess/schedules")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Jadwal Saya"}
          description={"Lihat jadwal shift dan jam kerja Anda minggu ini."}
        />

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {DUMMY_SCHEDULE_SUMMARY.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {item.label}
              </P>

              <Heading size={"lg"}>{item.value}</Heading>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {item.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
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
      </AppContentContainer>
    </EssAppShell>
  );
}
