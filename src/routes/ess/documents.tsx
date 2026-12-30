// src/routes/ess/documents.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const DOCUMENT_ITEMS = [
  {
    id: "doc-1",
    name: "Kontrak Kerja PKWT 2026",
    category: "Kontrak",
    updatedAt: "2026-01-10",
    updatedAtLabel: "10 Jan 2026",
    size: "420 KB",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "doc-2",
    name: "Surat Keterangan Kerja",
    category: "Administrasi",
    updatedAt: "2026-08-18",
    updatedAtLabel: "18 Agu 2026",
    size: "180 KB",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
  {
    id: "doc-3",
    name: "Sertifikat Pelatihan K3",
    category: "Sertifikat",
    updatedAt: "2026-11-04",
    updatedAtLabel: "04 Nov 2026",
    size: "1.2 MB",
    status: "Terverifikasi",
    colorPalette: "blue",
  },
];

const DOCUMENT_COLUMNS: DataViewTableColumn<(typeof DOCUMENT_ITEMS)[number]>[] =
  [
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
  (typeof DOCUMENT_ITEMS)[number]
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
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Dokumen"}</Heading>

          <P color={"fg.muted"}>
            {
              "Akses kontrak kerja, surat keterangan, dan sertifikat pribadi Anda."
            }
          </P>
        </VStack>

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={DOCUMENT_ITEMS}
            columns={DOCUMENT_COLUMNS}
            itemActions={DOCUMENT_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DOCUMENT_ITEMS.length}
            totalData={DOCUMENT_ITEMS.length}
          />
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
