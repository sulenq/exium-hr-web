// src/routes/hr/leave/quotas.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_HR_LEAVE_QUOTAS_ITEMS } from "@/shared/constants/dummy-data/hr/leave/quotas.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_LEAVE_QUOTAS_ITEMS)[number]
>[] = [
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
      <AppContentContainer>
        <PageTitle
          title={"Kuota Cuti"}
          description={"Monitoring sisa saldo cuti tahunan per karyawan."}
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_LEAVE_QUOTAS_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_LEAVE_QUOTAS_ITEMS.length}
            totalData={DUMMY_HR_LEAVE_QUOTAS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
