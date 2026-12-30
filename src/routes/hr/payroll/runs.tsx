// src/routes/hr/payroll/runs.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlayIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    period: "Januari 2027 (Reguler)",
    cutoff: "20 Jan 2027",
    employees: 128,
    status: "Draf",
    colorPalette: "orange",
  },
  {
    id: "2",
    period: "Desember 2026 (Reguler)",
    cutoff: "20 Des 2026",
    employees: 128,
    status: "Final",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "period",
    th: "Batch / Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  { key: "cutoff", th: "Cut-off", accessor: "cutoff", width: "150px" },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    dataType: "number",
    align: "end",
    width: "120px",
    cell: (row) => <P>{`${row.employees} org`}</P>,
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

export const Route = createFileRoute("/hr/payroll/runs")({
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
            <Heading size={"xl"}>{"Run Payroll"}</Heading>
            <P color={"fg.muted"}>
              {"Eksekusi dan validasi batch penggajian."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlayIcon} />
            {"Buat Run Baru"}
          </Button>
        </HStack>
        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root data={ITEMS} columns={COLUMNS}>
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
