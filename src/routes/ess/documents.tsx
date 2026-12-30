// src/routes/ess/documents.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_DOCUMENT_ITEMS } from "@/shared/constants/dummy-data/ess/documents.dummy";

const DOCUMENT_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_DOCUMENT_ITEMS)[number]
>[] = [
  {
    key: "name",
    th: "Nama Dokumen",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "category",
    th: "Kategori",
    accessor: "category",
    sortable: true,
    width: "140px",
  },
  {
    key: "size",
    th: "Ukuran",
    accessor: "size",
    align: "end",
    width: "110px",
  },
  {
    key: "updatedAt",
    th: "Diperbarui",
    accessor: "updatedAt",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P>{row.updatedAtLabel}</P>,
  },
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

const DOCUMENT_ACTIONS: DataViewItemActionsGenerator<
  (typeof DUMMY_DOCUMENT_ITEMS)[number]
>[] = [
  {
    key: "download",
    label: "Unduh",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh ${row.name} (demo)`);
    },
  },
];

export const Route = createFileRoute("/ess/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Dokumen"}
          description={
            "Akses kontrak kerja, surat keterangan, dan sertifikat pribadi Anda."
          }
        />

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_DOCUMENT_ITEMS}
            columns={DOCUMENT_COLUMNS}
            itemActions={DOCUMENT_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_DOCUMENT_ITEMS.length}
            totalData={DUMMY_DOCUMENT_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
