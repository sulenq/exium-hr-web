// src/features/hr/pages/hr.schedules.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreateScheduleMutation,
  useSchedulesQuery,
} from "@/features/hr/hooks/use-schedules.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { ScheduleItem } from "@/features/hr/types/schedules.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  { name: "name", label: "Nama Jadwal", type: "text" },
  {
    name: "hours",
    label: "Jam Kerja",
    type: "text",
    placeholder: "08:00 – 16:00",
  },
  { name: "days", label: "Hari Kerja", type: "text", placeholder: "Sen – Jum" },
];

const COLUMNS: DataViewTableColumn<ScheduleItem>[] = [
  {
    key: "name",
    th: "Nama Jadwal",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  { key: "hours", th: "Jam Kerja", accessor: "hours", width: "160px" },
  { key: "days", th: "Hari Kerja", accessor: "days", width: "140px" },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    align: "end",
    width: "100px",
  },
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

export function HrSchedulesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({ modalKey: "hr-schedule-create" });
  const { data, isLoading, isFetching } = useSchedulesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateScheduleMutation();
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
        title={"Jadwal & Shift"}
        description={"Penugasan jadwal kerja dan pola shift per unit."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Atur Jadwal"}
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
        emptyTitle={"Belum ada jadwal kerja"}
        emptyDescription={
          "Atur jadwal dan shift karyawan untuk memulai pemantauan kehadiran."
        }
        emptyActionLabel={"Atur Jadwal"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
      <MasterFormModal
        modalKey={"hr-schedule-create"}
        title={"Tambah Jadwal Kerja"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            name: String(v.name),
            hours: String(v.hours),
            days: String(v.days),
          });
          toast.success("Jadwal baru berhasil ditambahkan.");
        }}
      />
    </AppContentContainer>
  );
}
