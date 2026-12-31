// src/features/hr/pages/hr.schedules-swaps.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateShiftSwapMutation,
  useDecideShiftSwapMutation,
  useShiftSwapsQuery,
} from "@/features/hr/hooks/use-schedules.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { ShiftSwapRecord } from "@/features/hr/types/schedules.type";
import { ApprovalActionModal } from "@/features/shared/components/approval-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { isConflictError } from "@/shared/utils/api/api-response.utils";
import { CheckIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const EMPLOYEE_OPTIONS = DUMMY_EMPLOYEE_ITEMS.map((e) => ({
  value: e.id,
  label: `${e.name} (${e.nip})`,
}));

const SWAP_FIELDS: MasterFormFieldDef[] = [
  {
    name: "requesterId",
    label: "Pengaju",
    type: "select",
    options: EMPLOYEE_OPTIONS,
  },
  {
    name: "partnerId",
    label: "Rekan Pengganti",
    type: "select",
    options: EMPLOYEE_OPTIONS,
  },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "detail",
    label: "Perubahan Shift",
    type: "text",
    placeholder: "Pagi ↔ Siang",
  },
];

const COLUMNS: DataViewTableColumn<ShiftSwapRecord>[] = [
  {
    key: "requesterName",
    th: "Pengaju",
    accessor: "requesterName",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.requesterName}</P>,
  },
  {
    key: "partnerName",
    th: "Pengganti",
    accessor: "partnerName",
    width: "170px",
  },
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  {
    key: "detail",
    th: "Perubahan",
    accessor: "detail",
    width: "minmax(160px, 1fr)",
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

export function HrSchedulesSwapsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<{
    row: ShiftSwapRecord;
    mode: "approve" | "reject";
  } | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-swap-create" });
  const decideModal = usePopDisclosure({ modalKey: "hr-swap-decide" });
  const { data, isLoading, isFetching } = useShiftSwapsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateShiftSwapMutation();
  const decideMutation = useDecideShiftSwapMutation();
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
          hidden: (row: ShiftSwapRecord) => row.status !== "pending",
          onClick: (row: ShiftSwapRecord) => {
            setTarget({ row, mode: "approve" });
            decideModal.open();
          },
        },
        {
          key: "reject",
          label: "Tolak",
          icon: XIcon,
          colorPalette: "red",
          hidden: (row: ShiftSwapRecord) => row.status !== "pending",
          onClick: (row: ShiftSwapRecord) => {
            setTarget({ row, mode: "reject" });
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<ShiftSwapRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Tukar Shift"}
        description={
          "Input dan persetujuan tukar shift antar karyawan (aman dari bentrok 409 Conflict)."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Input Tukar Shift"}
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
        emptyTitle={"Belum ada pengajuan tukar shift"}
        emptyDescription={
          "Input permintaan tukar shift antar karyawan agar tercatat dan bebas bentrok jadwal."
        }
        emptyActionLabel={"Input Tukar Shift"}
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
        modalKey={"hr-swap-create"}
        title={"Input Tukar Shift"}
        fields={SWAP_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const req = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.requesterId);
          const part = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.partnerId);
          await createMutation.mutateAsync({
            requesterId: String(v.requesterId),
            requesterName: req?.name,
            partnerId: String(v.partnerId),
            partnerName: part?.name,
            date: String(v.date),
            detail: String(v.detail),
          });
          toast.success("Pengajuan tukar shift berhasil dibuat.");
        }}
      />
      <ApprovalActionModal
        modalKey={"hr-swap-decide"}
        mode={target?.mode ?? "approve"}
        title={
          target?.mode === "reject"
            ? "Tolak Tukar Shift"
            : "Setujui Tukar Shift"
        }
        description={
          target
            ? `${target.row.requesterName} ↔ ${target.row.partnerName} (${target.row.date})`
            : undefined
        }
        isSubmitting={decideMutation.isPending}
        onConfirm={async (note) => {
          if (!target) return;
          try {
            await decideMutation.mutateAsync({
              id: target.row.id,
              decision: target.mode,
              note,
            });
            toast.success(
              target.mode === "approve"
                ? "Tukar shift disetujui."
                : "Tukar shift ditolak.",
            );
            setTarget(null);
          } catch (error) {
            if (isConflictError(error)) {
              toast.error(
                "Konflik: slot shift ini sudah lebih dulu disetujui untuk pengajuan lain.",
              );
              return;
            }
            throw error;
          }
        }}
      />
    </AppContentContainer>
  );
}
