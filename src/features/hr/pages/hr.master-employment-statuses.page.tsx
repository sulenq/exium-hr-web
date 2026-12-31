// src/features/hr/pages/hr.master-employment-statuses.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { ConfirmationTrigger } from "@/design-system/components/feedback/confirmation-trigger/confirmation-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateMasterEmploymentStatusMutation,
  useDeleteMasterEmploymentStatusMutation,
  useMasterEmploymentStatusesQuery,
  useUpdateMasterEmploymentStatusMutation,
} from "@/features/hr/hooks/master/use-master-employment-statuses.query";
import type { MasterEmploymentStatus } from "@/features/hr/types/master/master-employment-statuses.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const STATUS_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Status", type: "text", placeholder: "PKWT" },
  {
    name: "name",
    label: "Nama Status",
    type: "text",
    placeholder: "Kontrak (PKWT)",
  },
  {
    name: "description",
    label: "Keterangan",
    type: "textarea",
    optional: true,
  },
  {
    name: "isContractBased",
    label: "Berbasis Kontrak",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "requiresEndDate",
    label: "Wajib Tanggal Akhir",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterEmploymentStatus>[] = [
  {
    key: "name",
    th: "Status Kerja",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <>
        <P fontWeight={"medium"}>{row.name}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {row.code}
        </P>
      </>
    ),
  },
  {
    key: "description",
    th: "Keterangan",
    accessor: "description",
    width: "260px",
  },
  {
    key: "employees",
    th: "Jumlah",
    accessor: "employeeCount",
    align: "end",
    width: "100px",
  },
];

export function HrMasterEmploymentStatusesPage() {
  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterEmploymentStatus | null>(null);

  // Hooks
  const createModal = usePopDisclosure({
    modalKey: "hr-master-emp-status-create",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-master-emp-status-edit" });
  const { data, isLoading, isFetching } = useMasterEmploymentStatusesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterEmploymentStatusMutation();
  const updateMutation = useUpdateMasterEmploymentStatusMutation();
  const deleteMutation = useDeleteMasterEmploymentStatusMutation();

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
          onClick: (row: MasterEmploymentStatus) => {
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
            triggerComponent: (row: MasterEmploymentStatus) => (
              <ConfirmationTrigger
                modalKey={`hr-master-emp-status-delete-${row.id}`}
                title={"Hapus Status Karyawan"}
                description={`Status ${row.name} akan dihapus dari daftar master.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Status ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterEmploymentStatus>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Status Karyawan"}
        description={"Referensi status hubungan kerja (PKWTT, PKWT, Magang)."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Status"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari kode atau status kerja..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada status karyawan"}
        emptyDescription={
          "Tambahkan master status kepegawaian seperti PKWT, PKWTT, atau Probation."
        }
        emptyActionLabel={"Tambah Status"}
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
        modalKey={"hr-master-emp-status-create"}
        title={"Tambah Status Karyawan"}
        fields={STATUS_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (values) => {
          await createMutation.mutateAsync({
            code: String(values.code),
            name: String(values.name),
            description: String(values.description || ""),
            isContractBased: Boolean(values.isContractBased),
            requiresEndDate: Boolean(values.requiresEndDate),
            isActive: Boolean(values.isActive),
          });
          toast.success("Status karyawan baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-master-emp-status-edit"}
        title={"Ubah Status Karyawan"}
        fields={STATUS_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              description: String(values.description || ""),
              isContractBased: Boolean(values.isContractBased),
              requiresEndDate: Boolean(values.requiresEndDate),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Status ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
