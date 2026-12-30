// src/routes/hr/payroll/history.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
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
    slips: 128,
    paidAt: "25 Des 2026",
    totalNet: 1084500000,
    totalNetLabel: "Rp 1.084.500.000",
    status: "Terbit",
    colorPalette: "green",
  },
  {
    id: "2",
    period: "November 2026",
    slips: 126,
    paidAt: "25 Nov 2026",
    totalNet: 1061200000,
    totalNetLabel: "Rp 1.061.200.000",
    status: "Terbit",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  { key: "paidAt", th: "Tanggal Bayar", accessor: "paidAt", width: "150px" },
  {
    key: "slips",
    th: "Slip Terbit",
    accessor: "slips",
    dataType: "number",
    align: "end",
    width: "120px",
    cell: (row) => <P>{`${row.slips} slip`}</P>,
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
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.totalNetLabel}
      </P>
    ),
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

const ACTIONS: DataViewItemActionsGenerator<(typeof ITEMS)[number]>[] = [
  {
    key: "download",
    label: "Unduh Rekap",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh rekap payroll ${row.period} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/payroll/history")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Riwayat & Slip"}</Heading>
          <P color={"fg.muted"}>
            {"Arsip hasil penggajian dan distribusi slip gaji karyawan."}
          </P>
        </VStack>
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
