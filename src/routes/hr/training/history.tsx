// src/routes/hr/training/history.tsx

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
    program: "Workshop Payroll & PPh 21 TER",
    date: "5 Des 2026",
    status: "Lulus",
    colorPalette: "green",
  },
  {
    id: "2",
    employee: "Budi Santoso",
    program: "Pelatihan K3 Dasar",
    date: "4 Nov 2026",
    status: "Lulus",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "190px",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "program",
    th: "Program",
    accessor: "program",
    width: "minmax(240px, 1fr)",
  },
  { key: "date", th: "Tanggal", accessor: "date", width: "140px" },
  {
    key: "status",
    th: "Hasil",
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

export const Route = createFileRoute("/hr/training/history")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Riwayat Diklat"}</Heading>
          <P color={"fg.muted"}>
            {"Arsip keikutsertaan dan kelulusan diklat karyawan."}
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
