// src/routes/ess/business-trips.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "bt-1",
    destination: "Bandung (Site Klien A)",
    period: "6 – 8 Jan 2027",
    purpose: "Audit operasional lapangan",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "bt-2",
    destination: "Surabaya",
    period: "10 – 11 Des 2026",
    purpose: "Koordinasi cabang",
    status: "Selesai",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "destination",
    th: "Tujuan",
    accessor: "destination",
    sortable: true,
    width: "220px",
    cell: (row) => <P fontWeight={"medium"}>{row.destination}</P>,
  },
  { key: "period", th: "Tanggal", accessor: "period", width: "160px" },
  {
    key: "purpose",
    th: "Keperluan",
    accessor: "purpose",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/ess/business-trips")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Perjalanan Dinas"}
          description={"Ajukan SPPD dan pantau status perjalanan dinas Anda."}
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Ajukan SPPD"}
            </Button>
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
    </EssAppShell>
  );
}
