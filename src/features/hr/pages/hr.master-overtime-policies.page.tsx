// src/features/hr/pages/hr.master-overtime-policies.page.tsx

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
  useCreateMasterOvertimePolicyMutation,
  useDeleteMasterOvertimePolicyMutation,
  useMasterOvertimePoliciesQuery,
  useUpdateMasterOvertimePolicyMutation,
} from "@/features/hr/hooks/master/use-master-overtime-policies.query";
import type {
  MasterOvertimePolicy,
  OvertimeCalculationMethod,
} from "@/features/hr/types/master/master-overtime-policies.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Kebijakan",
    type: "text",
    placeholder: "OT_WORKDAY",
  },
  { name: "name", label: "Nama Kebijakan", type: "text" },
  {
    name: "calculationMethod",
    label: "Metode Hitung",
    type: "select",
    defaultValue: "multiplier",
    options: [
      { value: "multiplier", label: "Pengali (Multiplier)" },
      { value: "flat_rate", label: "Tarif Tetap (Flat Rate)" },
      { value: "formula", label: "Rumus Kustom (Formula)" },
    ],
  },
  { name: "formulaSummary", label: "Ringkasan Aturan", type: "textarea" },
  {
    name: "effectiveFrom",
    label: "Berlaku Mulai",
    type: "date",
    defaultValue: "2026-01-01",
  },
];

const COLUMNS: DataViewTableColumn<MasterOvertimePolicy>[] = [
  {
    key: "name",
    th: "Kebijakan",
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
    key: "formulaSummary",
    th: "Aturan Pengali",
    accessor: "formulaSummary",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "effectiveFrom",
    th: "Berlaku Mulai",
    accessor: "effectiveFrom",
    width: "140px",
  },
];

export function HrMasterOvertimePoliciesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterOvertimePolicy | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-master-ot-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-master-ot-edit" });
  const { data, isLoading, isFetching } = useMasterOvertimePoliciesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterOvertimePolicyMutation();
  const updateMutation = useUpdateMasterOvertimePolicyMutation();
  const deleteMutation = useDeleteMasterOvertimePolicyMutation();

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
          onClick: (row: MasterOvertimePolicy) => {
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
            triggerComponent: (row: MasterOvertimePolicy) => (
              <ConfirmationTrigger
                modalKey={`hr-master-ot-delete-${row.id}`}
                title={"Hapus Kebijakan Lembur"}
                description={`Kebijakan ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Kebijakan ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterOvertimePolicy>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kebijakan Lembur"}
        description={
          "Master aturan pengali upah lembur hari kerja dan hari libur."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Kebijakan"}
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
        emptyTitle={"Belum ada kebijakan lembur"}
        emptyDescription={
          "Tambahkan aturan perhitungan dan tarif lembur perusahaan."
        }
        emptyActionLabel={"Tambah Kebijakan"}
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
        modalKey={"hr-master-ot-create"}
        title={"Tambah Kebijakan Lembur"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            code: String(v.code),
            name: String(v.name),
            calculationMethod: String(
              v.calculationMethod,
            ) as OvertimeCalculationMethod,
            formulaSummary: String(v.formulaSummary),
            effectiveFrom: String(v.effectiveFrom),
          });
          toast.success("Kebijakan lembur baru berhasil ditambahkan.");
        }}
      />
      <MasterFormModal
        modalKey={"hr-master-ot-edit"}
        title={"Ubah Kebijakan Lembur"}
        fields={FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              name: String(v.name),
              calculationMethod: String(
                v.calculationMethod,
              ) as OvertimeCalculationMethod,
              formulaSummary: String(v.formulaSummary),
              effectiveFrom: String(v.effectiveFrom),
            },
          });
          toast.success(`Kebijakan ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
