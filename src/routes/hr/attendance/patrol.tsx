// src/routes/hr/attendance/patrol.tsx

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
    id: "pt-1",
    guard: "Hendra Gunawan",
    site: "Site Klien A",
    checkpoint: "Pos 1 → Pos 2 → Pos 3",
    progress: "2 / 3",
    sync: "Menunggu Sync (1)",
    colorPalette: "orange",
  },
  {
    id: "pt-2",
    guard: "Joko Widodo",
    site: "Site Klien B",
    checkpoint: "Pos A → Pos B → Pos C",
    progress: "3 / 3",
    sync: "Lengkap",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "guard",
    th: "Petugas",
    accessor: "guard",
    sortable: true,
    width: "180px",
    cell: (row) => <P fontWeight={"medium"}>{row.guard}</P>,
  },
  { key: "site", th: "Client Site", accessor: "site", width: "160px" },
  {
    key: "checkpoint",
    th: "Rute Sekuensial",
    accessor: "checkpoint",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "progress",
    th: "Progres",
    accessor: "progress",
    align: "center",
    width: "110px",
  },
  {
    key: "sync",
    th: "Status",
    accessor: "sync",
    align: "start",
    width: "160px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.sync}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/attendance/patrol")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Patroli & Checkpoint"}
          description={
            "Monitoring check-in sekuensial petugas lapangan/satpam per client site (draft UI)."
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
