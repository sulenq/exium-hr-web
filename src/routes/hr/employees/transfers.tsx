// src/routes/hr/employees/transfers.tsx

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
import { PlusIcon } from "@phosphor-icons/react";
import { createFileRoute } from "@tanstack/react-router";

const TRANSFER_ITEMS = [
  {
    id: "tr-1",
    employee: "Citra Lestari",
    fromUnit: "Cabang Bandung • Operasional",
    toUnit: "Kantor Pusat • Operasional",
    effectiveDate: "2027-01-15",
    effectiveDateLabel: "15 Jan 2027",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "tr-2",
    employee: "Dimas Saputra",
    fromUnit: "Cabang Surabaya • IT Support",
    toUnit: "Kantor Pusat • Teknologi",
    effectiveDate: "2026-11-01",
    effectiveDateLabel: "1 Nov 2026",
    status: "Selesai",
    colorPalette: "green",
  },
];

const TRANSFER_COLUMNS: DataViewTableColumn<(typeof TRANSFER_ITEMS)[number]>[] =
  [
    {
      key: "employee",
      th: "Karyawan",
      accessor: "employee",
      sortable: true,
      width: "170px",
      cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
    },
    {
      key: "fromUnit",
      th: "Unit Asal",
      accessor: "fromUnit",
      width: "minmax(200px, 1fr)",
    },
    {
      key: "toUnit",
      th: "Unit Tujuan",
      accessor: "toUnit",
      width: "minmax(200px, 1fr)",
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

export const Route = createFileRoute("/hr/employees/transfers")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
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
            <Heading size={"xl"}>{"Transfer & Mutasi"}</Heading>

            <P color={"fg.muted"}>
              {"Kelola perpindahan unit, divisi, maupun lokasi kerja karyawan."}
            </P>
          </VStack>

          <Button primary={true}>
            <AppIcon icon={PlusIcon} />

            {"Buat Mutasi"}
          </Button>
        </HStack>

        <VStack
          rounded={radii.container}
          bg={"bg.body"}
          border={"1px solid"}
          borderColor={"border.subtle"}
          overflow={"hidden"}
        >
          <DataViewTable.Root data={TRANSFER_ITEMS} columns={TRANSFER_COLUMNS}>
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={TRANSFER_ITEMS.length}
            totalData={TRANSFER_ITEMS.length}
          />
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
