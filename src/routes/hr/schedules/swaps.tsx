// src/routes/hr/schedules/swaps.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_HR_SCHEDULES_SWAPS_ITEMS } from "@/shared/constants/dummy-data/hr/schedules/swaps.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_SCHEDULES_SWAPS_ITEMS)[number]
>[] = [
  {
    key: "requester",
    th: "Pengaju",
    accessor: "requester",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.requester}</P>,
  },
  { key: "partner", th: "Pengganti", accessor: "partner", width: "170px" },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P>{row.dateLabel}</P>,
  },
  {
    key: "detail",
    th: "Perubahan",
    accessor: "detail",
    width: "minmax(140px, 1fr)",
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

const ACTIONS: DataViewItemActionsGenerator<
  (typeof DUMMY_HR_SCHEDULES_SWAPS_ITEMS)[number]
>[] = [
  {
    key: "approve",
    label: "Setujui",
    icon: CheckIcon,
    colorPalette: "green",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.success(`Menyetujui tukar shift ${row.requester} (demo)`);
    },
  },
  {
    key: "reject",
    label: "Tolak",
    icon: XIcon,
    colorPalette: "red",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.info(`Menolak tukar shift ${row.requester} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/schedules/swaps")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Tukar Shift"}
          description={"Persetujuan permintaan tukar shift antar karyawan."}
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_SCHEDULES_SWAPS_ITEMS}
            columns={COLUMNS}
            itemActions={ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_SCHEDULES_SWAPS_ITEMS.length}
            totalData={DUMMY_HR_SCHEDULES_SWAPS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
