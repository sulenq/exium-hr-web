// src/features/hr/pages/hr.master-lookup-tables.page.tsx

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
  useCreateMasterLookupTableMutation,
  useDeleteMasterLookupTableMutation,
  useMasterLookupTablesQuery,
  useUpdateMasterLookupTableMutation,
} from "@/features/hr/hooks/master/use-master-lookup-tables.query";
import type {
  LookupTableMatchMode,
  MasterLookupTable,
} from "@/features/hr/types/master/master-lookup-tables.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Tabel (prefix lookup_table_)",
    type: "text",
    placeholder: "lookup_table_denda_telat",
  },
  { name: "label", label: "Nama Tabel", type: "text" },
  {
    name: "description",
    label: "Keterangan",
    type: "textarea",
    optional: true,
  },
  {
    name: "matchMode",
    label: "Mode Pencocokan",
    type: "select",
    defaultValue: "range",
    options: [
      { value: "range", label: "Range (Batas Bawah)" },
      { value: "exact", label: "Exact (Kunci Tunggal)" },
    ],
  },
  {
    name: "effectiveFrom",
    label: "Berlaku Mulai",
    type: "date",
    defaultValue: "2026-01-01",
  },
];

const COLUMNS: DataViewTableColumn<MasterLookupTable>[] = [
  {
    key: "label",
    th: "Nama Tabel",
    accessor: "label",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.label}</P>,
  },
  {
    key: "code",
    th: "Key Referensi",
    accessor: "code",
    width: "240px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"} color={"fg.muted"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "rowCount",
    th: "Jumlah Baris",
    accessor: "rowCount",
    align: "end",
    width: "120px",
  },
  {
    key: "matchMode",
    th: "Tipe",
    accessor: "matchMode",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.matchMode === "range" ? "purple" : "blue"}
      >
        {row.matchMode === "range" ? "Range" : "Kunci Tunggal"}
      </Badge>
    ),
  },
];

export function HrMasterLookupTablesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterLookupTable | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-master-lookup-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-master-lookup-edit" });
  const { data, isLoading, isFetching } = useMasterLookupTablesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterLookupTableMutation();
  const updateMutation = useUpdateMasterLookupTableMutation();
  const deleteMutation = useDeleteMasterLookupTableMutation();

  const items = useMemo(() => data?.items ?? [], [data]);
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
          onClick: (row: MasterLookupTable) => {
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
            triggerComponent: (row: MasterLookupTable) => (
              <ConfirmationTrigger
                modalKey={`hr-master-lookup-delete-${row.id}`}
                title={"Hapus Tabel Referensi"}
                description={`Tabel ${row.label} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Tabel ${row.label} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterLookupTable>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Tabel Referensi"}
        description={
          "Master custom lookup table (lookup_table_*) untuk formula payroll dan pajak."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Tabel"}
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
        emptyTitle={"Belum ada tabel referensi"}
        emptyDescription={
          "Tambahkan tabel referensi untuk kebutuhan aturan dan formula HR."
        }
        emptyActionLabel={"Tambah Tabel"}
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
        modalKey={"hr-master-lookup-create"}
        title={"Tambah Tabel Referensi"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            code: String(v.code),
            label: String(v.label),
            description: String(v.description || ""),
            matchMode: String(v.matchMode) as LookupTableMatchMode,
            effectiveFrom: String(v.effectiveFrom),
          });
          toast.success("Tabel referensi baru berhasil ditambahkan.");
        }}
      />
      <MasterFormModal
        modalKey={"hr-master-lookup-edit"}
        title={"Ubah Tabel Referensi"}
        fields={FIELDS}
        initialValues={
          editing
            ? {
                code: editing.code,
                label: editing.label,
                description: editing.description,
                matchMode: editing.matchMode,
                effectiveFrom: editing.effectiveFrom,
              }
            : undefined
        }
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              label: String(v.label),
              description: String(v.description || ""),
              matchMode: String(v.matchMode) as LookupTableMatchMode,
              effectiveFrom: String(v.effectiveFrom),
            },
          });
          toast.success(`Tabel ${String(v.label)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
