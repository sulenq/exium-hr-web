// src/features/hr/pages/hr.overtime.page.tsx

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
  useCreateOvertimeMutation,
  useDecideOvertimeMutation,
  useOvertimeListQuery,
} from "@/features/hr/hooks/use-overtime.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { OvertimeRecord } from "@/features/hr/types/overtime.type";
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
    name: "timeRange",
    label: "Jam Lembur",
    type: "text",
    placeholder: "16:30 – 18:30",
  },
  {
    name: "hours",
    label: "Durasi (jam)",
    type: "number",
    min: 0.5,
    defaultValue: 2,
  },
  {
    name: "reason",
    label: "Keterangan / SPL",
    type: "textarea",
    optional: true,
  },
];

const COLUMNS: DataViewTableColumn<OvertimeRecord>[] = [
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
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  { key: "timeRange", th: "Jam Lembur", accessor: "timeRange", width: "150px" },
  {
    key: "hours",
    th: "Durasi",
    accessor: "hours",
    align: "end",
    width: "100px",
    cell: (row) => `${row.hours} jam`,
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

export function HrOvertimePage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: OvertimeRecord;
    mode: "approve" | "reject";
  } | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-overtime-create" });
  const decideModal = usePopDisclosure({ modalKey: "hr-overtime-decide" });
  const { data, isLoading, isFetching } = useOvertimeListQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateOvertimeMutation();
  const decideMutation = useDecideOvertimeMutation();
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
          hidden: (row: OvertimeRecord) => row.status !== "pending",
          onClick: (row: OvertimeRecord) => {
            setTarget({ row, mode: "approve" });
            decideModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: OvertimeRecord) => row.status !== "pending",
          onClick: (row: OvertimeRecord) => {
            setTarget({ row, mode: "reject" });
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<OvertimeRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Lembur"}
        description={
          "Input SPL manual oleh HR dan persetujuan rekap jam lembur."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Input Lembur"}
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
        emptyTitle={"Belum ada data lembur"}
        emptyDescription={
          "Input SPL atau pengajuan lembur manual untuk diproses persetujuannya."
        }
        emptyActionLabel={"Input Lembur"}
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
        modalKey={"hr-overtime-create"}
        title={"Input Lembur / SPL"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            date: String(v.date),
            timeRange: String(v.timeRange),
            hours: Number(v.hours),
            reason: String(v.reason || ""),
          });
          toast.success("Data lembur berhasil dicatat.");
        }}
      />
      <ApprovalActionModal
        modalKey={"hr-overtime-decide"}
        mode={target?.mode ?? "approve"}
        title={target?.mode === "reject" ? "Tolak Lembur" : "Setujui Lembur"}
        description={
          target
            ? `${target.row.employeeName} • ${target.row.date} (${target.row.hours} jam)`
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
            target.mode === "approve" ? "Lembur disetujui." : "Lembur ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
