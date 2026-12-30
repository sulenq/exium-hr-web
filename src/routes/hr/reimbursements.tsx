// src/routes/hr/reimbursements.tsx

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
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "rb-1",
    employee: "Alya Putri Rahma",
    category: "Klaim Medis",
    date: "2026-12-28",
    dateLabel: "28 Des 2026",
    amount: 350000,
    amountLabel: "Rp 350.000",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "rb-2",
    employee: "Budi Santoso",
    category: "Transport",
    date: "2026-12-20",
    dateLabel: "20 Des 2026",
    amount: 240000,
    amountLabel: "Rp 240.000",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  { key: "category", th: "Kategori", accessor: "category", width: "140px" },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P>{row.dateLabel}</P>,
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

const ACTIONS: DataViewItemActionsGenerator<(typeof ITEMS)[number]>[] = [
  {
    key: "approve",
    label: "Setujui",
    icon: CheckIcon,
    colorPalette: "green",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.success(`Menyetujui klaim ${row.employee} (demo)`);
    },
  },
  {
    key: "reject",
    label: "Tolak",
    icon: XIcon,
    colorPalette: "red",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.info(`Menolak klaim ${row.employee} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/reimbursements")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Reimbursement"}
          description={"Tinjau dan setujui pengajuan klaim biaya karyawan."}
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
