// src/routes/hr/attendance/index.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import {
  DUMMY_HR_ATTENDANCE_STATS,
  DUMMY_HR_ATTENDANCE_ITEMS,
} from "@/shared/constants/dummy-data/hr/attendance/index.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_ATTENDANCE_ITEMS)[number]
>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  { key: "shift", th: "Shift", accessor: "shift", width: "140px" },
  {
    key: "clockIn",
    th: "Masuk",
    accessor: "clockIn",
    dataType: "time",
    sortable: true,
    align: "center",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Pulang",
    accessor: "clockOut",
    dataType: "time",
    align: "center",
    width: "100px",
  },
  {
    key: "branch",
    th: "Cabang",
    accessor: "branch",
    sortable: true,
    width: "160px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/hr/attendance/")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Presensi"}
          description={"Ringkasan kehadiran harian seluruh karyawan."}
        />
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {DUMMY_HR_ATTENDANCE_STATS.map((s) => (
            <VStack
              key={s.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {s.label}
              </P>
              <Heading size={"lg"}>{s.value}</Heading>
              <P fontSize={"xs"} color={"fg.subtle"}>
                {s.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_ATTENDANCE_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_ATTENDANCE_ITEMS.length}
            totalData={DUMMY_HR_ATTENDANCE_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
