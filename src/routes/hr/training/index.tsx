// src/routes/hr/training/index.tsx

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
    title: "Pelatihan K3 & Tanggap Darurat",
    scope: "Internal",
    date: "18 Jan 2027",
    participants: 32,
    status: "Terjadwal",
    colorPalette: "blue",
  },
  {
    id: "2",
    title: "Workshop Payroll & PPh 21 TER",
    scope: "Eksternal",
    date: "5 Des 2026",
    participants: 6,
    status: "Selesai",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "title",
    th: "Program",
    accessor: "title",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  { key: "scope", th: "Jenis", accessor: "scope", width: "120px" },
  { key: "date", th: "Tanggal", accessor: "date", width: "140px" },
  {
    key: "participants",
    th: "Peserta",
    accessor: "participants",
    dataType: "number",
    align: "end",
    width: "110px",
    cell: (row) => <P>{`${row.participants} org`}</P>,
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/training/")({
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
            <Heading size={"xl"}>{"Diklat"}</Heading>
            <P color={"fg.muted"}>
              {"Ringkasan program pelatihan internal dan eksternal."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Program"}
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
