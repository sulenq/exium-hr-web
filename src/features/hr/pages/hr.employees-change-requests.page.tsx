// src/features/hr/pages/hr.employees-change-requests.page.tsx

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
import { DUMMY_CHANGE_REQUESTS } from "@/shared/constants/dummy-data/hr/employees/change-requests.dummy";
import { SealCheckIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const CHANGE_REQUEST_COLUMNS: DataViewTableColumn<
  (typeof DUMMY_CHANGE_REQUESTS)[number]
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

export function HrEmployeesChangeRequestsPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [target, setTarget] = useState<
    (typeof DUMMY_CHANGE_REQUESTS)[number] | null
  >(null);

  // Hooks
  const verifyModal = usePopDisclosure({
    modalKey: "hr-change-request-verify",
  });

  // Derived Values
  const dataList = useMemo(
    () => ({
      columns: CHANGE_REQUEST_COLUMNS,
      data: DUMMY_CHANGE_REQUESTS,
      batchActions: [],
      itemActions: [
        {
          key: "verify",
          label: "Verifikasi",
          icon: SealCheckIcon,
          iconWeight: "regular",
          colorPalette: "green",
          hidden: (row: (typeof DUMMY_CHANGE_REQUESTS)[number]) =>
            row.status !== "Menunggu",
          onClick: (row: (typeof DUMMY_CHANGE_REQUESTS)[number]) => {
            setTarget(row);
            verifyModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<
        (typeof DUMMY_CHANGE_REQUESTS)[number]
      >[],
    }),
    [verifyModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Permintaan Ubah Data"}
        description={"Tinjau pengajuan perubahan data pribadi dari karyawan."}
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
          currentDataLength={DUMMY_CHANGE_REQUESTS.length}
          totalData={DUMMY_CHANGE_REQUESTS.length}
        />
      </VStack>

      <VerificationActionModal
        modalKey={"hr-change-request-verify"}
        hideTrigger={true}
        title={"Verifikasi Ubah Data"}
        approveLabel={"Setujui"}
        description={
          target ? `${target.employee} • ${target.field}` : undefined
        }
        onConfirm={async (decision) => {
          if (!target) return;
          if (decision === "approve") {
            toast.success(`Menyetujui perubahan ${target.employee} (demo)`);
          } else {
            toast.info(`Menolak perubahan ${target.employee} (demo)`);
          }
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
