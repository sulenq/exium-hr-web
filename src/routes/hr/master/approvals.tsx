// src/routes/hr/master/approvals.tsx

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
    module: "Pengajuan Cuti & Izin",
    flow: "Atasan Langsung → HR Manager",
    levels: 2,
  },
  {
    id: "2",
    module: "Pengajuan Lembur",
    flow: "Atasan Langsung → HR Admin",
    levels: 2,
  },
  {
    id: "3",
    module: "Tukar Shift",
    flow: "Rekan Pengganti → Supervisor Unit",
    levels: 2,
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "module",
    th: "Jenis Pengajuan",
    accessor: "module",
    sortable: true,
    width: "210px",
    cell: (row) => <P fontWeight={"medium"}>{row.module}</P>,
  },
  {
    key: "flow",
    th: "Alur Persetujuan",
    accessor: "flow",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "levels",
    th: "Jenjang",
    accessor: "levels",
    dataType: "number",
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.levels} tahap`}</P>,
  },
];

export const Route = createFileRoute("/hr/master/approvals")({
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
            <Heading size={"xl"}>{"Alur Persetujuan"}</Heading>
            <P color={"fg.muted"}>
              {"Konfigurasi jenjang approval tiap jenis pengajuan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Alur"}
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
