// src/routes/hr/payroll/structures.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    name: "Struktur Staf Reguler",
    components: "Gaji Pokok + Transport + Makan + BPJS",
    employees: 64,
  },
  {
    id: "2",
    name: "Struktur Supervisor & Manajer",
    components: "Gaji Pokok + Tunj. Jabatan + BPJS + PPh 21",
    employees: 22,
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Nama Struktur",
    accessor: "name",
    sortable: true,
    width: "240px",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "components",
    th: "Komponen",
    accessor: "components",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "120px",
    cell: (row) => <P>{`${row.employees} org`}</P>,
  },
];

export const Route = createFileRoute("/hr/payroll/structures")({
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
            <Heading size={"xl"}>{"Struktur Gaji"}</Heading>
            <P color={"fg.muted"}>
              {"Kelompokkan komponen gaji berdasarkan grade atau jabatan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Struktur"}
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
