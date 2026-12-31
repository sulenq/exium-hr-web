// src/features/hr/pages/hr.payroll-structures.page.tsx

import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
import {
  useCreatePayrollStructureMutation,
  usePayrollStructuresQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { PayrollStructureRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Struktur",
    type: "text",
    placeholder: "STR_SECURITY",
  },
  { name: "name", label: "Nama Struktur", type: "text" },
  { name: "componentsSummary", label: "Ringkasan Komponen", type: "textarea" },
  {
    name: "effectiveFrom",
    label: "Berlaku Mulai",
    type: "date",
    defaultValue: "2026-01-01",
  },
];

const COLUMNS: DataViewTableColumn<PayrollStructureRecord>[] = [
  {
    key: "name",
    th: "Nama Struktur",
    accessor: "name",
    sortable: true,
    width: "230px",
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
    key: "componentsSummary",
    th: "Komponen",
    accessor: "componentsSummary",
    width: "minmax(240px, 1fr)",
  },
  {
    key: "assignedEmployeeCount",
    th: "Karyawan",
    accessor: "assignedEmployeeCount",
    align: "end",
    width: "110px",
  },
];

export function HrPayrollStructuresPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({
    modalKey: "hr-payroll-struct-create",
  });
  const { data, isLoading, isFetching } = usePayrollStructuresQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreatePayrollStructureMutation();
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
        title={"Struktur Gaji"}
        description={"Pengelompokan komponen gaji per jabatan/grade."}
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Struktur"}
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
        emptyTitle={"Belum ada struktur gaji"}
        emptyDescription={
          "Tambahkan template struktur gaji untuk mempermudah penetapan upah karyawan."
        }
        emptyActionLabel={"Tambah Struktur"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
      <MasterFormModal
        modalKey={"hr-payroll-struct-create"}
        title={"Tambah Struktur Gaji"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            code: String(v.code),
            name: String(v.name),
            componentsSummary: String(v.componentsSummary),
            effectiveFrom: String(v.effectiveFrom),
          });
          toast.success("Struktur gaji baru berhasil ditambahkan.");
        }}
      />
    </AppContentContainer>
  );
}
