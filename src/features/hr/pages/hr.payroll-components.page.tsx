// src/features/hr/pages/hr.payroll-components.page.tsx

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
  useCreatePayrollComponentMutation,
  usePayrollComponentsQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type {
  PayrollCalculationType,
  PayrollComponentRecord,
  PayrollComponentType,
} from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Komponen",
    type: "text",
    placeholder: "meal_allowance",
  },
  { name: "name", label: "Nama Komponen", type: "text" },
  {
    name: "type",
    label: "Tipe",
    type: "select",
    defaultValue: "earning",
    options: [
      { value: "earning", label: "Pendapatan" },
      { value: "deduction", label: "Potongan" },
      { value: "benefit", label: "Benefit" },
    ],
  },
  {
    name: "calculationType",
    label: "Skema Hitung",
    type: "select",
    defaultValue: "fixed",
    options: [
      { value: "fixed", label: "Tetap" },
      { value: "daily", label: "Harian" },
      { value: "percentage", label: "Persentase" },
      { value: "formula", label: "Formula" },
    ],
  },
  {
    name: "formula",
    label: "Rumus (opsional)",
    type: "textarea",
    optional: true,
  },
];

const COLUMNS: DataViewTableColumn<PayrollComponentRecord>[] = [
  {
    key: "name",
    th: "Nama Komponen",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.name}</P>,
  },
  {
    key: "code",
    th: "Kode",
    accessor: "code",
    width: "180px",
    cell: (row) => (
      <P fontFamily={"mono"} fontSize={"sm"} color={"fg.muted"}>
        {row.code}
      </P>
    ),
  },
  {
    key: "calculationLabel",
    th: "Skema Hitung",
    accessor: "calculationLabel",
    width: "130px",
  },
  {
    key: "typeLabel",
    th: "Tipe",
    accessor: "typeLabel",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.typeLabel}
      </Badge>
    ),
  },
];

export function HrPayrollComponentsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({ modalKey: "hr-payroll-comp-create" });
  const { data, isLoading, isFetching } = usePayrollComponentsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreatePayrollComponentMutation();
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
        title={"Komponen Gaji"}
        description={
          "Master komponen pendapatan, potongan, benefit, dan rumus payroll."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Tambah Komponen"}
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
        emptyTitle={"Belum ada komponen gaji"}
        emptyDescription={
          "Tambahkan komponen pendapatan atau potongan untuk struktur penggajian."
        }
        emptyActionLabel={"Tambah Komponen"}
        onEmptyAction={() => createModal.open()}
      >
        <DataViewTable.Root data={dataList.data} columns={dataList.columns}>
          <DataViewTable.Header />
          <DataViewTable.Body />
        </DataViewTable.Root>
      </MasterTableShell>
      <MasterFormModal
        modalKey={"hr-payroll-comp-create"}
        title={"Tambah Komponen Gaji"}
        fields={FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            code: String(v.code),
            name: String(v.name),
            type: String(v.type) as PayrollComponentType,
            calculationType: String(
              v.calculationType,
            ) as PayrollCalculationType,
            formula: String(v.formula || "") || null,
          });
          toast.success("Komponen gaji baru berhasil ditambahkan.");
        }}
      />
    </AppContentContainer>
  );
}
