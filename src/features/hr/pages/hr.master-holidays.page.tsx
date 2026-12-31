// src/features/hr/pages/hr.master-holidays.page.tsx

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
  useCreateMasterHolidayMutation,
  useDeleteMasterHolidayMutation,
  useMasterHolidaysQuery,
  useUpdateMasterHolidayMutation,
} from "@/features/hr/hooks/master/use-master-holidays.query";
import type {
  HolidayType,
  MasterHoliday,
} from "@/features/hr/types/master/master-holidays.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { NotePencilIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Hari Libur", type: "text" },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "type",
    label: "Jenis",
    type: "select",
    defaultValue: "national",
    options: [
      { value: "national", label: "Libur Nasional" },
      { value: "joint_leave", label: "Cuti Bersama" },
      { value: "company", label: "Libur Perusahaan" },
    ],
  },
  {
    name: "deductsAnnualLeave",
    label: "Potong Cuti Tahunan",
    type: "switch",
    defaultValue: false,
  },
];

const TYPE_META: Record<HolidayType, { label: string; colorPalette: string }> =
  {
    national: { label: "Nasional", colorPalette: "blue" },
    joint_leave: { label: "Cuti Bersama", colorPalette: "orange" },
    company: { label: "Perusahaan", colorPalette: "purple" },
  };

const COLUMNS: DataViewTableColumn<MasterHoliday>[] = [
  {
    key: "name",
    th: "Nama Hari Libur",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "date",
    th: "Tanggal",
    accessor: "date",
    sortable: true,
    width: "150px",
  },
  {
    key: "type",
    th: "Jenis",
    accessor: "type",
    align: "start",
    width: "140px",
    cell: (row) => {
      const meta = TYPE_META[row.type];
      return (
        <Badge variant={"subtle"} colorPalette={meta.colorPalette}>
          {meta.label}
        </Badge>
      );
    },
  },
];

export function HrMasterHolidaysPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterHoliday | null>(null);

  const createModal = usePopDisclosure({
    modalKey: "hr-master-holiday-create",
  });
  const editModal = usePopDisclosure({ modalKey: "hr-master-holiday-edit" });
  const { data, isLoading, isFetching } = useMasterHolidaysQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterHolidayMutation();
  const updateMutation = useUpdateMasterHolidayMutation();
  const deleteMutation = useDeleteMasterHolidayMutation();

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
          onClick: (row: MasterHoliday) => {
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
            triggerComponent: (row: MasterHoliday) => (
              <ConfirmationTrigger
                modalKey={`hr-master-holiday-delete-${row.id}`}
                title={"Hapus Hari Libur"}
                description={`Hari libur ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Hari libur ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterHoliday>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Hari Libur"}
        description={
          "Master hari libur nasional, cuti bersama, dan libur perusahaan."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Libur"}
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
        emptyTitle={"Belum ada hari libur"}
        emptyDescription={
          "Tambahkan daftar hari libur nasional atau cuti bersama."
        }
        emptyActionLabel={"Tambah Libur"}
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
        modalKey={"hr-master-holiday-create"}
        title={"Tambah Hari Libur"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            name: String(v.name),
            date: String(v.date),
            type: String(v.type) as HolidayType,
            deductsAnnualLeave: Boolean(v.deductsAnnualLeave),
          });
          toast.success("Hari libur baru berhasil ditambahkan.");
        }}
      />
      <MasterFormModal
        modalKey={"hr-master-holiday-edit"}
        title={"Ubah Hari Libur"}
        fields={FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              name: String(v.name),
              date: String(v.date),
              type: String(v.type) as HolidayType,
              deductsAnnualLeave: Boolean(v.deductsAnnualLeave),
            },
          });
          toast.success(`Hari libur ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
