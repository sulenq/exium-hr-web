// src/routes/ess/announcements.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { EssAppShell } from "@/features/shared/components/ess-app-shell";
import { PageTitle } from "@/features/shared/components/page-title";
import { createFileRoute } from "@tanstack/react-router";

const ITEMS = [
  {
    id: "an-1",
    title: "Jadwal Libur Tahun Baru 2027",
    date: "2026-12-28",
    dateLabel: "28 Des 2026",
    audience: "Seluruh Karyawan",
    tag: "Penting",
    colorPalette: "blue",
  },
  {
    id: "an-2",
    title: "Pembaruan Kebijakan Klaim Medis",
    date: "2026-12-15",
    dateLabel: "15 Des 2026",
    audience: "Seluruh Karyawan",
    tag: "Info",
    colorPalette: "neutral",
  },
];

const COLUMNS: DataViewTableColumn<(typeof ITEMS)[number]>[] = [
  {
    key: "title",
    th: "Judul Pengumuman",
    accessor: "title",
    sortable: true,
    width: "minmax(260px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  { key: "audience", th: "Target", accessor: "audience", width: "170px" },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    dataType: "date",
    sortable: true,
    width: "140px",
    cell: (row) => <P>{row.dateLabel}</P>,
  },
  {
    key: "tag",
    th: "Kategori",
    accessor: "tag",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.tag}
      </Badge>
    ),
  },
];

export const Route = createFileRoute("/ess/announcements")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <EssAppShell canAccessHr={true}>
      <AppContentContainer>
        <PageTitle
          title={"Pengumuman"}
          description={"Informasi dan broadcast resmi dari perusahaan."}
        />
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
    </EssAppShell>
  );
}
