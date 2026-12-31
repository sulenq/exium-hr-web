// src/features/hr/pages/hr.payroll-deductions.page.tsx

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
  useCreatePayrollDeductionMutation,
  usePayrollDeductionsQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { PayrollDeductionRecord } from "@/features/hr/types/payroll.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { formatNumber } from "@/shared/utils/formatter/number.formatter";
import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  {
    name: "type",
    label: "Jenis Potongan",
    type: "text",
    placeholder: "Pinjaman Koperasi",
  },
  {
    name: "installmentLabel",
    label: "Cicilan",
    type: "text",
    placeholder: "1/12",
  },
  {
    name: "monthlyAmount",
    label: "Nominal / Bulan (Rp)",
    type: "number",
    min: 0,
  },
];

const COLUMNS: DataViewTableColumn<PayrollDeductionRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "220px",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  {
    key: "type",
    th: "Jenis Potongan",
    accessor: "type",
    width: "minmax(180px, 1fr)",
  },
  {
    key: "installmentLabel",
    th: "Cicilan",
    accessor: "installmentLabel",
    width: "110px",
  },
  {
    key: "monthlyAmount",
    th: "Nominal / Bln",
    accessor: "monthlyAmount",
    align: "end",
    width: "150px",
    cell: (row) => `Rp ${formatNumber(row.monthlyAmount, { locale: "id-ID" })}`,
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

export function HrPayrollDeductionsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({ modalKey: "hr-payroll-ded-create" });
  const { data, isLoading, isFetching } = usePayrollDeductionsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreatePayrollDeductionMutation();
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
        title={"Pinjaman & Potongan"}
        description={
          "Kelola cicilan pinjaman, kasbon, dan potongan khusus payroll."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Potongan"}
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
        emptyTitle={"Belum ada pinjaman atau potongan"}
        emptyDescription={
          "Catat pinjaman atau potongan karyawan yang berlaku pada payroll."
        }
        emptyActionLabel={"Tambah Potongan"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
      <MasterFormModal
        modalKey={"hr-payroll-ded-create"}
        title={"Tambah Pinjaman / Potongan"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          const emp = DUMMY_EMPLOYEE_ITEMS.find((e) => e.id === v.employeeId);
          await createMutation.mutateAsync({
            employeeId: String(v.employeeId),
            employeeName: emp?.name,
            type: String(v.type),
            installmentLabel: String(v.installmentLabel),
            monthlyAmount: Number(v.monthlyAmount),
          });
          toast.success("Potongan payroll berhasil ditambahkan.");
        }}
      />
    </AppContentContainer>
  );
}
