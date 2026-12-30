// src/routes/hr/master/shifts.tsx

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
    name: "Shift Pagi",
    clockIn: "08:00",
    clockOut: "16:00",
    breakDuration: "60 menit",
  },
  {
    id: "2",
    name: "Shift Siang",
    clockIn: "13:00",
    clockOut: "21:00",
    breakDuration: "60 menit",
  },
  {
    id: "3",
    name: "Shift Malam",
    clockIn: "21:00",
    clockOut: "05:00",
    breakDuration: "60 menit",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Nama Shift",
    accessor: "name",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "clockIn",
    th: "Mulai",
    accessor: "clockIn",
    dataType: "time",
    align: "center",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Selesai",
    accessor: "clockOut",
    dataType: "time",
    align: "center",
    width: "100px",
  },
  {
    key: "breakDuration",
    th: "Istirahat",
    accessor: "breakDuration",
    align: "end",
    width: "130px",
  },
];

export const Route = createFileRoute("/hr/master/shifts")({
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
            <Heading size={"xl"}>{"Shift"}</Heading>
            <P color={"fg.muted"}>{"Master definisi jam kerja shift."}</P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah Shift"}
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
