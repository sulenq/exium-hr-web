// src/features/hr/pages/hr.master-payroll-schedules.page.tsx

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
  useCreateMasterPayrollScheduleMutation,
  useDeleteMasterPayrollScheduleMutation,
  useMasterPayrollSchedulesQuery,
  useUpdateMasterPayrollScheduleMutation,
} from "@/features/hr/hooks/master/use-master-payroll-schedules.query";
import type {
  MasterPayrollSchedule,
  PayrollProrateMethod,
} from "@/features/hr/types/master/master-payroll-schedules.type";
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
  { name: "code", label: "Kode Jadwal", type: "text", placeholder: "MONTHLY" },
  { name: "name", label: "Nama Jadwal", type: "text" },
  {
    name: "cutoffStartDay",
    label: "Mulai Cut-off (Tgl)",
    type: "number",
    min: 1,
    max: 31,
    defaultValue: 21,
  },
  {
    name: "cutoffEndDay",
    label: "Akhir Cut-off (Tgl)",
    type: "number",
    min: 1,
    max: 31,
    defaultValue: 20,
  },
  {
    name: "payDay",
    label: "Tanggal Bayar",
    type: "number",
    min: 1,
    max: 31,
    defaultValue: 25,
  },
  {
    name: "prorateMethod",
    label: "Metode Prorata",
    type: "select",
    defaultValue: "working_days",
    options: [
      { value: "working_days", label: "Hari Kerja" },
      { value: "calendar_days", label: "Hari Kalender" },
      { value: "fixed_30", label: "Tetap 30 Hari" },
    ],
  },
  {
    name: "isDefault",
    label: "Jadikan Default",
    type: "switch",
    defaultValue: false,
  },
];

const COLUMNS: DataViewTableColumn<MasterPayrollSchedule>[] = [
  {
    key: "name",
    th: "Jadwal",
    accessor: "name",
    sortable: true,
    width: "minmax(220px, 1fr)",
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
    key: "cutoff",
    th: "Cut-off Presensi",
    accessor: "cutoffEndDay",
    width: "170px",
    cell: (row) => `Tgl ${row.cutoffStartDay} – ${row.cutoffEndDay}`,
  },
  {
    key: "payDay",
    th: "Pembayaran",
    accessor: "payDay",
    width: "130px",
    cell: (row) => `Tgl ${row.payDay}`,
  },
  {
    key: "isDefault",
    th: "Status",
    accessor: "isDefault",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isDefault ? "blue" : "neutral"}
      >
        {row.isDefault ? "Default" : "Sekunder"}
      </Badge>
    ),
  },
];

export function HrMasterPayrollSchedulesPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterPayrollSchedule | null>(null);

  const editModal = usePopDisclosure({ modalKey: "hr-master-paysched-edit" });
  const { data, isLoading, isFetching } = useMasterPayrollSchedulesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterPayrollScheduleMutation();
  const updateMutation = useUpdateMasterPayrollScheduleMutation();
  const deleteMutation = useDeleteMasterPayrollScheduleMutation();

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
          onClick: (row: MasterPayrollSchedule) => {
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
            triggerComponent: (row: MasterPayrollSchedule) => (
              <ConfirmationTrigger
                modalKey={`hr-master-paysched-delete-${row.id}`}
                title={"Hapus Jadwal Penggajian"}
                description={`Jadwal ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Jadwal ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterPayrollSchedule>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Jadwal Penggajian"}
        description={
          "Master tanggal cut-off presensi, tanggal bayar, dan metode prorata."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-master-paysched-create"}
            title={"Tambah Jadwal Penggajian"}
            fields={FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              await createMutation.mutateAsync({
                code: String(v.code),
                name: String(v.name),
                cutoffStartDay: Number(v.cutoffStartDay),
                cutoffEndDay: Number(v.cutoffEndDay),
                payDay: Number(v.payDay),
                prorateMethod: String(v.prorateMethod) as PayrollProrateMethod,
                isDefault: Boolean(v.isDefault),
              });
              toast.success("Jadwal penggajian baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Jadwal"}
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
              title={"Belum ada jadwal penggajian"}
              description={
                "Tambahkan siklus cut-off dan tanggal pembayaran gaji."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-paysched-create-empty"}
                title={"Tambah Jadwal Penggajian"}
                fields={FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  await createMutation.mutateAsync({
                    code: String(v.code),
                    name: String(v.name),
                    cutoffStartDay: Number(v.cutoffStartDay),
                    cutoffEndDay: Number(v.cutoffEndDay),
                    payDay: Number(v.payDay),
                    prorateMethod: String(
                      v.prorateMethod,
                    ) as PayrollProrateMethod,
                    isDefault: Boolean(v.isDefault),
                  });
                  toast.success("Jadwal penggajian baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Jadwal"}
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
        modalKey={"hr-master-paysched-edit"}
        title={"Ubah Jadwal Penggajian"}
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
              cutoffStartDay: Number(v.cutoffStartDay),
              cutoffEndDay: Number(v.cutoffEndDay),
              payDay: Number(v.payDay),
              prorateMethod: String(v.prorateMethod) as PayrollProrateMethod,
              isDefault: Boolean(v.isDefault),
            },
          });
          toast.success(`Jadwal ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
