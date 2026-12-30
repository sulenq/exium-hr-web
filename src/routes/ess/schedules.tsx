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

const SCHEDULE_SUMMARY = [
  { label: "Total Shift Minggu Ini", value: "5 hari", helper: "40 jam kerja" },
  { label: "Hari Libur", value: "2 hari", helper: "Sabtu & Minggu" },
  { label: "Shift Dominan", value: "Pagi", helper: "08:00 – 16:00 WIB" },
] as const;

const WEEKLY_SCHEDULES = [
  {
    id: "sch-1",
    day: "Senin",
    date: "2026-12-29",
    dateLabel: "29 Des 2026",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-2",
    day: "Selasa",
    date: "2026-12-30",
    dateLabel: "30 Des 2026",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-3",
    day: "Rabu",
    date: "2026-12-31",
    dateLabel: "31 Des 2026",
    shift: "Shift Siang",
    hours: "13:00 – 21:00",
    location: "Kantor Pusat",
    colorPalette: "orange",
  },
  {
    id: "sch-4",
    day: "Kamis",
    date: "2027-01-01",
    dateLabel: "1 Jan 2027",
    shift: "Libur Nasional",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
  {
    id: "sch-5",
    day: "Jumat",
    date: "2027-01-02",
    dateLabel: "2 Jan 2027",
    shift: "Shift Pagi",
    hours: "08:00 – 16:00",
    location: "Kantor Pusat",
    colorPalette: "blue",
  },
  {
    id: "sch-6",
    day: "Sabtu",
    date: "2027-01-03",
    dateLabel: "3 Jan 2027",
    shift: "Off",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
  {
    id: "sch-7",
    day: "Minggu",
    date: "2027-01-04",
    dateLabel: "4 Jan 2027",
    shift: "Off",
    hours: "-",
    location: "-",
    colorPalette: "neutral",
  },
];

const SCHEDULE_COLUMNS: DataViewTableColumn<
  (typeof WEEKLY_SCHEDULES)[number]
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
          {SCHEDULE_SUMMARY.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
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

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={WEEKLY_SCHEDULES}
            columns={SCHEDULE_COLUMNS}
            getRowDim={(row) => row.hours === "-"}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={WEEKLY_SCHEDULES.length}
            totalData={WEEKLY_SCHEDULES.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
