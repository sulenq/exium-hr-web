// src/routes/hr/schedules/index.tsx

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
    name: "Shift Pagi",
    hours: "08:00 – 16:00",
    days: "Sen – Jum",
    employees: 42,
    status: "Aktif",
    colorPalette: "blue",
  },
  {
    id: "2",
    name: "Shift Siang",
    hours: "13:00 – 21:00",
    days: "Sen – Sab",
    employees: 28,
    status: "Aktif",
    colorPalette: "orange",
  },
  {
    id: "3",
    name: "Non-Shift (Reguler)",
    hours: "08:30 – 17:00",
    days: "Sen – Jum",
    employees: 58,
    status: "Aktif",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "name",
    th: "Nama Jadwal",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  { key: "hours", th: "Jam Kerja", accessor: "hours", width: "160px" },
  { key: "days", th: "Hari Kerja", accessor: "days", width: "140px" },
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

export const Route = createFileRoute("/hr/schedules/")({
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
            <Heading size={"xl"}>{"Jadwal & Shift"}</Heading>
            <P color={"fg.muted"}>
              {"Kelola penugasan jadwal kerja dan pola shift unit."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Atur Jadwal"}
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
