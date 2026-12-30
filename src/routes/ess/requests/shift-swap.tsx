// src/routes/ess/requests/shift-swap.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_SHIFT_SWAP_REQUESTS } from "@/shared/constants/dummy-data/ess/requests/shift-swap.dummy";

const SHIFT_SWAP_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_SHIFT_SWAP_REQUESTS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "partner",
    th: "Rekan Pengganti",
    accessor: "partner",
    sortable: true,
    width: "160px",
  },
  {
    key: "fromShift",
    th: "Shift Awal",
    accessor: "fromShift",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "toShift",
    th: "Shift Pengganti",
    accessor: "toShift",
    width: "minmax(200px, 1fr)",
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

export const Route = createFileRoute("/ess/requests/shift-swap")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Tukar Shift"}
          description={
            "Ajukan pertukaran jadwal shift dengan rekan kerja Anda."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />

              {"Ajukan Tukar Shift"}
            </Button>
          }
        />

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_SHIFT_SWAP_REQUESTS}
            columns={SHIFT_SWAP_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_SHIFT_SWAP_REQUESTS.length}
            totalData={DUMMY_SHIFT_SWAP_REQUESTS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
