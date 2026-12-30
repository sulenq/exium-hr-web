// src/routes/hr/master/ptkp.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { Heading } from "@/design-system/components/typography/heading/heading";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "1",
    code: "TK/0",
    description: "Tidak Kawin, 0 tanggungan",
    amount: 54000000,
    amountLabel: "Rp 54.000.000",
  },
  {
    id: "2",
    code: "K/0",
    description: "Kawin, 0 tanggungan",
    amount: 58500000,
    amountLabel: "Rp 58.500.000",
  },
  {
    id: "3",
    code: "K/1",
    description: "Kawin, 1 tanggungan",
    amount: 63000000,
    amountLabel: "Rp 63.000.000",
  },
  {
    id: "4",
    code: "K/2",
    description: "Kawin, 2 tanggungan",
    amount: 67500000,
    amountLabel: "Rp 67.500.000",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "code",
    th: "Kode PTKP",
    accessor: "code",
    sortable: true,
    width: "140px",
    cell: (row) => (
      <P fontFamily={"mono"} fontWeight={"medium"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "description",
    th: "Keterangan",
    accessor: "description",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "amount",
    th: "Nominal / Tahun",
    accessor: "amount",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "180px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.amountLabel}
      </P>
    ),
  },
];

export const Route = createFileRoute("/hr/master/ptkp")({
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
            <Heading size={"xl"}>{"PTKP"}</Heading>
            <P color={"fg.muted"}>
              {"Master Penghasilan Tidak Kena Pajak untuk perhitungan PPh 21."}
            </P>
          </VStack>
          <Button primary={true}>
            <AppIcon icon={PlusIcon} />
            {"Tambah PTKP"}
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
