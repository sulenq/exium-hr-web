// src/features/hr/pages/hr.payroll-components.page.tsx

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
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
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
import { PlusIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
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
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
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
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Komponen"}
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
              title={"Belum ada komponen gaji"}
              description={
                "Tambahkan komponen pendapatan atau potongan untuk struktur penggajian."
              }
            >
              <MasterFormModal
                modalKey={"hr-payroll-comp-create-empty"}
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
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Komponen"}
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
