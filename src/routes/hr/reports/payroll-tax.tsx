// src/routes/hr/reports/payroll-tax.tsx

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
  {
    id: "1",
    period: "Desember 2026",
    totalNet: 1084500000,
    totalNetLabel: "Rp 1.084.500.000",
    pph21: 42100000,
    pph21Label: "Rp 42.100.000",
  },
  {
    id: "2",
    period: "November 2026",
    totalNet: 1061200000,
    totalNetLabel: "Rp 1.061.200.000",
    pph21: 40300000,
    pph21Label: "Rp 40.300.000",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <P fontWeight={"medium"}>{`Payroll & PPh 21 ${row.period}`}</P>
    ),
  },
  {
    key: "totalNet",
    th: "Total Netto",
    accessor: "totalNet",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "180px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{row.totalNetLabel}</P>
    ),
  },
  {
    key: "pph21",
    th: "PPh 21",
    accessor: "pph21",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "160px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.pph21Label}
      </P>
    ),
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

export const Route = createFileRoute("/hr/reports/payroll-tax")({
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
            <Heading size={"xl"}>{"Laporan Penggajian & Pajak"}</Heading>
            <P color={"fg.muted"}>
              {"Ringkasan payroll, iuran BPJS, dan potongan PPh 21."}
            </P>
          </VStack>
          <Button variant={"outline"}>
            <AppIcon icon={DownloadSimpleIcon} />
            {"Ekspor PDF"}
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
