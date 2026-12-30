// src/routes/hr/performance/index.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_HR_PERFORMANCE_ITEMS } from "@/shared/constants/dummy-data/hr/performance/index.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_PERFORMANCE_ITEMS)[number]
>[] = [
  {
    key: "cycle",
    th: "Siklus",
    accessor: "cycle",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.cycle}</P>,
  },
  { key: "unit", th: "Unit", accessor: "unit", width: "180px" },
  {
    key: "progress",
    th: "Progres / Skor",
    accessor: "progress",
    align: "end",
    width: "140px",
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

export const Route = createFileRoute("/hr/performance/")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Kinerja / KPI"}
          description={
            "Siklus penilaian kinerja dan pencapaian target karyawan."
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_PERFORMANCE_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_PERFORMANCE_ITEMS.length}
            totalData={DUMMY_HR_PERFORMANCE_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
