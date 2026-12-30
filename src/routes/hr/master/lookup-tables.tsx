// src/routes/hr/master/lookup-tables.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    name: "Tabel PTKP Tahunan",
    key: "ptkp_table",
    rows: 8,
    mode: "Kunci Tunggal",
  },
  {
    id: "2",
    name: "Tarif PPh 21 Progresif",
    key: "pph21_brackets",
    rows: 5,
    mode: "Range",
  },
  {
    id: "3",
    name: "Tunjangan Masa Kerja",
    key: "tenure_allowance",
    rows: 4,
    mode: "Range",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Nama Tabel",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "key",
    th: "Key Referensi",
    accessor: "key",
    width: "180px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"} color={"fg.muted"}>
        {row.key}
      </P>
    ),
  },
  {
    key: "rows",
    th: "Jumlah Baris",
    accessor: "rows",
    dataType: "number",
    align: "end",
    width: "130px",
    cell: (row) => <P>{`${row.rows} baris`}</P>,
  },
  {
    key: "mode",
    th: "Tipe",
    accessor: "mode",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={"blue"}>
        {row.mode}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/master/lookup-tables")({
  component: RouteComponent,
});

function RouteComponent() {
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
            <Heading size={"xl"}>{"Tabel Referensi"}</Heading>
            <P color={"fg.muted"}>
              {
                "Kelola tabel lookup untuk formula payroll dan perhitungan pajak."
              }
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Tabel"}
          </Button>
        </HStack>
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
      </VStack>
    </HrAppShell>
  );
}
