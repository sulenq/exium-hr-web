// src/routes/ess/requests/shift-swap.tsx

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
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const SHIFT_SWAP_REQUESTS = [
  {
    id: "sw-1",
    date: "2026-12-31",
    dateLabel: "Rab, 31 Des 2026",
    fromShift: "Shift Siang (13:00 – 21:00)",
    toShift: "Shift Pagi (08:00 – 16:00)",
    partner: "Rina Pratama",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "sw-2",
    date: "2026-12-12",
    dateLabel: "Jum, 12 Des 2026",
    fromShift: "Shift Pagi (08:00 – 16:00)",
    toShift: "Shift Siang (13:00 – 21:00)",
    partner: "Dimas Saputra",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const SHIFT_SWAP_COLUMNS: DataViewTableColumn<
  (typeof SHIFT_SWAP_REQUESTS)[number]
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
    key: "partner",
    th: "Rekan Pengganti",
    accessor: "partner",
    sortable: true,
    width: "160px",
  },
  {
    key: "fromShift",
    th: "Shift Awal",
    accessor: "fromShift",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "toShift",
    th: "Shift Pengganti",
    accessor: "toShift",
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

export const Route = createFileRoute("/ess/requests/shift-swap")({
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
            <Heading size={"xl"}>{"Tukar Shift"}</Heading>

            <P color={"fg.muted"}>
              {"Ajukan pertukaran jadwal shift dengan rekan kerja Anda."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Ajukan Tukar Shift"}
          </Button>
        </HStack>

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root
            data={SHIFT_SWAP_REQUESTS}
            columns={SHIFT_SWAP_COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={SHIFT_SWAP_REQUESTS.length}
            totalData={SHIFT_SWAP_REQUESTS.length}
          />
        </VStack>
      </VStack>
    </EssAppShell>
  );
}
