// src/routes/hr/reports/leave-overtime.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  { id: "1", period: "Desember 2026", approvedLeaves: 19, overtimeHours: 142 },
  { id: "2", period: "November 2026", approvedLeaves: 15, overtimeHours: 118 },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{`Cuti & Lembur ${row.period}`}</P>,
  },
  {
    key: "approvedLeaves",
    th: "Cuti Disetujui",
    accessor: "approvedLeaves",
    dataType: "number",
    align: "end",
    width: "140px",
    cell: (row) => <P>{`${row.approvedLeaves} pengajuan`}</P>,
  },
  {
    key: "overtimeHours",
    th: "Total Lembur",
    accessor: "overtimeHours",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "140px",
    cell: (row) => <P fontWeight={"semibold"}>{`${row.overtimeHours} jam`}</P>,
  },
];

const ACTIONS: DataViewItemActionsGenerator<(typeof ITEMS)[number]>[] = [
  {
    key: "download",
    label: "Unduh",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh laporan ${row.period} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/reports/leave-overtime")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Laporan Cuti & Lembur"}</Heading>
            <P color={"fg.muted"}>
              {"Rekap penggunaan cuti dan total jam lembur karyawan."}
            </P>
          </VStack>
          <Button variant={"outline"}>
            <AppIcon icon={DownloadSimpleIcon} />
            {"Ekspor CSV"}
          </Button>
        </HStack>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={ITEMS}
            columns={COLUMNS}
            itemActions={ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={ITEMS.length}
            totalData={ITEMS.length}
          />
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
