// src/features/hr/pages/hr.master-positions.page.tsx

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
  useCreateMasterPositionMutation,
  useDeleteMasterPositionMutation,
  useMasterPositionsQuery,
  useUpdateMasterPositionMutation,
} from "@/features/hr/hooks/master/use-master-positions.query";
import type { MasterPosition } from "@/features/hr/types/master/master-positions.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const POSITION_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Jabatan", type: "text", placeholder: "POS-04" },
  { name: "name", label: "Nama Jabatan", type: "text" },
  {
    name: "level",
    label: "Level",
    type: "text",
    placeholder: "Level Penyelia",
  },
  { name: "grade", label: "Grade", type: "text", placeholder: "Grade 4" },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterPosition>[] = [
  {
    key: "name",
    th: "Jabatan",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => (
      <>
        <P fontWeight={"medium"}>{row.name}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {row.code}
        </P>
      </>
    ),
  },
  { key: "level", th: "Level", accessor: "level", width: "180px" },
  { key: "grade", th: "Grade", accessor: "grade", width: "140px" },
];

export function HrMasterPositionsPage() {
  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterPosition | null>(null);

  // Hooks
  const createModal = usePopDisclosure({
    modalKey: "hr-master-position-create",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-master-position-edit" });
  const { data, isLoading, isFetching } = useMasterPositionsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterPositionMutation();
  const updateMutation = useUpdateMasterPositionMutation();
  const deleteMutation = useDeleteMasterPositionMutation();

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
          onClick: (row: MasterPosition) => {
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
            triggerComponent: (row: MasterPosition) => (
              <ConfirmationTrigger
                modalKey={`hr-master-position-delete-${row.id}`}
                title={"Hapus Jabatan"}
                description={`Jabatan ${row.name} akan dihapus dari daftar master.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Jabatan ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterPosition>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Jabatan & Grade"}
        description={"Master jabatan, level organisasi, dan grading."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Jabatan"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari jabatan, level, atau grade..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada jabatan"}
        emptyDescription={
          "Tambahkan master jabatan dan grade kepegawaian pertama."
        }
        emptyActionLabel={"Tambah Jabatan"}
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
        modalKey={"hr-master-position-create"}
        title={"Tambah Jabatan & Grade"}
        fields={POSITION_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (values) => {
          await createMutation.mutateAsync({
            code: String(values.code),
            name: String(values.name),
            level: String(values.level),
            grade: String(values.grade),
            isActive: Boolean(values.isActive),
          });
          toast.success("Jabatan baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-master-position-edit"}
        title={"Ubah Jabatan & Grade"}
        fields={POSITION_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              level: String(values.level),
              grade: String(values.grade),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Jabatan ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
