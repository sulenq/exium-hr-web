// src/routes/ess/payslips.tsx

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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const PAYSLIP_ITEMS = [
  {
    id: "ps-2026-12",
    period: "Desember 2026",
    paidAt: "2026-12-25",
    paidAtLabel: "25 Des 2026",
    netSalary: 8450000,
    netSalaryLabel: "Rp 8.450.000",
    status: "Dibayar",
    colorPalette: "green",
  },
  {
    id: "ps-2026-11",
    period: "November 2026",
    paidAt: "2026-11-25",
    paidAtLabel: "25 Nov 2026",
    netSalary: 8200000,
    netSalaryLabel: "Rp 8.200.000",
    status: "Dibayar",
    colorPalette: "green",
  },
  {
    id: "ps-2026-10",
    period: "Oktober 2026",
    paidAt: "2026-10-25",
    paidAtLabel: "25 Okt 2026",
    netSalary: 8200000,
    netSalaryLabel: "Rp 8.200.000",
    status: "Dibayar",
    colorPalette: "green",
  },
];

const PAYSLIP_COLUMNS: DataViewTableColumn<(typeof PAYSLIP_ITEMS)[number]>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "paidAt",
    th: "Tanggal Bayar",
    accessor: "paidAt",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P>{row.paidAtLabel}</P>,
  },
  {
    key: "netSalary",
    th: "Gaji Bersih",
    accessor: "netSalary",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "160px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.netSalaryLabel}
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

const PAYSLIP_ACTIONS: DataViewItemActionsGenerator<
  (typeof PAYSLIP_ITEMS)[number]
>[] = [
  {
    key: "download",
    label: "Unduh PDF",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh slip gaji ${row.period} (demo)`);
    },
  },
];

export const Route = createFileRoute("/ess/payslips")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Slip Gaji"}</Heading>

          <P color={"fg.muted"}>
            {"Tinjau dan unduh riwayat slip gaji bulanan Anda."}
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
            data={PAYSLIP_ITEMS}
            columns={PAYSLIP_COLUMNS}
            itemActions={PAYSLIP_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={PAYSLIP_ITEMS.length}
            totalData={PAYSLIP_ITEMS.length}
          />
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
