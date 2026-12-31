// src/features/hr/pages/hr.leave-requests.page.tsx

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
  useCreateLeaveRequestMutation,
  useDecideLeaveRequestMutation,
  useLeaveRequestsQuery,
} from "@/features/hr/hooks/use-leave.query";
import type { LeaveRequestRecord } from "@/features/hr/types/leave.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { ApprovalActionModal } from "@/features/shared/components/approval-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { CheckIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const LEAVE_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  {
    name: "type",
    label: "Jenis Cuti",
    type: "text",
    placeholder: "Cuti Tahunan",
  },
  {
    name: "dateRange",
    label: "Rentang Tanggal",
    type: "text",
    placeholder: "12 – 13 Jan 2027",
  },
  {
    name: "days",
    label: "Durasi (hari)",
    type: "number",
    min: 1,
    defaultValue: 1,
  },
];

const COLUMNS: DataViewTableColumn<LeaveRequestRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "type", th: "Jenis Cuti", accessor: "type", width: "180px" },
  { key: "dateRange", th: "Tanggal", accessor: "dateRange", width: "170px" },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    align: "end",
    width: "100px",
    cell: (row) => `${row.days} hari`,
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

export function HrLeaveRequestsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: LeaveRequestRecord;
    mode: "approve" | "reject";
  } | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-leave-create" });
  const decideModal = usePopDisclosure({ modalKey: "hr-leave-decide" });
  const { data, isLoading, isFetching } = useLeaveRequestsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateLeaveRequestMutation();
  const decideMutation = useDecideLeaveRequestMutation();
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
          hidden: (row: LeaveRequestRecord) => row.status !== "pending",
          onClick: (row: LeaveRequestRecord) => {
            setTarget({ row, mode: "approve" });
            decideModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: LeaveRequestRecord) => row.status !== "pending",
          onClick: (row: LeaveRequestRecord) => {
            setTarget({ row, mode: "reject" });
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<LeaveRequestRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Pengajuan Cuti"}
        description={
          "Input manual oleh HR dan antrean persetujuan cuti / izin."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Input Cuti"}
          </Button>
        }
      />
      <MasterTableShell
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada pengajuan cuti"}
        emptyDescription={
          "Input pengajuan cuti atau izin secara manual untuk diproses persetujuannya."
        }
        emptyActionLabel={"Input Cuti"}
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
        modalKey={"hr-leave-create"}
        title={"Input Pengajuan Cuti"}
        fields={LEAVE_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            type: String(v.type),
            dateRange: String(v.dateRange),
            days: Number(v.days),
          });
          toast.success("Pengajuan cuti berhasil dicatat.");
        }}
      />
      <ApprovalActionModal
        modalKey={"hr-leave-decide"}
        mode={target?.mode ?? "approve"}
        title={target?.mode === "reject" ? "Tolak Cuti" : "Setujui Cuti"}
        description={
          target
            ? `${target.row.employeeName} • ${target.row.type} (${target.row.days} hari)`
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
            target.mode === "approve" ? "Cuti disetujui." : "Cuti ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
