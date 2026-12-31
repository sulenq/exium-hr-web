// src/features/hr/pages/hr.master-shifts.page.tsx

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
  useCreateMasterShiftMutation,
  useDeleteMasterShiftMutation,
  useMasterShiftsQuery,
  useUpdateMasterShiftMutation,
} from "@/features/hr/hooks/master/use-master-shifts.query";
import type { MasterShift } from "@/features/hr/types/master/master-shifts.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const SHIFT_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Shift", type: "text", placeholder: "PAGI" },
  { name: "name", label: "Nama Shift", type: "text" },
  {
    name: "startTime",
    label: "Jam Mulai (HH:mm)",
    type: "text",
    placeholder: "08:00",
  },
  {
    name: "endTime",
    label: "Jam Selesai (HH:mm)",
    type: "text",
    placeholder: "16:00",
  },
  {
    name: "breakMinutes",
    label: "Istirahat (menit)",
    type: "number",
    defaultValue: 60,
    min: 0,
  },
  {
    name: "lateToleranceMinutes",
    label: "Toleransi Telat (menit)",
    type: "number",
    defaultValue: 15,
    min: 0,
  },
  {
    name: "crossDay",
    label: "Lintas Hari (Shift Malam)",
    type: "switch",
    defaultValue: false,
  },
];

const COLUMNS: DataViewTableColumn<MasterShift>[] = [
  {
    key: "name",
    th: "Nama Shift",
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
  { key: "startTime", th: "Mulai", accessor: "startTime", width: "100px" },
  { key: "endTime", th: "Selesai", accessor: "endTime", width: "100px" },
  {
    key: "breakMinutes",
    th: "Istirahat",
    accessor: "breakMinutes",
    align: "end",
    width: "110px",
    cell: (row) => `${row.breakMinutes} mnt`,
  },
  {
    key: "crossDay",
    th: "Tipe",
    accessor: "crossDay",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.crossDay ? "purple" : "blue"}>
        {row.crossDay ? "Lintas Hari" : "Harian"}
      </Badge>
    ),
  },
];

export function HrMasterShiftsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterShift | null>(null);

  const createModal = usePopDisclosure({ modalKey: "hr-master-shift-create" });
  const editModal = usePopDisclosure({ modalKey: "hr-master-shift-edit" });
  const { data, isLoading, isFetching } = useMasterShiftsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterShiftMutation();
  const updateMutation = useUpdateMasterShiftMutation();
  const deleteMutation = useDeleteMasterShiftMutation();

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
          onClick: (row: MasterShift) => {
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
            triggerComponent: (row: MasterShift) => (
              <ConfirmationTrigger
                modalKey={`hr-master-shift-delete-${row.id}`}
                title={"Hapus Shift"}
                description={`Shift ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Shift ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterShift>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Shift"}
        description={"Master jam kerja shift, istirahat, dan toleransi telat."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Shift"}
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
        emptyTitle={"Belum ada shift"}
        emptyDescription={
          "Tambahkan master shift kerja beserta jam masuk dan pulang."
        }
        emptyActionLabel={"Tambah Shift"}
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
        modalKey={"hr-master-shift-create"}
        title={"Tambah Shift"}
        fields={SHIFT_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            code: String(v.code),
            name: String(v.name),
            startTime: String(v.startTime),
            endTime: String(v.endTime),
            breakMinutes: Number(v.breakMinutes),
            lateToleranceMinutes: Number(v.lateToleranceMinutes),
            crossDay: Boolean(v.crossDay),
          });
          toast.success("Shift baru berhasil ditambahkan.");
        }}
      />
      <MasterFormModal
        modalKey={"hr-master-shift-edit"}
        title={"Ubah Shift"}
        fields={SHIFT_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              name: String(v.name),
              startTime: String(v.startTime),
              endTime: String(v.endTime),
              breakMinutes: Number(v.breakMinutes),
              lateToleranceMinutes: Number(v.lateToleranceMinutes),
              crossDay: Boolean(v.crossDay),
            },
          });
          toast.success(`Shift ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
