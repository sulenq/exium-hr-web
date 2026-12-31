// src/features/hr/pages/hr.master-non-shift-hours.page.tsx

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
  useCreateMasterNonShiftHourMutation,
  useDeleteMasterNonShiftHourMutation,
  useMasterNonShiftHoursQuery,
  useUpdateMasterNonShiftHourMutation,
} from "@/features/hr/hooks/master/use-master-non-shift-hours.query";
import type { MasterNonShiftHour } from "@/features/hr/types/master/master-non-shift-hours.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "name",
    label: "Hari / Kelompok",
    type: "text",
    placeholder: "Senin – Kamis",
  },
  {
    name: "workHours",
    label: "Jam Kerja",
    type: "text",
    placeholder: "08:00 – 16:30",
  },
  {
    name: "breakHours",
    label: "Jam Istirahat",
    type: "text",
    placeholder: "12:00 – 13:00",
  },
  {
    name: "lateToleranceMinutes",
    label: "Toleransi Telat (menit)",
    type: "number",
    defaultValue: 15,
    min: 0,
  },
];

const COLUMNS: DataViewTableColumn<MasterNonShiftHour>[] = [
  {
    key: "name",
    th: "Hari",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  { key: "workHours", th: "Jam Kerja", accessor: "workHours", width: "170px" },
  {
    key: "breakHours",
    th: "Jam Istirahat",
    accessor: "breakHours",
    width: "170px",
  },
];

export function HrMasterNonShiftHoursPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterNonShiftHour | null>(null);

  const createModal = usePopDisclosure({
    modalKey: "hr-master-nonshift-create",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-master-nonshift-edit" });
  const { data, isLoading, isFetching } = useMasterNonShiftHoursQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterNonShiftHourMutation();
  const updateMutation = useUpdateMasterNonShiftHourMutation();
  const deleteMutation = useDeleteMasterNonShiftHourMutation();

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
          onClick: (row: MasterNonShiftHour) => {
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
            triggerComponent: (row: MasterNonShiftHour) => (
              <ConfirmationTrigger
                modalKey={`hr-master-nonshift-delete-${row.id}`}
                title={"Hapus Aturan Jam Kerja"}
                description={`Aturan ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Aturan ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterNonShiftHour>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Jam Kerja Non-Shift"}
        description={"Aturan jam kerja tetap untuk karyawan non-shift."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Aturan"}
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
        emptyTitle={"Belum ada aturan jam kerja"}
        emptyDescription={
          "Tambahkan jadwal jam kerja standar untuk karyawan non-shift."
        }
        emptyActionLabel={"Tambah Aturan"}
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
        modalKey={"hr-master-nonshift-create"}
        title={"Tambah Aturan Jam Kerja"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            name: String(v.name),
            workHours: String(v.workHours),
            breakHours: String(v.breakHours),
            lateToleranceMinutes: Number(v.lateToleranceMinutes),
          });
          toast.success("Aturan jam kerja baru berhasil ditambahkan.");
        }}
      />
      <MasterFormModal
        modalKey={"hr-master-nonshift-edit"}
        title={"Ubah Aturan Jam Kerja"}
        fields={FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              name: String(v.name),
              workHours: String(v.workHours),
              breakHours: String(v.breakHours),
              lateToleranceMinutes: Number(v.lateToleranceMinutes),
            },
          });
          toast.success(`Aturan ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
