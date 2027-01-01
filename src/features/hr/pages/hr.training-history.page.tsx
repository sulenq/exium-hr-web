// src/features/hr/pages/hr.training-history.page.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { DUMMY_HR_TRAINING_HISTORY_ITEMS } from "@/shared/constants/dummy-data/hr/training/history.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_TRAINING_HISTORY_ITEMS)[number]
>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "190px",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  {
    key: "program",
    th: "Program",
    accessor: "program",
    width: "minmax(240px, 1fr)",
  },
  { key: "date", th: "Tanggal", accessor: "date", width: "140px" },
  {
    key: "status",
    th: "Hasil",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrTrainingHistoryPage() {
  const radii = useThemeRadii();
  return (
    <AppContentContainer>
      <PageTitle
        title={"Riwayat Diklat"}
        description={"Arsip keikutsertaan dan kelulusan diklat karyawan."}
      />
      <VStack
        flex={1}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        <DataViewTable.Root
          data={DUMMY_HR_TRAINING_HISTORY_ITEMS}
          columns={COLUMNS}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_HR_TRAINING_HISTORY_ITEMS.length}
          totalData={DUMMY_HR_TRAINING_HISTORY_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
