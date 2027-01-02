// src/features/ess/pages/ess.payslips.page.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { DownloadSimpleIcon } from "@phosphor-icons/react";
import { PageTitle } from "@/features/shared/components/page-title";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { useEssPayslipsQuery } from "@/features/ess/hooks/use-ess.query";
import type { EssPayslipItem } from "@/features/ess/types/ess-api.type";
import { exportRowsToCsv } from "@/shared/utils/file/download.utils";
import { useMemo } from "react";

const PAYSLIP_COLUMNS: DataViewTableColumn<EssPayslipItem>[] = [
  {
    key: "period",
    th: "Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "paidAt",
    th: "Tanggal Bayar",
    accessor: "paidAt",
    dataType: "date",
    sortable: true,
    width: "160px",
    cell: (row) => <P>{row.paidAtLabel}</P>,
  },
  {
    key: "netSalary",
    th: "Gaji Bersih",
    accessor: "netSalary",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "160px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{row.netSalaryLabel}</P>
    ),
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

const PAYSLIP_ACTIONS: DataViewItemActionsGenerator<EssPayslipItem>[] = [
  {
    key: "download",
    label: "Unduh Rekap",
    icon: DownloadSimpleIcon,
    onClick: (row) => {
      exportRowsToCsv(
        ["Periode", "Tanggal Bayar", "Gaji Bersih", "Status"],
        [[row.period, row.paidAtLabel, row.netSalary, row.status]],
        `slip-gaji-${row.id}.csv`,
      );
      toast.success(`Slip gaji ${row.period} berhasil diunduh.`);
    },
  },
];

export function EssPayslipsPage() {
  // Stores
  const radii = useThemeRadii();
  const { data } = useEssPayslipsQuery();
  const items = useMemo(() => data ?? [], [data]);
  const dataList = useMemo(
    () => ({
      columns: PAYSLIP_COLUMNS,
      data: items,
      batchActions: [],
      itemActions: PAYSLIP_ACTIONS,
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Slip Gaji"}
        description={"Tinjau dan unduh riwayat slip gaji bulanan Anda."}
      />

      <VStack
        flex={1}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        <DataViewTable.Root
          data={dataList.data}
          columns={dataList.columns}
          itemActions={dataList.itemActions}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>

        <DataViewFooter
          page={1}
          pageSize={20}
          currentDataLength={items.length}
          totalData={items.length}
        />
      </VStack>
    </AppContentContainer>
  );
}
