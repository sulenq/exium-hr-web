// src/routes/hr/master/approvals.tsx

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
import { DUMMY_HR_MASTER_APPROVALS_ITEMS } from "@/shared/constants/dummy-data/hr/master/approvals.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_APPROVALS_ITEMS)[number]
>[] = [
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
      <AppContentContainer>
        <PageTitle
          title={"Alur Persetujuan"}
          description={"Konfigurasi jenjang approval tiap jenis pengajuan."}
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Alur"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_MASTER_APPROVALS_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_MASTER_APPROVALS_ITEMS.length}
            totalData={DUMMY_HR_MASTER_APPROVALS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
