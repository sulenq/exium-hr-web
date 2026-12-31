// src/features/hr/pages/hr.attendance-logs.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useAttendanceLogsQuery,
  useCreateManualAttendanceMutation,
} from "@/features/hr/hooks/use-attendance.query";
import type { AttendanceLogRecord } from "@/features/hr/types/attendance.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const MANUAL_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "clockIn",
    label: "Jam Masuk (HH:mm)",
    type: "text",
    placeholder: "08:00",
  },
  {
    name: "clockOut",
    label: "Jam Pulang (HH:mm)",
    type: "text",
    placeholder: "17:00",
  },
  { name: "reason", label: "Alasan Input Manual", type: "textarea" },
];

const COLUMNS: DataViewTableColumn<AttendanceLogRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  { key: "clockIn", th: "Masuk", accessor: "clockIn", width: "90px" },
  { key: "clockOut", th: "Pulang", accessor: "clockOut", width: "90px" },
  { key: "duration", th: "Durasi", accessor: "duration", width: "110px" },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrAttendanceLogsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const manualModal = usePopDisclosure({ modalKey: "hr-att-manual-create" });
  const { data, isLoading, isFetching } = useAttendanceLogsQuery({
    page,
    pageSize,
    search,
  });
  const createManualMutation = useCreateManualAttendanceMutation();
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;
  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [],
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Log Presensi"}
        description={"Catatan mentah clock-in / clock-out dan input manual HR."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => manualModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Input Manual"}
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
        emptyTitle={"Belum ada log presensi"}
        emptyDescription={
          "Belum ada catatan clock-in/clock-out pada periode ini. Anda bisa menambahkannya secara manual."
        }
        emptyActionLabel={"Input Manual"}
        onEmptyAction={() => manualModal.open()}
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
      <MasterFormModal
        modalKey={"hr-att-manual-create"}
        title={"Input Presensi Manual"}
        fields={MANUAL_FIELDS}
        isSubmitting={createManualMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createManualMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            date: String(v.date),
            clockIn: String(v.clockIn),
            clockOut: String(v.clockOut),
            reason: String(v.reason),
          });
          toast.success("Presensi manual berhasil dicatat.");
        }}
      />
    </AppContentContainer>
  );
}
