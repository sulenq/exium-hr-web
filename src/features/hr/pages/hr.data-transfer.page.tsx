// src/features/hr/pages/hr.data-transfer.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { StatCard } from "@/features/shared/components/stat-card";
import { DUMMY_DATA_TRANSFER_LOGS } from "@/shared/constants/dummy-data/hr/operations/data-transfer.dummy";
import { DownloadSimpleIcon, UploadSimpleIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_DATA_TRANSFER_LOGS)[number]
>[] = [
  {
    key: "timestamp",
    th: "Waktu",
    accessor: "timestamp",
    width: "180px",
  },
  {
    key: "direction",
    th: "Aksi",
    accessor: "direction",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.directionPalette}>
        {row.direction}
      </Badge>
    ),
  },
  {
    key: "entity",
    th: "Entitas & File",
    accessor: "entity",
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <VStack gap={1}>
        <P fontWeight={"medium"}>{row.entity}</P>

        <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
          {row.fileName}
        </P>
      </VStack>
    ),
  },
  {
    key: "rowsSummary",
    th: "Hasil",
    accessor: "rowsSummary",
    width: "170px",
  },
  {
    key: "actor",
    th: "Dilakukan oleh",
    accessor: "actor",
    width: "190px",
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

export function HrDataTransferPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Pusat Impor & Ekspor"}
        description={
          "Data terbuka & interoperabel: unggah massal Excel/CSV (dengan preview error) dan ekspor data HR lengkap tercatat di audit log."
        }
        actions={
          <HStack gap={2}>
            <Button
              variant={"outline"}
              onClick={() => {
                toast.info("Unduh template Excel/CSV — demo");
              }}
            >
              <AppIcon icon={DownloadSimpleIcon} />
              {"Ekspor / Template"}
            </Button>

            <Button
              primary={true}
              variant={"ghost"}
              onClick={() => {
                toast.info("Buka Import Wizard (CSV/XLSX) — demo");
              }}
            >
              <AppIcon icon={UploadSimpleIcon} />
              {"Impor Data"}
            </Button>
          </HStack>
        }
      />

      <SimpleGrid minChildWidth={"220px"} gap={2} w={"full"}>
        <StatCard
          label={"Entitas Didukung"}
          value={"8 modul"}
          helper={
            "Karyawan, Site, Roster, Presensi, Cuti, Lembur, Payroll, PTKP"
          }
        />

        <StatCard
          label={"Riwayat Bulan Ini"}
          value={"3 aktivitas"}
          helper={"Semua tercatat otomatis di Audit Log"}
        />
      </SimpleGrid>

      <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
        <DataViewTable.Root data={DUMMY_DATA_TRANSFER_LOGS} columns={COLUMNS}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_DATA_TRANSFER_LOGS.length}
          totalData={DUMMY_DATA_TRANSFER_LOGS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
