// src/routes/hr/payroll/tax-bpjs.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "tb-1",
    employee: "Alya Putri Rahma",
    npwp: "12.345.678.9-012.000",
    pph21: "Rp 420.000",
    bpjs: "Terdaftar",
    status: "Terbit",
    colorPalette: "green",
  },
  {
    id: "tb-2",
    employee: "Budi Santoso",
    npwp: "98.765.432.1-012.000",
    pph21: "Rp 285.000",
    bpjs: "Terdaftar",
    status: "Terbit",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(190px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "npwp",
    th: "NPWP",
    accessor: "npwp",
    width: "190px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"}>
        {row.npwp}
      </P>
    ),
  },
  {
    key: "pph21",
    th: "PPh 21 / Bln",
    accessor: "pph21",
    align: "end",
    width: "140px",
  },
  { key: "bpjs", th: "BPJS", accessor: "bpjs", width: "120px" },
  {
    key: "status",
    th: "1721-A1",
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
    label: "Unduh 1721-A1",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      toast.info(`Mengunduh 1721-A1 ${row.employee} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/payroll/tax-bpjs")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"BPJS & Pajak (1721-A1)"}
          description={
            "Kelola iuran BPJS dan penerbitan bukti potong pajak tahunan."
          }
        />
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
      </AppContentContainer>
    </HrAppShell>
  );
}
