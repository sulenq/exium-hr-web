// src/routes/hr/employees/documents.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { DownloadSimpleIcon, UploadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const DOCUMENT_RECORDS = [
  {
    id: "edoc-1",
    employee: "Alya Putri Rahma",
    document: "Kontrak Kerja PKWTT",
    expiry: "Permanen",
    status: "Aktif",
    colorPalette: "green",
  },
  {
    id: "edoc-2",
    employee: "Dimas Saputra",
    document: "Kontrak Kerja PKWT 1 Tahun",
    expiry: "31 Jan 2027",
    status: "Akan Berakhir",
    colorPalette: "orange",
  },
];

const DOCUMENT_COLUMNS: DataViewTableColumn<
  (typeof DOCUMENT_RECORDS)[number]
>[] = [
  {
    key: "document",
    th: "Dokumen",
    accessor: "document",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.document}</P>,
  },
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "190px",
  },
  {
    key: "expiry",
    th: "Berlaku Sampai",
    accessor: "expiry",
    width: "160px",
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
  (typeof DOCUMENT_RECORDS)[number]
>[] = [
  {
    key: "download",
    label: "Unduh",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh ${row.document} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/employees/documents")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Dokumen & Kontrak"}</Heading>

            <P color={"fg.muted"}>
              {"Arsip kontrak kerja, SK, dan dokumen kepatuhan karyawan."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={UploadSimpleIcon} />

            {"Unggah Dokumen"}
          </Button>
        </HStack>

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={DOCUMENT_RECORDS}
            columns={DOCUMENT_COLUMNS}
            itemActions={DOCUMENT_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DOCUMENT_RECORDS.length}
            totalData={DOCUMENT_RECORDS.length}
          />
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
