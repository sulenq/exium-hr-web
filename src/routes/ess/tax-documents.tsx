// src/routes/ess/tax-documents.tsx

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
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "tax-1",
    name: "Bukti Potong 1721-A1",
    period: "Tahun 2026",
    status: "Tersedia",
    colorPalette: "green",
  },
  {
    id: "tax-2",
    name: "Kartu BPJS Kesehatan",
    period: "Aktif",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
  {
    id: "tax-3",
    name: "Kartu BPJS Ketenagakerjaan",
    period: "Aktif",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Dokumen",
    accessor: "name",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  { key: "period", th: "Periode", accessor: "period", width: "160px" },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

const ACTIONS: DataViewItemActionsGenerator<(typeof ITEMS)[number]>[] = [
  {
    key: "download",
    label: "Unduh PDF",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh ${row.name} (demo)`);
    },
  },
];

export const Route = createFileRoute("/ess/tax-documents")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"BPJS & Pajak"}
          description={"Akses bukti potong 1721-A1 dan kartu BPJS Anda."}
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
