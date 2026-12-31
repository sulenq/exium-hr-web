// src/features/hr/pages/hr.employees-transfers.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateEmployeeTransferMutation,
  useDecideEmployeeTransferMutation,
  useEmployeeTransfersQuery,
} from "@/features/hr/hooks/use-employee-changes.query";
import type { EmployeeTransferRecord } from "@/features/hr/types/employee-changes.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { ApprovalActionModal } from "@/features/shared/components/approval-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { CheckIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const TRANSFER_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "fromUnit", label: "Unit / Cabang Asal", type: "text" },
  { name: "toUnit", label: "Unit / Cabang Tujuan", type: "text" },
  { name: "effectiveDate", label: "Tanggal Efektif", type: "date" },
  { name: "skNumber", label: "Nomor SK", type: "text", optional: true },
];

const COLUMNS: DataViewTableColumn<EmployeeTransferRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "220px",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "fromUnit", th: "Unit Asal", accessor: "fromUnit", width: "210px" },
  { key: "toUnit", th: "Unit Tujuan", accessor: "toUnit", width: "210px" },
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    width: "140px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "150px",
    cell: (row) => <ApprovalStatusPopover summary={row.approvalSummary} />,
  },
];

export function HrEmployeesTransfersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: EmployeeTransferRecord;
    mode: "approve" | "reject";
  } | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-transfer-create" });
  const decideModal = usePopDisclosure({ modalKey: "hr-transfer-decide" });
  const { data, isLoading, isFetching } = useEmployeeTransfersQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateEmployeeTransferMutation();
  const decideMutation = useDecideEmployeeTransferMutation();

  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "approve",
          label: "Setujui",
          icon: CheckIcon,
          colorPalette: "green",
          hidden: (row: EmployeeTransferRecord) => row.status !== "pending",
          onClick: (row: EmployeeTransferRecord) => {
            setTarget({ row, mode: "approve" });
            decideModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: EmployeeTransferRecord) => row.status !== "pending",
          onClick: (row: EmployeeTransferRecord) => {
            setTarget({ row, mode: "reject" });
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeTransferRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Transfer & Mutasi"}
        description={
          "Kelola perpindahan unit, divisi, dan lokasi kerja karyawan."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Buat Mutasi"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari karyawan atau unit..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada riwayat mutasi"}
        emptyDescription={
          "Buat pengajuan transfer atau mutasi jabatan/site pertama."
        }
        emptyActionLabel={"Buat Mutasi"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root
          data={dataList.data}
          columns={dataList.columns}
          itemActions={dataList.itemActions}
          withStickyMenu={true}
        >
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>

      <MasterFormModal
        modalKey={"hr-transfer-create"}
        title={"Buat Mutasi Karyawan"}
        fields={TRANSFER_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            fromUnit: String(v.fromUnit),
            toUnit: String(v.toUnit),
            effectiveDate: String(v.effectiveDate),
            skNumber: String(v.skNumber || ""),
          });
          toast.success("Pengajuan mutasi berhasil dibuat.");
        }}
      />

      <ApprovalActionModal
        modalKey={"hr-transfer-decide"}
        mode={target?.mode ?? "approve"}
        title={target?.mode === "reject" ? "Tolak Mutasi" : "Setujui Mutasi"}
        description={
          target
            ? `${target.row.employeeName}: ${target.row.fromUnit} → ${target.row.toUnit}`
            : undefined
        }
        isSubmitting={decideMutation.isPending}
        onConfirm={async (note) => {
          if (!target) return;
          await decideMutation.mutateAsync({
            id: target.row.id,
            decision: target.mode,
            note,
          });
          toast.success(
            target.mode === "approve"
              ? "Mutasi berhasil disetujui."
              : "Mutasi berhasil ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
