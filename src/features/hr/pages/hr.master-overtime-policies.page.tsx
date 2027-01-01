// src/features/hr/pages/hr.master-overtime-policies.page.tsx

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
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreateMasterOvertimePolicyMutation,
  useDeleteMasterOvertimePolicyMutation,
  useMasterOvertimePoliciesQuery,
  useUpdateMasterOvertimePolicyMutation,
} from "@/features/hr/hooks/master/use-master-overtime-policies.query";
import type {
  MasterOvertimePolicy,
  OvertimeCalculationMethod,
} from "@/features/hr/types/master/master-overtime-policies.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  {
    name: "code",
    label: "Kode Kebijakan",
    type: "text",
    placeholder: "OT_WORKDAY",
  },
  { name: "name", label: "Nama Kebijakan", type: "text" },
  {
    name: "calculationMethod",
    label: "Metode Hitung",
    type: "select",
    defaultValue: "multiplier",
    options: [
      { value: "multiplier", label: "Pengali (Multiplier)" },
      { value: "flat_rate", label: "Tarif Tetap (Flat Rate)" },
      { value: "formula", label: "Rumus Kustom (Formula)" },
    ],
  },
  { name: "formulaSummary", label: "Ringkasan Aturan", type: "textarea" },
  {
    name: "effectiveFrom",
    label: "Berlaku Mulai",
    type: "date",
    defaultValue: "2026-01-01",
  },
];

const COLUMNS: DataViewTableColumn<MasterOvertimePolicy>[] = [
  {
    key: "name",
    th: "Kebijakan",
    accessor: "name",
    sortable: true,
    width: "220px",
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
    key: "formulaSummary",
    th: "Aturan Pengali",
    accessor: "formulaSummary",
    width: "minmax(260px, 1fr)",
  },
  {
    key: "effectiveFrom",
    th: "Berlaku Mulai",
    accessor: "effectiveFrom",
    width: "140px",
  },
];

export function HrMasterOvertimePoliciesPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterOvertimePolicy | null>(null);

  const editModal = usePopDisclosure({ modalKey: "hr-master-ot-edit" });
  const { data, isLoading, isFetching } = useMasterOvertimePoliciesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterOvertimePolicyMutation();
  const updateMutation = useUpdateMasterOvertimePolicyMutation();
  const deleteMutation = useDeleteMasterOvertimePolicyMutation();

  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "edit",
          label: "Ubah",
          icon: NotePencilIcon,
          onClick: (row: MasterOvertimePolicy) => {
            setEditing(row);
            editModal.open();
          },
        },
        {
          key: "delete",
          label: "Hapus",
          icon: TrashIcon,
          colorPalette: "red",
          modal: {
            triggerComponent: (row: MasterOvertimePolicy) => (
              <ConfirmationTrigger
                modalKey={`hr-master-ot-delete-${row.id}`}
                title={"Hapus Kebijakan Lembur"}
                description={`Kebijakan ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Kebijakan ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterOvertimePolicy>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Kebijakan Lembur"}
        description={
          "Master aturan pengali upah lembur hari kerja dan hari libur."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-master-ot-create"}
            title={"Tambah Kebijakan Lembur"}
            fields={FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              await createMutation.mutateAsync({
                code: String(v.code),
                name: String(v.name),
                calculationMethod: String(
                  v.calculationMethod,
                ) as OvertimeCalculationMethod,
                formulaSummary: String(v.formulaSummary),
                effectiveFrom: String(v.effectiveFrom),
              });
              toast.success("Kebijakan lembur baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Kebijakan"}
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
              title={"Belum ada kebijakan lembur"}
              description={
                "Tambahkan aturan perhitungan dan tarif lembur perusahaan."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-ot-create-empty"}
                title={"Tambah Kebijakan Lembur"}
                fields={FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  await createMutation.mutateAsync({
                    code: String(v.code),
                    name: String(v.name),
                    calculationMethod: String(
                      v.calculationMethod,
                    ) as OvertimeCalculationMethod,
                    formulaSummary: String(v.formulaSummary),
                    effectiveFrom: String(v.effectiveFrom),
                  });
                  toast.success("Kebijakan lembur baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Kebijakan"}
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
      <MasterFormModal
        modalKey={"hr-master-ot-edit"}
        title={"Ubah Kebijakan Lembur"}
        fields={FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              name: String(v.name),
              calculationMethod: String(
                v.calculationMethod,
              ) as OvertimeCalculationMethod,
              formulaSummary: String(v.formulaSummary),
              effectiveFrom: String(v.effectiveFrom),
            },
          });
          toast.success(`Kebijakan ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
