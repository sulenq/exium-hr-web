// src/routes/hr/payroll/components.tsx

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
    name: "Gaji Pokok",
    code: "basic_salary",
    calculation: "Tetap",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "2",
    name: "Tunjangan Transport",
    code: "transport_allowance",
    calculation: "Harian",
    type: "Pendapatan",
    colorPalette: "green",
  },
  {
    id: "3",
    name: "BPJS Kesehatan (1%)",
    code: "bpjs_kes_emp",
    calculation: "Formula",
    type: "Potongan",
    colorPalette: "red",
  },
  {
    id: "4",
    name: "PPh 21",
    code: "pph21_tax",
    calculation: "Formula",
    type: "Potongan",
    colorPalette: "red",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Nama Komponen",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "code",
    th: "Kode",
    accessor: "code",
    width: "180px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"} color={"fg.muted"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "calculation",
    th: "Skema Hitung",
    accessor: "calculation",
    width: "140px",
  },
  {
    key: "type",
    th: "Tipe",
    accessor: "type",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.type}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/payroll/components")({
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
            <Heading size={"xl"}>{"Komponen Gaji"}</Heading>
            <P color={"fg.muted"}>
              {"Atur komponen pendapatan, potongan, dan formula perhitungan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Komponen"}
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
