// src/features/hr/pages/hr.payroll-structures.page.tsx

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
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreatePayrollStructureMutation,
  usePayrollStructuresQuery,
} from "@/features/hr/hooks/use-payroll.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { PayrollStructureRecord } from "@/features/hr/types/payroll.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { PlusIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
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
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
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
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Struktur"}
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
              title={"Belum ada struktur gaji"}
              description={
                "Tambahkan template struktur gaji untuk mempermudah penetapan upah karyawan."
              }
            >
              <MasterFormModal
                modalKey={"hr-payroll-struct-create-empty"}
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
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Struktur"}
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
