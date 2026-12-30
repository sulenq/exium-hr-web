// src/routes/ess/requests/leave.tsx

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
import { PageTitle } from "@/features/shared/components/page-title";
import { createFileRoute } from "@tanstack/react-router";

const LEAVE_QUOTAS = [
  { label: "Cuti Tahunan", value: "8 hari", helper: "Dari kuota 12 hari" },
  { label: "Cuti Sakit", value: "2 hari", helper: "Digunakan tahun ini" },
  { label: "Menunggu Persetujuan", value: "1 pengajuan", helper: "Tahunan" },
] as const;

const LEAVE_REQUESTS = [
  {
    id: "lv-1",
    type: "Cuti Tahunan",
    dateRange: "12 – 13 Jan 2027",
    days: 2,
    reason: "Urusan keluarga",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "lv-2",
    type: "Cuti Sakit",
    dateRange: "10 Des 2026",
    days: 1,
    reason: "Pemeriksaan dokter",
    status: "Disetujui",
    colorPalette: "green",
  },
  {
    id: "lv-3",
    type: "Izin Keperluan Khusus",
    dateRange: "28 Nov 2026",
    days: 1,
    reason: "Acara pernikahan saudara",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const LEAVE_COLUMNS: DataViewTableColumn<(typeof LEAVE_REQUESTS)[number]>[] = [
  {
    key: "type",
    th: "Jenis Cuti",
    accessor: "type",
    sortable: true,
    width: "200px",
    cell: (row) => <P fontWeight={"medium"}>{row.type}</P>,
  },
  {
    key: "dateRange",
    th: "Tanggal",
    accessor: "dateRange",
    width: "170px",
  },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "100px",
    cell: (row) => <P>{`${row.days} hari`}</P>,
  },
  {
    key: "reason",
    th: "Alasan",
    accessor: "reason",
    width: "minmax(200px, 1fr)",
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

export const Route = createFileRoute("/ess/requests/leave")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <EssAppShell canAccessHr={true}>
      <VStack gap={4} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <HStack
          justify={"space-between"}
          align={"center"}
          flexWrap={"wrap"}
          gap={3}
        >
          <PageTitle
            title={"Cuti & Izin"}
            description={
              "Ajukan cuti atau izin dan pantau status persetujuannya."
            }
          />

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Cuti"}
          </Button>
        </HStack>

        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4} w={"full"}>
          {LEAVE_QUOTAS.map((item) => (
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
          <DataViewTable.Root data={LEAVE_REQUESTS} columns={LEAVE_COLUMNS}>
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={LEAVE_REQUESTS.length}
            totalData={LEAVE_REQUESTS.length}
          />
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
