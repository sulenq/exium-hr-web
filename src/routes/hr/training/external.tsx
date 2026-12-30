// src/routes/hr/training/external.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrAppShell } from "@/features/shared/components/hr-app-shell";
import { PlusIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { createFileRoute } from "@tanstack/react-router";
import { DUMMY_HR_TRAINING_EXTERNAL_ITEMS } from "@/shared/constants/dummy-data/hr/training/external.dummy";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_TRAINING_EXTERNAL_ITEMS)[number]
>[] = [
  {
    key: "title",
    th: "Program",
    accessor: "title",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.title}</P>,
  },
  {
    key: "provider",
    th: "Penyelenggara",
    accessor: "provider",
    width: "180px",
  },
  {
    key: "participants",
    th: "Peserta",
    accessor: "participants",
    dataType: "number",
    align: "end",
    width: "110px",
    cell: (row) => <P>{`${row.participants} org`}</P>,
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

export const Route = createFileRoute("/hr/training/external")({
  component: RouteComponent,
});

function RouteComponent() {
  const radii = useThemeRadii();
  return (
    <HrAppShell showSwitchToEss={true}>
      <AppContentContainer>
        <PageTitle
          title={"Program Eksternal"}
          description={
            "Pelatihan, seminar, dan sertifikasi dari pihak eksternal."
          }
          actions={
            <Button primary={true}>
              <AppIcon icon={PlusIcon} />
              {"Ajukan Program"}
            </Button>
          }
        />
        <VStack rounded={radii.container} bg={"bg.body"} overflow={"hidden"}>
          <DataViewTable.Root
            data={DUMMY_HR_TRAINING_EXTERNAL_ITEMS}
            columns={COLUMNS}
          >
            <DataViewTable.Header />
            <DataViewTable.Body />
          </DataViewTable.Root>
          <DataViewFooter
            page={1}
            pageSize={20}
            currentDataLength={DUMMY_HR_TRAINING_EXTERNAL_ITEMS.length}
            totalData={DUMMY_HR_TRAINING_EXTERNAL_ITEMS.length}
          />
        </VStack>
      </AppContentContainer>
    </HrAppShell>
  );
}
