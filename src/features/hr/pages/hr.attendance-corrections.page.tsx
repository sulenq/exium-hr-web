// src/features/hr/pages/hr.attendance-corrections.page.tsx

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
  useAttendanceCorrectionsQuery,
  useCreateAttendanceCorrectionMutation,
  useDecideAttendanceCorrectionMutation,
} from "@/features/hr/hooks/use-attendance.query";
import type { AttendanceCorrectionRecord } from "@/features/hr/types/attendance.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { ApprovalActionModal } from "@/features/shared/components/approval-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { CheckIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "type",
    label: "Jenis Koreksi",
    type: "text",
    placeholder: "Lupa clock-out",
  },
  { name: "detail", label: "Keterangan / Usulan", type: "textarea" },
];

const COLUMNS: DataViewTableColumn<AttendanceCorrectionRecord>[] = [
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
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  { key: "type", th: "Jenis", accessor: "type", width: "170px" },
  {
    key: "detail",
    th: "Keterangan",
    accessor: "detail",
    width: "minmax(200px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "140px",
    cell: (row) => <ApprovalStatusPopover summary={row.approvalSummary} />,
  },
];

export function HrAttendanceCorrectionsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: AttendanceCorrectionRecord;
    mode: "approve" | "reject";
  } | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-att-corr-create" });
  const decideModal = usePopDisclosure({ modalKey: "hr-att-corr-decide" });
  const { data, isLoading, isFetching } = useAttendanceCorrectionsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateAttendanceCorrectionMutation();
  const decideMutation = useDecideAttendanceCorrectionMutation();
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
          hidden: (row: AttendanceCorrectionRecord) => row.status !== "pending",
          onClick: (row: AttendanceCorrectionRecord) => {
            setTarget({ row, mode: "approve" });
            decideModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: AttendanceCorrectionRecord) => row.status !== "pending",
          onClick: (row: AttendanceCorrectionRecord) => {
            setTarget({ row, mode: "reject" });
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<AttendanceCorrectionRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Koreksi / Anulir"}
        description={"Antrean koreksi jam presensi dan anulir keterlambatan."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Buat Koreksi"}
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
        emptyTitle={"Belum ada koreksi presensi"}
        emptyDescription={
          "Catat koreksi atau anulir presensi ketika terdapat ketidaksesuaian jam kerja."
        }
        emptyActionLabel={"Buat Koreksi"}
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
        modalKey={"hr-att-corr-create"}
        title={"Buat Koreksi Presensi"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            date: String(v.date),
            type: String(v.type),
            detail: String(v.detail),
          });
          toast.success("Koreksi presensi berhasil diajukan.");
        }}
      />
      <ApprovalActionModal
        modalKey={"hr-att-corr-decide"}
        mode={target?.mode ?? "approve"}
        title={target?.mode === "reject" ? "Tolak Koreksi" : "Setujui Koreksi"}
        description={
          target ? `${target.row.employeeName} • ${target.row.type}` : undefined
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
              ? "Koreksi disetujui."
              : "Koreksi ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
