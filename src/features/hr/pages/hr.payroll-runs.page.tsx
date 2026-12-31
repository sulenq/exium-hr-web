// src/features/hr/pages/hr.payroll-runs.page.tsx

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
  useCreatePayrollRunMutation,
  useFinalizePayrollRunMutation,
  usePayrollRunsQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { PayrollRunRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { isConflictError } from "@/shared/utils/api/api-response.utils";
import { LockIcon, PlusIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const RUN_FIELDS: MasterFormFieldDef[] = [
  {
    name: "period",
    label: "Nama Batch / Periode",
    type: "text",
    placeholder: "Februari 2027 (Reguler)",
  },
  {
    name: "cutoffLabel",
    label: "Tanggal Cut-off",
    type: "text",
    placeholder: "20 Feb 2027",
  },
];

const COLUMNS: DataViewTableColumn<PayrollRunRecord>[] = [
  {
    key: "period",
    th: "Batch / Periode",
    accessor: "period",
    sortable: true,
    width: "minmax(220px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.period}</P>,
  },
  {
    key: "cutoffLabel",
    th: "Cut-off",
    accessor: "cutoffLabel",
    width: "150px",
  },
  {
    key: "employees",
    th: "Karyawan",
    accessor: "employees",
    align: "end",
    width: "110px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "statusLabel",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.statusLabel}
      </Badge>
    ),
  },
];

export function HrPayrollRunsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const createModal = usePopDisclosure({ modalKey: "hr-payroll-run-create" });
  const { data, isLoading, isFetching } = usePayrollRunsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreatePayrollRunMutation();
  const finalizeMutation = useFinalizePayrollRunMutation();
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "finalize",
          label: "Finalisasi & Lock",
          icon: LockIcon,
          colorPalette: "green",
          hidden: (row: PayrollRunRecord) => row.status !== "draft",
          modal: {
            triggerComponent: (row: PayrollRunRecord) => (
              <ConfirmationTrigger
                modalKey={`hr-payroll-run-lock-${row.id}`}
                title={"Finalisasi & Lock Payroll"}
                description={`Periode ${row.period} akan dikunci dan snapshot formula disimpan immutable.`}
                confirmLabel={"Kunci Periode"}
                onConfirm={async () => {
                  try {
                    await finalizeMutation.mutateAsync(row.id);
                    toast.success(`Payroll ${row.period} berhasil dikunci.`);
                  } catch (error) {
                    if (isConflictError(error)) {
                      toast.error(
                        "Periode payroll ini sudah terkunci sebelumnya.",
                      );
                      return;
                    }
                    throw error;
                  }
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<PayrollRunRecord>[],
    }),
    [items, finalizeMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Run Payroll"}
        description={
          "Batch eksekusi, validasi delta, override audit, dan finalisasi snapshot immutable."
        }
        actions={
          <Button
            primary={true}
            variant={"ghost"}
            onClick={() => createModal.open()}
          >
            <AppIcon icon={PlusIcon} />
            {"Buat Run Baru"}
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
        emptyTitle={"Belum ada run payroll"}
        emptyDescription={
          "Buat batch run payroll baru untuk menghitung gaji periode berjalan."
        }
        emptyActionLabel={"Buat Run Baru"}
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
        modalKey={"hr-payroll-run-create"}
        title={"Buat Batch Run Payroll"}
        fields={RUN_FIELDS}
        isSubmitting={createMutation.isPending}
        onSubmitValues={async (v) => {
          await createMutation.mutateAsync({
            period: String(v.period),
            cutoffLabel: String(v.cutoffLabel),
          });
          toast.success("Batch payroll baru berhasil dibuat.");
        }}
      />
    </AppContentContainer>
  );
}
