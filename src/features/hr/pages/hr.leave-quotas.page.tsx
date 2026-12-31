// src/features/hr/pages/hr.leave-quotas.page.tsx

import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useAdjustLeaveQuotaMutation,
  useLeaveQuotasQuery,
} from "@/features/hr/hooks/use-leave.query";
import type { LeaveQuotaRecord } from "@/features/hr/types/leave.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { PencilSimpleIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const ADJUST_QUOTA_FIELDS: MasterFormFieldDef[] = [
  {
    name: "total",
    label: "Kuota Tahunan (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "carriedOver",
    label: "Carry Over / Saldo Terbawa (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "used",
    label: "Terpakai (hari)",
    type: "number",
    min: 0,
    max: 365,
  },
  {
    name: "note",
    label: "Alasan Penyesuaian / Anulir",
    type: "textarea",
    placeholder: "Tuliskan alasan koreksi atau anulir kuota cuti...",
  },
];

const COLUMNS: DataViewTableColumn<LeaveQuotaRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(240px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell
        employeeId={row.employeeId}
        name={row.employeeName}
        subtitle={row.department}
      />
    ),
  },
  {
    key: "leaveTypeName",
    th: "Jenis & Tahun",
    accessor: "leaveTypeName",
    width: "160px",
    cell: (row) => (
      <VStack>
        <P>{row.leaveTypeName}</P>

        <P fontSize={"sm"} color={"fg.subtle"}>
          {String(row.year)}
        </P>
      </VStack>
    ),
  },
  {
    key: "total",
    th: "Kuota",
    accessor: "total",
    align: "end",
    width: "90px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.total)}</P>
    ),
  },
  {
    key: "carriedOver",
    th: "Carry Over",
    accessor: "carriedOver",
    align: "end",
    width: "110px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.carriedOver)}</P>
    ),
  },
  {
    key: "used",
    th: "Terpakai",
    accessor: "used",
    align: "end",
    width: "100px",
    cell: (row) => (
      <P fontVariantNumeric={"tabular-nums"}>{String(row.used)}</P>
    ),
  },
  {
    key: "remaining",
    th: "Sisa",
    accessor: "remaining",
    align: "start",
    width: "110px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.remaining < 0 ? "red" : row.remaining <= 2 ? "orange" : "green"
        }
      >
        {`${row.remaining} hari`}
      </Badge>
    ),
  },
  {
    key: "updatedByName",
    th: "Pembaruan Terakhir",
    accessor: "updatedByName",
    width: "210px",
    cell: (row) => (
      <VStack>
        <P>{row.updatedByName ?? "-"}</P>

        {row.adjustmentNote && (
          <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
            {row.adjustmentNote}
          </P>
        )}
      </VStack>
    ),
  },
];

export function HrLeaveQuotasPage() {
  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<LeaveQuotaRecord | null>(null);

  // Hooks
  const adjustModal = usePopDisclosure({ modalKey: "hr-leave-quota-adjust" });
  const { data, isLoading, isFetching, isError, refetch } = useLeaveQuotasQuery(
    {
      page,
      pageSize,
      search,
    },
  );
  const adjustMutation = useAdjustLeaveQuotaMutation();

  // Derived Values
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "adjust",
          label: "Edit / Anulir Kuota",
          icon: PencilSimpleIcon,
          onClick: (row: LeaveQuotaRecord) => {
            setEditing(row);
            adjustModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<LeaveQuotaRecord>[],
    }),
    [items, adjustModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kuota Cuti"}
        description={
          "Kelola, sesuaikan, atau anulir saldo cuti tahunan per karyawan lengkap dengan catatan audit."
        }
      />

      <MasterTableShell
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        searchPlaceholder={"Cari nama karyawan, divisi, atau jenis cuti..."}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        onRetry={() => {
          void refetch();
        }}
        page={page}
        pageSize={pageSize}
        currentDataLength={items.length}
        totalData={pagination?.totalItems ?? items.length}
        totalPage={pagination?.totalPages ?? 1}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
        emptyTitle={"Belum ada data kuota cuti"}
        emptyDescription={
          "Saldo dan alokasi kuota cuti karyawan akan tampil setelah dikonfigurasi."
        }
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
        modalKey={"hr-leave-quota-adjust"}
        title={
          editing
            ? `Sesuaikan Kuota — ${editing.employeeName}`
            : "Sesuaikan Kuota Cuti"
        }
        submitLabel={"Simpan Perubahan"}
        fields={ADJUST_QUOTA_FIELDS}
        initialValues={
          editing
            ? {
                total: editing.total,
                carriedOver: editing.carriedOver,
                used: editing.used,
                note: editing.adjustmentNote ?? "",
              }
            : undefined
        }
        isSubmitting={adjustMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await adjustMutation.mutateAsync({
            id: editing.id,
            payload: {
              total: Number(v.total),
              carriedOver: Number(v.carriedOver),
              used: Number(v.used),
              note: String(v.note),
            },
          });
          toast.success(
            `Kuota cuti ${editing.employeeName} berhasil diperbarui.`,
          );
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
