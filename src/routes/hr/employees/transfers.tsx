// src/routes/hr/employees/transfers.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_TRANSFER_ITEMS } from "@/shared/constants/dummy-data/hr/employees/transfers.dummy";

const TRANSFER_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_TRANSFER_ITEMS)[number]
>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "fromUnit",
    th: "Unit Asal",
    accessor: "fromUnit",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "toUnit",
    th: "Unit Tujuan",
    accessor: "toUnit",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    dataType: "date",
    sortable: true,
    width: "150px",
    cell: (row) => <P>{row.effectiveDateLabel}</P>,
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

export const Route = createFileRoute("/hr/employees/transfers")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Transfer & Mutasi"}
          description={
            "Kelola perpindahan unit, divisi, maupun lokasi kerja karyawan."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />

              {"Buat Mutasi"}
            </Button>
          }
        />

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_TRANSFER_ITEMS}
            columns={TRANSFER_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_TRANSFER_ITEMS.length}
            totalData={DUMMY_TRANSFER_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
