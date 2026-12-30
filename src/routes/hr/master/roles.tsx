// src/routes/hr/master/roles.tsx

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
import { DUMMY_HR_MASTER_ROLES_ITEMS } from "@/shared/constants/dummy-data/hr/master/roles.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_ROLES_ITEMS)[number]
>[] = [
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
      <AppContentContainer>
        <PageTitle
          title={"Role & Hak Akses"}
          description={"Kelola peran dan permission pengguna aplikasi."}
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Role"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_MASTER_ROLES_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_MASTER_ROLES_ITEMS.length}
            totalData={DUMMY_HR_MASTER_ROLES_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
