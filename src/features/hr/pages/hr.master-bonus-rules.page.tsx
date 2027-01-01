// src/features/hr/pages/hr.master-bonus-rules.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_HR_MASTER_BONUS_RULES_ITEMS } from "@/shared/constants/dummy-data/hr/master/bonus-rules.dummy";
import { PlusIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_MASTER_BONUS_RULES_ITEMS)[number]
>[] = [
  {
    key: "name",
    th: "Nama Aturan",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => (
      <VStack align={"start"}>
        <P fontWeight={"medium"}>{row.name}</P>
        <P fontSize={"xs"} color={"fg.subtle"} fontFamily={"mono"}>
          {row.condition}
        </P>
      </VStack>
    ),
  },
  {
    key: "trigger",
    th: "Sumber",
    accessor: "trigger",
    sortable: true,
    width: "140px",
  },
  {
    key: "reward",
    th: "Nominal / Output",
    accessor: "rewardValue",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "160px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.rewardLabel}
      </P>
    ),
  },
  {
    key: "scope",
    th: "Cakupan",
    accessor: "scope",
    width: "170px",
  },
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "110px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

const ACTIONS: DataViewItemActionsGenerator<
  (typeof DUMMY_HR_MASTER_BONUS_RULES_ITEMS)[number]
>[] = [
  {
    key: "edit",
    label: "Ubah Formula",
    onClick: (row) => {
      toast.info(`Ubah aturan "${row.name}" — demo`);
    },
  },
  {
    key: "toggle",
    label: "Aktif / Nonaktifkan",
    onClick: (row) => {
      toast.info(`Toggle status "${row.name}" — demo`);
    },
  },
];

export function HrMasterBonusRulesPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kebijakan Insentif"}
        description={
          "Kelola aturan insentif otomatis berbasis presensi, shift, atau KPI (mis. insentif on-time Rp 200.000) yang dievaluasi saat run payroll."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => {
              toast.info("Tambah kebijakan insentif baru — demo");
            }}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Kebijakan"}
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
          data={DUMMY_HR_MASTER_BONUS_RULES_ITEMS}
          columns={COLUMNS}
          itemActions={ACTIONS}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_HR_MASTER_BONUS_RULES_ITEMS.length}
          totalData={DUMMY_HR_MASTER_BONUS_RULES_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
