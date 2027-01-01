// src/features/hr/pages/hr.reports-client-billing.page.tsx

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
import { DUMMY_HR_REPORT_CLIENT_BILLING_ITEMS } from "@/shared/constants/dummy-data/hr/reports/client-billing.dummy";
import { DownloadSimpleIcon } from "@phosphor-icons/react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_REPORT_CLIENT_BILLING_ITEMS)[number]
>[] = [
  {
    key: "clientSite",
    th: "Klien & Site",
    accessor: "clientSite",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <VStack gap={1}>
        <P fontWeight={"medium"}>{row.clientSite}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {row.period}
        </P>
      </VStack>
    ),
  },
  {
    key: "contractedHeadcount",
    th: "Kuota Kontrak",
    accessor: "contractedHeadcount",
    align: "end",
    width: "130px",
  },
  {
    key: "actualShifts",
    th: "Shift Realisasi",
    accessor: "actualShifts",
    align: "end",
    width: "130px",
  },
  {
    key: "overtimeHours",
    th: "Lembur",
    accessor: "overtimeHours",
    align: "end",
    width: "110px",
  },
  {
    key: "estimatedTotal",
    th: "Estimasi Tagihan",
    accessor: "estimatedTotal",
    align: "end",
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.estimatedTotal}</P>,
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "160px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrReportsClientBillingPage() {
  // Stores
  const radii = useThemeRadii();

  return (
    <AppContentContainer>
      <PageTitle
        title={"Rekap Penagihan Klien"}
        description={
          "Rekapitulasi kehadiran, lembur, dan selisih kuota personel per kontrak klien sebagai dasar invoice (P1)."
        }
        actions={
          <Button
            variant={"outline"}
            onClick={() => {
              toast.info("Ekspor billing sheet CSV/Excel — demo (P1)");
            }}
          >
            <AppIcon icon={DownloadSimpleIcon} />
            {"Ekspor CSV"}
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
          data={DUMMY_HR_REPORT_CLIENT_BILLING_ITEMS}
          columns={COLUMNS}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={DUMMY_HR_REPORT_CLIENT_BILLING_ITEMS.length}
          totalData={DUMMY_HR_REPORT_CLIENT_BILLING_ITEMS.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
