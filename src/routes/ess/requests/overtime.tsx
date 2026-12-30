// src/routes/ess/requests/overtime.tsx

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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const OVERTIME_SUMMARY = [
  { label: "Total Bulan Ini", value: "6 jam", helper: "3 pengajuan" },
  { label: "Disetujui", value: "4 jam", helper: "Siap masuk payroll" },
  { label: "Menunggu", value: "2 jam", helper: "Review atasan" },
] as const;

const OVERTIME_REQUESTS = [
  {
    id: "ot-1",
    date: "2026-12-29",
    dateLabel: "Sen, 29 Des 2026",
    timeRange: "16:30 – 18:30",
    hours: 2,
    note: "Penyelesaian laporan bulanan",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "ot-2",
    date: "2026-12-17",
    dateLabel: "Rab, 17 Des 2026",
    timeRange: "16:00 – 18:00",
    hours: 2,
    note: "Backup operasional unit",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "ot-3",
    date: "2026-12-04",
    dateLabel: "Kam, 4 Des 2026",
    timeRange: "16:00 – 18:00",
    hours: 2,
    note: "Migrasi data internal",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const OVERTIME_COLUMNS: DataViewTableColumn<
  (typeof OVERTIME_REQUESTS)[number]
>[] = [
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "timeRange",
    th: "Rentang Jam",
    accessor: "timeRange",
    width: "140px",
  },
  {
    key: "hours",
    th: "Durasi",
    accessor: "hours",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.hours} jam`}</P>,
  },
  {
    key: "note",
    th: "Keterangan",
    accessor: "note",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    sortable: true,
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/ess/requests/overtime")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <VStack gap={1}>
            <Heading size={"xl"}>{"Lembur"}</Heading>

            <P color={"fg.muted"}>
              {"Ajukan jam lembur dan pantau riwayat persetujuannya."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Lembur"}
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {OVERTIME_SUMMARY.map((item) => (
            <VStack
              key={item.label}
              gap={1}
              p={5}
              rounded={radii.container}
              bg={"bg.body"}
              border={"1px solid"}
              borderColor={"border.subtle"}
            >
              <P fontSize={"sm"} color={"fg.muted"}>
                {item.label}
              </P>

              <Heading size={"lg"}>{item.value}</Heading>

              <P fontSize={"xs"} color={"fg.subtle"}>
                {item.helper}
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
          <DataViewTable.Root
            data={OVERTIME_REQUESTS}
            columns={OVERTIME_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={OVERTIME_REQUESTS.length}
            totalData={OVERTIME_REQUESTS.length}
          />
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
