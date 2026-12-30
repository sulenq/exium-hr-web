// src/routes/hr/audit-logs.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "al-1",
    timestamp: "2026-12-30 14:12",
    actor: "Alya Putri Rahma",
    module: "Payroll",
    action: "Mengubah komponen gaji Budi Santoso",
    severity: "Sensitif",
    colorPalette: "red",
  },
  {
    id: "al-2",
    timestamp: "2026-12-30 10:45",
    actor: "Budi Santoso",
    module: "Karyawan",
    action: "Menyetujui perubahan alamat Dimas Saputra",
    severity: "Info",
    colorPalette: "blue",
  },
  {
    id: "al-3",
    timestamp: "2026-12-29 17:02",
    actor: "Sistem",
    module: "Presensi",
    action: "Sinkronisasi 14 log patroli offline dari Site Klien A",
    severity: "Info",
    colorPalette: "neutral",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "timestamp",
    th: "Waktu",
    accessor: "timestamp",
    width: "160px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"}>
        {row.timestamp}
      </P>
    ),
  },
  {
    key: "actor",
    th: "Pelaku",
    accessor: "actor",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.actor}</P>,
  },
  {
    key: "module",
    th: "Modul",
    accessor: "module",
    sortable: true,
    width: "120px",
  },
  {
    key: "action",
    th: "Aktivitas",
    accessor: "action",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "severity",
    th: "Level",
    accessor: "severity",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.severity}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/audit-logs")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Audit Log"}
          description={
            "Jejak aktivitas sensitif sistem, perubahan gaji, data karyawan, dan sinkronisasi."
          }
        />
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
      </AppContentContainer>
    </HrAppShell>
  );
}
