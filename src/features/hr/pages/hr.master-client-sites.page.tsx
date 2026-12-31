// src/features/hr/pages/hr.master-client-sites.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_HR_MASTER_CLIENT_SITES_ITEMS } from "@/shared/constants/dummy-data/hr/master/client-sites.dummy";
import { PlusIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_CLIENT_SITES_ITEMS)[number]
>[] = [
  {
    key: "clientName",
    th: "Klien & Site",
    accessor: "clientName",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <VStack gap={1}>
        <P fontWeight={"medium"}>{row.clientName}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {`${row.siteName} • PIC: ${row.picName}`}
        </P>
      </VStack>
    ),
  },
  {
    key: "city",
    th: "Kota / UMK",
    accessor: "city",
    width: "170px",
    cell: (row) => (
      <VStack gap={1}>
        <P>{row.city}</P>
        <P fontSize={"sm"} color={"fg.subtle"}>
          {row.umkLabel}
        </P>
      </VStack>
    ),
  },
  {
    key: "contractPeriod",
    th: "Periode Kontrak",
    accessor: "contractPeriod",
    width: "210px",
  },
  {
    key: "headcountLabel",
    th: "Kuota",
    accessor: "headcountLabel",
    align: "end",
    width: "110px",
  },
  {
    key: "cutoffDay",
    th: "Cut-off",
    accessor: "cutoffDay",
    width: "100px",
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

export function HrMasterClientSitesPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Klien & Kontrak Site"}
        description={
          "Master klien outsourcing, lokasi penempatan, UMK kota, durasi kontrak, kuota personel, dan cut-off payroll."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => {
              toast.info("Tambah klien & kontrak site baru — demo");
            }}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Site"}
          </Button>
        }
      />

      <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
        <DataViewTable.Root
          data={DUMMY_HR_MASTER_CLIENT_SITES_ITEMS}
          columns={COLUMNS}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_HR_MASTER_CLIENT_SITES_ITEMS.length}
          totalData={DUMMY_HR_MASTER_CLIENT_SITES_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
