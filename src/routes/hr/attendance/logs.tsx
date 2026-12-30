// src/routes/hr/attendance/logs.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    employee: "Alya Putri Rahma",
    date: "2026-12-29",
    dateLabel: "29 Des 2026",
    clockIn: "07:54",
    clockOut: "16:12",
    duration: "8j 18m",
    status: "Valid",
    colorPalette: "green",
  },
  {
    id: "2",
    employee: "Budi Santoso",
    date: "2026-12-29",
    dateLabel: "29 Des 2026",
    clockIn: "08:11",
    clockOut: "16:25",
    duration: "8j 14m",
    status: "Terlambat",
    colorPalette: "orange",
  },
  {
    id: "3",
    employee: "Dimas Saputra",
    date: "2026-12-29",
    dateLabel: "29 Des 2026",
    clockIn: "07:59",
    clockOut: "16:04",
    duration: "8j 05m",
    status: "Valid",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P>{row.dateLabel}</P>,
  },
  {
    key: "clockIn",
    th: "Masuk",
    accessor: "clockIn",
    dataType: "time",
    align: "center",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Pulang",
    accessor: "clockOut",
    dataType: "time",
    align: "center",
    width: "100px",
  },
  {
    key: "duration",
    th: "Durasi",
    accessor: "duration",
    align: "end",
    width: "110px",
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

export const Route = createFileRoute("/hr/attendance/logs")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Log Presensi"}</Heading>
          <P color={"fg.muted"}>
            {"Catatan mentah clock-in dan clock-out karyawan."}
          </P>
        </VStack>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root data={ITEMS} columns={COLUMNS}>
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={ITEMS.length}
            totalData={ITEMS.length}
          />
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
