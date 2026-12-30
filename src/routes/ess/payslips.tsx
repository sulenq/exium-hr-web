// src/routes/ess/payslips.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_PAYSLIP_ITEMS } from "@/shared/constants/dummy-data/ess/payslips.dummy";

const PAYSLIP_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_PAYSLIP_ITEMS)[number]
>[] = [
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
  (typeof DUMMY_PAYSLIP_ITEMS)[number]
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
      <AppContentContainer>
        <PageTitle
          title={"Slip Gaji"}
          description={"Tinjau dan unduh riwayat slip gaji bulanan Anda."}
        />

        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_PAYSLIP_ITEMS}
            columns={PAYSLIP_COLUMNS}
            itemActions={PAYSLIP_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_PAYSLIP_ITEMS.length}
            totalData={DUMMY_PAYSLIP_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
