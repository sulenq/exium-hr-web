// src/routes/hr/master/roles.tsx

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
    name: "Super Admin HR",
    scope: "Akses penuh seluruh modul HR & Master Data",
    users: 2,
  },
  {
    id: "2",
    name: "Payroll Officer",
    scope: "Akses modul penggajian & laporan pajak",
    users: 3,
  },
  {
    id: "3",
    name: "Karyawan (ESS)",
    scope: "Akses portal mandiri karyawan",
    users: 128,
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Role",
    accessor: "name",
    sortable: true,
    width: "180px",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "scope",
    th: "Hak Akses",
    accessor: "scope",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "users",
    th: "Pengguna",
    accessor: "users",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "120px",
    cell: (row) => <P>{`${row.users} user`}</P>,
  },
];

export const Route = createFileRoute("/hr/master/roles")({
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
            <Heading size={"xl"}>{"Role & Hak Akses"}</Heading>
            <P color={"fg.muted"}>
              {"Kelola peran dan permission pengguna aplikasi."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Role"}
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
