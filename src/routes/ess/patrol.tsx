// src/routes/ess/patrol.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { CheckCircleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "cp-1",
    order: 1,
    checkpoint: "Pos 1 — Gerbang Utama",
    site: "Site Klien A",
    time: "22:05",
    sync: "Tersinkron",
    colorPalette: "green",
  },
  {
    id: "cp-2",
    order: 2,
    checkpoint: "Pos 2 — Lobby Timur",
    site: "Site Klien A",
    time: "22:18",
    sync: "Antrean Offline",
    colorPalette: "orange",
  },
  {
    id: "cp-3",
    order: 3,
    checkpoint: "Pos 3 — Area Parkir B",
    site: "Site Klien A",
    time: "-",
    sync: "Belum Check-in",
    colorPalette: "neutral",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "order",
    th: "Urutan",
    accessor: "order",
    dataType: "number",
    align: "center",
    width: "90px",
  },
  {
    key: "checkpoint",
    th: "Checkpoint",
    accessor: "checkpoint",
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.checkpoint}</P>,
  },
  { key: "site", th: "Site / Klien", accessor: "site", width: "160px" },
  {
    key: "time",
    th: "Waktu Scan",
    accessor: "time",
    align: "center",
    width: "120px",
  },
  {
    key: "sync",
    th: "Status Sinkron",
    accessor: "sync",
    align: "start",
    width: "150px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.sync}
      </Badge>
    ),
  },
];

const ACTIONS: DataViewItemActionsGenerator<(typeof ITEMS)[number]>[] = [
  {
    key: "checkin",
    label: "Check-in Pos",
    icon: CheckCircleIcon,
    hidden: (row) => row.sync !== "Belum Check-in",
    onClick: (row) => {
      toast.info(`Check-in ${row.checkpoint} (demo offline queue)`);
    },
  },
];

export const Route = createFileRoute("/ess/patrol")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Patroli / Checkpoint"}
          description={
            "Check-in sekuensial per pos patroli dengan dukungan antrean offline (draft UI)."
          }
        />
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={ITEMS}
            columns={COLUMNS}
            itemActions={ACTIONS}
            withNumbering={false}
          >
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
    </EssAppShell>
  );
}
