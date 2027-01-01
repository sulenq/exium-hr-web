// src/features/hr/pages/hr.reimbursements.page.tsx

import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { PageTitle } from "@/features/shared/components/page-title";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { DUMMY_HR_REIMBURSEMENTS_ITEMS } from "@/shared/constants/dummy-data/hr/reimbursements.dummy";
import { SealCheckIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const COLUMNS: DataViewTableColumn<
  (typeof DUMMY_HR_REIMBURSEMENTS_ITEMS)[number]
>[] = [
  {
    key: "employee",
    th: "Karyawan",
    accessor: "employee",
    sortable: true,
    width: "minmax(180px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.employee}</P>,
  },
  { key: "category", th: "Kategori", accessor: "category", width: "140px" },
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
    key: "amount",
    th: "Nominal",
    accessor: "amount",
    dataType: "number",
    sortable: true,
    align: "end",
    width: "150px",
    cell: (row) => (
      <P fontWeight={"semibold"} fontVariantNumeric={"tabular-nums"}>
        {row.amountLabel}
      </P>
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

export function HrReimbursementsPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [target, setTarget] = useState<
    (typeof DUMMY_HR_REIMBURSEMENTS_ITEMS)[number] | null
  >(null);

  // Hooks
  const verifyModal = usePopDisclosure({
    modalKey: "hr-reimbursement-verify",
  });

  // Derived Values
  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: DUMMY_HR_REIMBURSEMENTS_ITEMS,
      batchActions: [],
      itemActions: [
        {
          key: "verify",
          label: "Verifikasi",
          icon: SealCheckIcon,
          iconWeight: "regular",
          colorPalette: "green",
          hidden: (row: (typeof DUMMY_HR_REIMBURSEMENTS_ITEMS)[number]) =>
            row.status !== "Menunggu",
          onClick: (row: (typeof DUMMY_HR_REIMBURSEMENTS_ITEMS)[number]) => {
            setTarget(row);
            verifyModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<
        (typeof DUMMY_HR_REIMBURSEMENTS_ITEMS)[number]
      >[],
    }),
    [verifyModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Reimbursement"}
        description={"Tinjau dan setujui pengajuan klaim biaya karyawan."}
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
          currentDataLength={DUMMY_HR_REIMBURSEMENTS_ITEMS.length}
          totalData={DUMMY_HR_REIMBURSEMENTS_ITEMS.length}
        />
      </VStack>

      <VerificationActionModal
        modalKey={"hr-reimbursement-verify"}
        hideTrigger={true}
        title={"Verifikasi Reimbursement"}
        approveLabel={"Setujui"}
        description={
          target
            ? `${target.employee} • ${target.category} (${target.amountLabel})`
            : undefined
        }
        onConfirm={async (decision) => {
          if (!target) return;
          if (decision === "approve") {
            toast.success(`Menyetujui klaim ${target.employee} (demo)`);
          } else {
            toast.info(`Menolak klaim ${target.employee} (demo)`);
          }
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
