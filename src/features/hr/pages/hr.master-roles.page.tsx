// src/features/hr/pages/hr.master-roles.page.tsx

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
  useCreateMasterRoleMutation,
  useDeleteMasterRoleMutation,
  useMasterRolesQuery,
  useUpdateMasterRoleMutation,
} from "@/features/hr/hooks/master/use-master-roles.query";
import type { MasterRole } from "@/features/hr/types/master/master-roles.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const ROLE_FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Role",
    type: "text",
    placeholder: "site_supervisor",
  },
  {
    name: "name",
    label: "Nama Role",
    type: "text",
    placeholder: "Supervisor Site",
  },
  {
    name: "description",
    label: "Cakupan Hak Akses",
    type: "textarea",
    optional: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterRole>[] = [
  {
    key: "name",
    th: "Role",
    accessor: "name",
    sortable: true,
    width: "220px",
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
    th: "Hak Akses",
    accessor: "description",
    width: "minmax(240px, 1fr)",
  },
  {
    key: "type",
    th: "Tipe",
    accessor: "isSystemRole",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isSystemRole ? "blue" : "neutral"}
      >
        {row.isSystemRole ? "Sistem" : "Kustom"}
      </Badge>
    ),
  },
  {
    key: "users",
    th: "Pengguna",
    accessor: "userCount",
    align: "end",
    width: "100px",
  },
];

export function HrMasterRolesPage() {
  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterRole | null>(null);

  // Hooks
  const createModal = usePopDisclosure({ modalKey: "hr-master-role-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-master-role-edit" });
  const { data, isLoading, isFetching } = useMasterRolesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterRoleMutation();
  const updateMutation = useUpdateMasterRoleMutation();
  const deleteMutation = useDeleteMasterRoleMutation();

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
          onClick: (row: MasterRole) => {
            setEditing(row);
            editModal.open();
          },
        },
        {
          key: "delete",
          label: "Hapus",
          icon: TrashIcon,
          colorPalette: "red",
          hidden: (row: MasterRole) => row.isSystemRole,
          modal: {
            triggerComponent: (row: MasterRole) => (
              <ConfirmationTrigger
                modalKey={`hr-master-role-delete-${row.id}`}
                title={"Hapus Role"}
                description={`Role ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Role ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterRole>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Role & Hak Akses"}
        description={"Master peran dan cakupan permission pengguna sistem HR."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Role"}
          </Button>
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        searchPlaceholder={"Cari kode atau nama role..."}
        isLoading={isLoading}
        isFetching={isFetching}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada role"}
        emptyDescription={
          "Tambahkan role dan hak akses untuk pengguna sistem HR."
        }
        emptyActionLabel={"Tambah Role"}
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
        modalKey={"hr-master-role-create"}
        title={"Tambah Role & Hak Akses"}
        fields={ROLE_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (values) => {
          await createMutation.mutateAsync({
            code: String(values.code),
            name: String(values.name),
            description: String(values.description || ""),
            permissionKeys: [],
          });
          toast.success("Role baru berhasil ditambahkan.");
        }}
      />

      <MasterFormModal
        modalKey={"hr-master-role-edit"}
        title={"Ubah Role & Hak Akses"}
        fields={ROLE_FIELDS}
        initialValues={
          editing
            ? {
                code: editing.code,
                name: editing.name,
                description: editing.description,
              }
            : undefined
        }
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              description: String(values.description || ""),
            },
          });
          toast.success(`Role ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
