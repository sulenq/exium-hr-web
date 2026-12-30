// src/routes/hr/employees/changes.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const CHANGE_ITEMS = [
  {
    id: "chg-1",
    employee: "Budi Santoso",
    type: "Promosi Jabatan",
    detail: "Payroll Officer → Payroll Specialist",
    effectiveDate: "2027-01-01",
    effectiveDateLabel: "1 Jan 2027",
    status: "Terjadwal",
    colorPalette: "blue",
  },
  {
    id: "chg-2",
    employee: "Rina Pratama",
    type: "Perubahan Status",
    detail: "PKWT → PKWTT",
    effectiveDate: "2026-12-01",
    effectiveDateLabel: "1 Des 2026",
    status: "Selesai",
    colorPalette: "green",
  },
];

const CHANGE_COLUMNS: DataViewTableColumn<(typeof CHANGE_ITEMS)[number]>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "180px",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "type",
    th: "Jenis Perubahan",
    accessor: "type",
    sortable: true,
    width: "170px",
  },
  {
    key: "detail",
    th: "Perubahan",
    accessor: "detail",
    width: "minmax(240px, 1fr)",
  },
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    dataType: "date",
    sortable: true,
    width: "150px",
    cell: (row) => <P>{row.effectiveDateLabel}</P>,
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

export const Route = createFileRoute("/hr/employees/changes")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Perubahan & Mutasi"}
          description={
            "Riwayat perubahan jabatan, status kerja, dan penyesuaian data karyawan."
          }
        />

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root data={CHANGE_ITEMS} columns={CHANGE_COLUMNS}>
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={CHANGE_ITEMS.length}
            totalData={CHANGE_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
