// src/routes/hr/leave/quotas.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    employee: "Alya Putri Rahma",
    department: "People Operations",
    used: 4,
    remaining: 8,
    total: 12,
  },
  {
    id: "2",
    employee: "Budi Santoso",
    department: "Finance & Payroll",
    used: 2,
    remaining: 10,
    total: 12,
  },
  {
    id: "3",
    employee: "Citra Lestari",
    department: "Operasional",
    used: 7,
    remaining: 5,
    total: 12,
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "department",
    th: "Divisi",
    accessor: "department",
    sortable: true,
    width: "180px",
  },
  {
    key: "used",
    th: "Terpakai",
    accessor: "used",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "110px",
    cell: (row) => <P>{`${row.used} hari`}</P>,
  },
  {
    key: "remaining",
    th: "Sisa",
    accessor: "remaining",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "110px",
    cell: (row) => <P fontWeight={"semibold"}>{`${row.remaining} hari`}</P>,
  },
  {
    key: "total",
    th: "Kuota",
    accessor: "total",
    dataType: "number",
    align: "end",
    width: "110px",
    cell: (row) => <P>{`${row.total} hari`}</P>,
  },
];

export const Route = createFileRoute("/hr/leave/quotas")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Kuota Cuti"}</Heading>
          <P color={"fg.muted"}>
            {"Monitoring sisa saldo cuti tahunan per karyawan."}
          </P>
        </VStack>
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
