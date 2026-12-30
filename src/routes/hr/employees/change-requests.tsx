// src/routes/hr/employees/change-requests.tsx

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

const CHANGE_REQUESTS = [
  {
    id: "cr-1",
    employee: "Alya Putri Rahma",
    field: "Alamat Domisili",
    detail: "Pembaruan alamat rumah & kode pos",
    submittedAt: "2026-12-29",
    submittedAtLabel: "29 Des 2026",
    status: "Menunggu",
    colorPalette: "orange",
  },
  {
    id: "cr-2",
    employee: "Dimas Saputra",
    field: "Rekening Bank",
    detail: "Perubahan nomor rekening penggajian",
    submittedAt: "2026-12-27",
    submittedAtLabel: "27 Des 2026",
    status: "Disetujui",
    colorPalette: "green",
  },
];

const CHANGE_REQUEST_COLUMNS: DataViewTableColumn<
  (typeof CHANGE_REQUESTS)[number]
>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "180px",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "field",
    th: "Data Diubah",
    accessor: "field",
    sortable: true,
    width: "160px",
  },
  {
    key: "detail",
    th: "Keterangan",
    accessor: "detail",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "submittedAt",
    th: "Tanggal Pengajuan",
    accessor: "submittedAt",
    dataType: "date",
    sortable: true,
    width: "150px",
    cell: (row) => <P>{row.submittedAtLabel}</P>,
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

const CHANGE_REQUEST_ACTIONS: DataViewItemActionsGenerator<
  (typeof CHANGE_REQUESTS)[number]
>[] = [
  {
    key: "approve",
    label: "Setujui",
    icon: CheckIcon,
    colorPalette: "green",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.success(`Menyetujui perubahan ${row.employee} (demo)`);
    },
  },
  {
    key: "reject",
    label: "Tolak",
    icon: XIcon,
    colorPalette: "red",
    hidden: (row) => row.status !== "Menunggu",
    onClick: (row) => {
      toast.info(`Menolak perubahan ${row.employee} (demo)`);
    },
  },
];

export const Route = createFileRoute("/hr/employees/change-requests")({
  component: RouteComponent,
});

function RouteComponent() {
  // Stores
  const radii = useThemeRadii();

  return (
    <HrAppShell showSwitchToEss={true}>
      <VStack gap={6} p={{ base: 4, md: 6 }} w={"full"} minH={"full"}>
        <VStack gap={1}>
          <Heading size={"xl"}>{"Permintaan Ubah Data"}</Heading>

          <P color={"fg.muted"}>
            {"Tinjau pengajuan perubahan data pribadi dari karyawan."}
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
            data={CHANGE_REQUESTS}
            columns={CHANGE_REQUEST_COLUMNS}
            itemActions={CHANGE_REQUEST_ACTIONS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>

          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={CHANGE_REQUESTS.length}
            totalData={CHANGE_REQUESTS.length}
          />
        </VStack>
      </VStack>
    </HrAppShell>
  );
}
