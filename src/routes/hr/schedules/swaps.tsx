// src/routes/hr/schedules/swaps.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    requester: "Citra Lestari",
    partner: "Rina Pratama",
    date: "2026-12-31",
    dateLabel: "Rab, 31 Des 2026",
    detail: "Siang ↔ Pagi",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "2",
    requester: "Budi Santoso",
    partner: "Dimas Saputra",
    date: "2026-12-12",
    dateLabel: "Jum, 12 Des 2026",
    detail: "Pagi ↔ Siang",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "requester",
    th: "Pengaju",
    accessor: "requester",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.requester}</P>,
  },
  { key: "partner", th: "Pengganti", accessor: "partner", width: "170px" },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P>{row.dateLabel}</P>,
  },
  {
    key: "detail",
    th: "Perubahan",
    accessor: "detail",
    width: "minmax(140px, 1fr)",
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
      toast.success(`Menyetujui tukar shift ${row.requester} (demo)`);
    },
  },
  {
    key: "reject",
    label: "Tolak",
    icon: XIcon,
    colorPalette: "red",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.info(`Menolak tukar shift ${row.requester} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/schedules/swaps")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Tukar Shift"}</Heading>
          <P color={"fg.muted"}>
            {"Persetujuan permintaan tukar shift antar karyawan."}
          </P>
        </VStack>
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
      </VStack>
    </HrAppShell>
  );
}
