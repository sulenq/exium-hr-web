// src/routes/hr/master/ptkp.tsx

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
import { DUMMY_HR_MASTER_PTKP_ITEMS } from "@/shared/constants/dummy-data/hr/master/ptkp.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_PTKP_ITEMS)[number]
>[] = [
  {
    key: "code",
    th: "Kode PTKP",
    accessor: "code",
    sortable: true,
    width: "140px",
    cell: (row) => (
      <P fontFamily={"mono"} fontWeight={"medium"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "description",
    th: "Keterangan",
    accessor: "description",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "amount",
    th: "Nominal / Tahun",
    accessor: "amount",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "180px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.amountLabel}
      </P>
    ),
  },
];

export const Route = createFileRoute("/hr/master/ptkp")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"PTKP"}
          description={
            "Master Penghasilan Tidak Kena Pajak untuk perhitungan PPh 21."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Tambah PTKP"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_MASTER_PTKP_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_MASTER_PTKP_ITEMS.length}
            totalData={DUMMY_HR_MASTER_PTKP_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
