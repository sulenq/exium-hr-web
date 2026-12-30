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
import { DUMMY_ESS_ANNOUNCEMENTS_ITEMS } from "@/shared/constants/dummy-data/ess/announcements.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_ESS_ANNOUNCEMENTS_ITEMS)[number]
>[] = [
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
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_ESS_ANNOUNCEMENTS_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_ESS_ANNOUNCEMENTS_ITEMS.length}
            totalData={DUMMY_ESS_ANNOUNCEMENTS_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </EssAppShell>
  );
}
