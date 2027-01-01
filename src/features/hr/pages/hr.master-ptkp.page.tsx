// src/features/hr/pages/hr.master-ptkp.page.tsx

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
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreateMasterPtkpMutation,
  useDeleteMasterPtkpMutation,
  useMasterPtkpQuery,
  useUpdateMasterPtkpMutation,
} from "@/features/hr/hooks/master/use-master-ptkp.query";
import type {
  MasterPtkp,
  PtkpTerCategory,
} from "@/features/hr/types/master/master-ptkp.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import { formatNumber } from "@/shared/utils/formatter/number.formatter";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode PTKP", type: "text", placeholder: "K/3" },
  { name: "label", label: "Keterangan", type: "text" },
  {
    name: "annualAmount",
    label: "Nominal / Tahun (Rp)",
    type: "number",
    min: 0,
  },
  {
    name: "terCategory",
    label: "Kategori TER",
    type: "select",
    defaultValue: "A",
    options: [
      { value: "A", label: "Kategori A" },
      { value: "B", label: "Kategori B" },
      { value: "C", label: "Kategori C" },
    ],
  },
  {
    name: "effectiveFrom",
    label: "Berlaku Mulai",
    type: "date",
    defaultValue: "2024-01-01",
  },
];

const COLUMNS: DataViewTableColumn<MasterPtkp>[] = [
  {
    key: "code",
    th: "Kode PTKP",
    accessor: "code",
    sortable: true,
    width: "120px",
    cell: (row) => <P fontWeight={"medium"}>{row.code}</P>,
  },
  {
    key: "label",
    th: "Keterangan",
    accessor: "label",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "terCategory",
    th: "TER",
    accessor: "terCategory",
    align: "start",
    width: "100px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={"blue"}>
        {`TER ${row.terCategory}`}
      </Badge>
    ),
  },
  {
    key: "annualAmount",
    th: "Nominal / Tahun",
    accessor: "annualAmount",
    align: "end",
    width: "170px",
    cell: (row) => `Rp ${formatNumber(row.annualAmount, { locale: "id-ID" })}`,
  },
];

export function HrMasterPtkpPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterPtkp | null>(null);

  const editModal = usePopDisclosure({ modalKey: "hr-master-ptkp-edit" });
  const { data, isLoading, isFetching } = useMasterPtkpQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterPtkpMutation();
  const updateMutation = useUpdateMasterPtkpMutation();
  const deleteMutation = useDeleteMasterPtkpMutation();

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
          onClick: (row: MasterPtkp) => {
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
            triggerComponent: (row: MasterPtkp) => (
              <ConfirmationTrigger
                modalKey={`hr-master-ptkp-delete-${row.id}`}
                title={"Hapus PTKP"}
                description={`Kode PTKP ${row.code} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`PTKP ${row.code} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterPtkp>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"PTKP"}
        description={
          "Master Penghasilan Tidak Kena Pajak (PPh 21) & kategori TER."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-master-ptkp-create"}
            title={"Tambah PTKP"}
            fields={FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              await createMutation.mutateAsync({
                code: String(v.code),
                label: String(v.label),
                annualAmount: Number(v.annualAmount),
                terCategory: String(v.terCategory) as PtkpTerCategory,
                effectiveFrom: String(v.effectiveFrom),
              });
              toast.success("PTKP baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah PTKP"}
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
              title={"Belum ada data PTKP"}
              description={
                "Tambahkan status dan nilai PTKP untuk perhitungan pajak penghasilan."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-ptkp-create-empty"}
                title={"Tambah PTKP"}
                fields={FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  await createMutation.mutateAsync({
                    code: String(v.code),
                    label: String(v.label),
                    annualAmount: Number(v.annualAmount),
                    terCategory: String(v.terCategory) as PtkpTerCategory,
                    effectiveFrom: String(v.effectiveFrom),
                  });
                  toast.success("PTKP baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah PTKP"}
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
        modalKey={"hr-master-ptkp-edit"}
        title={"Ubah PTKP"}
        fields={FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              label: String(v.label),
              annualAmount: Number(v.annualAmount),
              terCategory: String(v.terCategory) as PtkpTerCategory,
              effectiveFrom: String(v.effectiveFrom),
            },
          });
          toast.success(`PTKP ${String(v.code)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
