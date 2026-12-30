// src/routes/hr/master/non-shift-hours.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS } from "@/shared/constants/dummy-data/hr/master/non-shift-hours.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS)[number]
>[] = [
  {
    key: "days",
    th: "Hari",
    accessor: "days",
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.days}</P>,
  },
  { key: "workHours", th: "Jam Kerja", accessor: "workHours", width: "160px" },
  {
    key: "breakHours",
    th: "Jam Istirahat",
    accessor: "breakHours",
    width: "160px",
  },
];

export const Route = createFileRoute("/hr/master/non-shift-hours")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Jam Kerja Non-Shift"}
          description={"Aturan jam kerja tetap untuk karyawan non-shift."}
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Aturan"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS.length}
            totalData={DUMMY_HR_MASTER_NON_SHIFT_HOURS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
