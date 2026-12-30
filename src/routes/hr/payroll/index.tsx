// src/routes/hr/payroll/index.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlayIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const STATS = [
  {
    label: "Total Payroll Des 2026",
    value: "Rp 1.08M",
    helper: "128 karyawan",
  },
  { label: "Status Periode", value: "Selesai", helper: "Dibayar 25 Des 2026" },
  {
    label: "Periode Berikutnya",
    value: "Jan 2027",
    helper: "Cut-off 20 Jan 2027",
  },
] as const;

const ITEMS = [
  {
    id: "1",
    period: "Desember 2026",
    employees: 128,
    totalNet: 1084500000,
    totalNetLabel: "Rp 1.084.500.000",
    paidAt: "25 Des 2026",
    status: "Selesai",
    colorPalette: "green",
  },
  {
    id: "2",
    period: "November 2026",
    employees: 126,
    totalNet: 1061200000,
    totalNetLabel: "Rp 1.061.200.000",
    paidAt: "25 Nov 2026",
    status: "Selesai",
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
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    dataType: "number",
    align: "end",
    width: "110px",
    cell: (row) => <P>{`${row.employees} org`}</P>,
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
  { key: "paidAt", th: "Tanggal Bayar", accessor: "paidAt", width: "150px" },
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

export const Route = createFileRoute("/hr/payroll/")({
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
            <Heading size={"xl"}>{"Proses Payroll"}</Heading>
            <P color={"fg.muted"}>
              {"Ringkasan perhitungan dan pembayaran gaji bulanan."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlayIcon} />
            {"Jalankan Payroll"}
          </Button>
        </HStack>
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {STATS.map((s) => (
            <VStack
              key={s.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {s.label}
              </P>
              <Heading size={"lg"}>{s.value}</Heading>
              <P fontSize={"xs"} color={"fg.subtle"}>
                {s.helper}
              </P>
            </VStack>
          ))}
        </SimpleGrid>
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
