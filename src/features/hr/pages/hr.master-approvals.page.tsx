// src/features/hr/pages/hr.master-approvals.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { ConfirmationTrigger } from "@/design-system/components/feedback/confirmation-trigger/confirmation-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateMasterApprovalMutation,
  useDeleteMasterApprovalMutation,
  useMasterApprovalsQuery,
  useUpdateMasterApprovalMutation,
} from "@/features/hr/hooks/master/use-master-approvals.query";
import type { MasterApprovalWorkflow } from "@/features/hr/types/master/master-approvals.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import type { ApprovalModuleKey } from "@/shared/types/approval.type";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const APPROVAL_FIELDS: MasterFormFieldDef[] = [
  {
    name: "moduleKey",
    label: "Modul Pengajuan",
    type: "select",
    defaultValue: "leave",
    options: [
      { value: "leave", label: "Cuti & Izin" },
      { value: "overtime", label: "Lembur" },
      { value: "shift_swap", label: "Tukar Shift" },
      { value: "attendance_correction", label: "Koreksi Presensi" },
      { value: "employee_document", label: "Dokumen Karyawan" },
      { value: "employee_transfer", label: "Transfer & Mutasi" },
    ],
  },
  { name: "name", label: "Nama Alur Persetujuan", type: "text" },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterApprovalWorkflow>[] = [
  {
    key: "name",
    th: "Jenis Pengajuan",
    accessor: "name",
    sortable: true,
    width: "220px",
    cell: (row) => (
      <>
        <P fontWeight={"medium"}>{row.name}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {row.moduleKey}
        </P>
      </>
    ),
  },
  {
    key: "flowSummary",
    th: "Alur Persetujuan",
    accessor: "flowSummary",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "levels",
    th: "Jenjang",
    accessor: (row) => row.steps.length,
    align: "end",
    width: "100px",
    cell: (row) => `${row.steps.length} lapis`,
  },
  {
    key: "status",
    th: "Status",
    accessor: "isActive",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isActive ? "green" : "neutral"}
      >
        {row.isActive ? "Aktif" : "Nonaktif"}
      </Badge>
    ),
  },
];

export function HrMasterApprovalsPage() {
  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterApprovalWorkflow | null>(null);

  // Hooks
  const createModal = usePopDisclosure({
    modalKey: "hr-master-approval-create",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-master-approval-edit" });
  const { data, isLoading, isFetching } = useMasterApprovalsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterApprovalMutation();
  const updateMutation = useUpdateMasterApprovalMutation();
  const deleteMutation = useDeleteMasterApprovalMutation();

  // Derived Values
  const items = data?.items ?? [];
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "edit",
          label: "Ubah",
          icon: NotePencilIcon,
          onClick: (row: MasterApprovalWorkflow) => {
            setEditing(row);
            editModal.open();
          },
        },
        {
          key: "delete",
          label: "Hapus",
          icon: TrashIcon,
          colorPalette: "red",
          modal: {
            triggerComponent: (row: MasterApprovalWorkflow) => (
              <ConfirmationTrigger
                modalKey={`hr-master-approval-delete-${row.id}`}
                title={"Hapus Alur Persetujuan"}
                description={`Alur ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Alur ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterApprovalWorkflow>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Alur Persetujuan"}
        description={
          "Konfigurasi jenjang approval modular (SSOT approval_workflows)."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Alur"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari jenis pengajuan atau alur..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada alur persetujuan"}
        emptyDescription={
          "Tambahkan skema persetujuan berjenjang agar pengajuan dapat diproses sesuai aturan."
        }
        emptyActionLabel={"Tambah Alur"}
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
        modalKey={"hr-master-approval-create"}
        title={"Tambah Alur Persetujuan"}
        fields={APPROVAL_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (values) => {
          await createMutation.mutateAsync({
            moduleKey: String(values.moduleKey) as ApprovalModuleKey,
            name: String(values.name),
            isActive: Boolean(values.isActive),
            steps: [
              {
                order: 1,
                approverType: "direct_manager",
                targetLabel: "Atasan Langsung",
                mode: "any",
                fallbackRoleId: "1",
                fallbackRoleName: "Super Admin HR",
              },
            ],
          });
          toast.success("Alur persetujuan baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-master-approval-edit"}
        title={"Ubah Alur Persetujuan"}
        fields={APPROVAL_FIELDS}
        initialValues={
          editing
            ? {
                moduleKey: editing.moduleKey,
                name: editing.name,
                isActive: editing.isActive,
              }
            : undefined
        }
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              moduleKey: String(values.moduleKey) as ApprovalModuleKey,
              name: String(values.name),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Alur ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
