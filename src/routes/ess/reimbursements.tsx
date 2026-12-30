// src/routes/ess/reimbursements.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_ESS_REIMBURSEMENTS_ITEMS } from "@/shared/constants/dummy-data/ess/reimbursements.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_ESS_REIMBURSEMENTS_ITEMS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "category",
    th: "Kategori",
    accessor: "category",
    sortable: true,
    width: "150px",
  },
  {
    key: "description",
    th: "Keterangan",
    accessor: "description",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "amount",
    th: "Nominal",
    accessor: "amount",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "150px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.amountLabel}
      </P>
    ),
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

export const Route = createFileRoute("/ess/reimbursements")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Reimbursement"}
          description={
            "Ajukan klaim medis, transport, atau biaya operasional Anda."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Ajukan Klaim"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_ESS_REIMBURSEMENTS_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_ESS_REIMBURSEMENTS_ITEMS.length}
            totalData={DUMMY_ESS_REIMBURSEMENTS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
