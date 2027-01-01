// src/features/hr/pages/hr.schedules-relievers.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_HR_SCHEDULES_RELIEVERS_ITEMS } from "@/shared/constants/dummy-data/hr/schedules/relievers.dummy";
import { PlusIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_SCHEDULES_RELIEVERS_ITEMS)[number]
>[] = [
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "dateLabel",
    width: "140px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "siteName",
    th: "Client Site & Shift",
    accessor: "siteName",
    width: "minmax(220px, 1fr)",
    cell: (row) => (
      <VStack gap={1}>
        <P fontWeight={"medium"}>{row.siteName}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {row.shiftName}
        </P>
      </VStack>
    ),
  },
  {
    key: "absentEmployee",
    th: "Berhalangan",
    accessor: "absentEmployee",
    width: "160px",
  },
  {
    key: "relieverEmployee",
    th: "Pengganti (Reliever)",
    accessor: "relieverEmployee",
    width: "170px",
  },
  {
    key: "reason",
    th: "Keterangan",
    accessor: "reason",
    width: "200px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "150px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrSchedulesRelieversPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Reliever / Backup Shift"}
        description={
          "Penugasan personel pengganti dari pool backup saat petugas utama izin, cuti, atau berhalangan hadir."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => {
              toast.info("Tunjuk reliever backup baru — demo (P1)");
            }}
          >
            <AppIcon icon={PlusIcon} />
            {"Tunjuk Reliever"}
          </Button>
        }
      />

      <VStack
        flex={1}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        <DataViewTable.Root
          data={DUMMY_HR_SCHEDULES_RELIEVERS_ITEMS}
          columns={COLUMNS}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_HR_SCHEDULES_RELIEVERS_ITEMS.length}
          totalData={DUMMY_HR_SCHEDULES_RELIEVERS_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
