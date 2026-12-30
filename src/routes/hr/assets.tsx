// src/routes/hr/assets.tsx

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
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "as-1",
    code: "AST-LP-001",
    name: "MacBook Air M2",
    holder: "Dimas Saputra",
    condition: "Baik",
    status: "Dipinjam",
    colorPalette: "blue",
  },
  {
    id: "as-2",
    code: "AST-HT-014",
    name: "Handy Talky Motorola",
    holder: "Site Klien A — Regu Pagi",
    condition: "Baik",
    status: "Dipinjam",
    colorPalette: "blue",
  },
  {
    id: "as-3",
    code: "AST-ID-088",
    name: "Kartu Akses Gedung",
    holder: "-",
    condition: "Baik",
    status: "Tersedia",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "code",
    th: "Kode Aset",
    accessor: "code",
    sortable: true,
    width: "130px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "name",
    th: "Nama Aset",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  { key: "holder", th: "Pemegang / Site", accessor: "holder", width: "200px" },
  { key: "condition", th: "Kondisi", accessor: "condition", width: "110px" },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/assets")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Aset Perusahaan"}
          description={
            "Inventaris perangkat, seragam, HT, dan aset yang dipegang karyawan."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Aset"}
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
    </HrAppShell>
  );
}
