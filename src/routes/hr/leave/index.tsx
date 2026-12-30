// src/routes/hr/leave/index.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";

const STATS = [
  {
    label: "Pengajuan Menunggu",
    value: "5",
    helper: "Perlu tindakan HR/Atasan",
  },
  { label: "Sedang Cuti Hari Ini", value: "4", helper: "Karyawan aktif" },
  { label: "Disetujui Bulan Ini", value: "19", helper: "Cuti & izin" },
] as const;

const ITEMS = [
  {
    id: "1",
    employee: "Alya Putri Rahma",
    type: "Cuti Tahunan",
    dateRange: "12 – 13 Jan 2027",
    days: 2,
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "2",
    employee: "Citra Lestari",
    type: "Cuti Sakit",
    dateRange: "29 Des 2026",
    days: 1,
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
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  { key: "type", th: "Jenis Cuti", accessor: "type", width: "160px" },
  { key: "dateRange", th: "Tanggal", accessor: "dateRange", width: "170px" },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    dataType: "number",
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.days} hari`}</P>,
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

export const Route = createFileRoute("/hr/leave/")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Cuti & Izin"}
          description={"Ringkasan pengajuan cuti dan izin karyawan."}
        />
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
      </AppContentContainer>
    </HrAppShell>
  );
}
