// src/features/hr/pages/hr.payroll-runs.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { VStack } from "@/design-system/components/layout/flex-box/flex-box";
import { Center } from "@/design-system/components/layout/center/center";
import { Box } from "@/design-system/components/layout/box/box";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import { Button } from "@/design-system/components/button/button/button";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import type { DataViewItemActionsGenerator } from "@/design-system/components/data-display/data-view/data-view.type";
import { ConfirmationTrigger } from "@/design-system/components/feedback/confirmation-trigger/confirmation-trigger";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreatePayrollRunMutation,
  useFinalizePayrollRunMutation,
  usePayrollRunsQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { PayrollRunRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { isConflictError } from "@/shared/utils/api/api-response.utils";
import {
  LockIcon,
  PlusIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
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
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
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
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Run Baru"}
            </Button>
          </MasterFormModal>
        }
      />
      <VStack
        flex={1}
        w={"full"}
        minH={0}
        rounded={radii.container}
        bg={"bg.body"}
        overflow={"hidden"}
      >
        {(!(!isLoading && items.length === 0) || Boolean(search.trim())) && (
          <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
            <SearchInput
              value={search}
              onChange={(e) => {
                ((v) => {
                  setSearch(v);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari data..."}
            />

            {Boolean(search.trim()) && (
              <Button
                variant={"ghost"}
                flexShrink={0}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset"}
              </Button>
            )}
          </ActionHeaderScrollContainer>
        )}

        {isLoading && (
          <VStack flex={1} minH={"260px"} p={4} w={"full"}>
            <Skeleton flex={1} minH={"260px"} w={"full"} />
          </VStack>
        )}

        {!isLoading && items.length === 0 && Boolean(search.trim()) && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoResult query={search.trim() || "filter"}>
              <Button
                variant={"ghost"}
                onClick={() => {
                  ((v) => {
                    setSearch(v);
                    setPage(1);
                  })("");
                  setPage(1);
                }}
              >
                <AppIcon icon={ArrowCounterClockwiseIcon} />
                {"Reset Pencarian"}
              </Button>
            </StateNoResult>

            {isFetching && (
              <Box
                pos={"absolute"}
                inset={0}
                bg={"bg.canvas/50"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                zIndex={2}
              >
                <Loader size={"md"} />
              </Box>
            )}
          </Center>
        )}

        {!isLoading && items.length === 0 && !search.trim() && (
          <Center flex={1} pos={"relative"} p={8} w={"full"}>
            <StateNoData
              title={"Belum ada run payroll"}
              description={
                "Buat batch run payroll baru untuk menghitung gaji periode berjalan."
              }
            >
              <MasterFormModal
                modalKey={"hr-payroll-run-create-empty"}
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
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Buat Run Baru"}
                </Button>
              </MasterFormModal>
            </StateNoData>

            {isFetching && (
              <Box
                pos={"absolute"}
                inset={0}
                bg={"bg.canvas/50"}
                display={"flex"}
                alignItems={"center"}
                justifyContent={"center"}
                zIndex={2}
              >
                <Loader size={"md"} />
              </Box>
            )}
          </Center>
        )}

        {!isLoading && items.length > 0 && (
          <>
            <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
              <DataViewTable.Root
                data={dataList.data}
                columns={dataList.columns}
                itemActions={dataList.itemActions}
                withStickyMenu={true}
              >
                <DataViewTable.Header />
                <DataViewTable.Body />
              </DataViewTable.Root>

              {isFetching && (
                <Box
                  pos={"absolute"}
                  inset={0}
                  bg={"bg.canvas/50"}
                  display={"flex"}
                  alignItems={"center"}
                  justifyContent={"center"}
                  zIndex={2}
                >
                  <Loader size={"md"} />
                </Box>
              )}
            </VStack>

            <DataViewFooter
              page={page}
              pageSize={pageSize}
              currentDataLength={items.length}
              totalData={pagination?.totalItems ?? items.length}
              totalPage={pagination?.totalPages ?? 1}
              setPage={setPage}
              setPageSize={(nextSize) => {
                setPageSize(nextSize);
                setPage(1);
              }}
            />
          </>
        )}
      </VStack>
    </AppContentContainer>
  );
}
