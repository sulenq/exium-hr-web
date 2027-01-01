// src/features/hr/pages/hr.master-shifts.page.tsx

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
  useCreateMasterShiftMutation,
  useDeleteMasterShiftMutation,
  useMasterShiftsQuery,
  useUpdateMasterShiftMutation,
} from "@/features/hr/hooks/master/use-master-shifts.query";
import type { MasterShift } from "@/features/hr/types/master/master-shifts.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const SHIFT_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Shift", type: "text", placeholder: "PAGI" },
  { name: "name", label: "Nama Shift", type: "text" },
  {
    name: "startTime",
    label: "Jam Mulai (HH:mm)",
    type: "text",
    placeholder: "08:00",
  },
  {
    name: "endTime",
    label: "Jam Selesai (HH:mm)",
    type: "text",
    placeholder: "16:00",
  },
  {
    name: "breakMinutes",
    label: "Istirahat (menit)",
    type: "number",
    defaultValue: 60,
    min: 0,
  },
  {
    name: "lateToleranceMinutes",
    label: "Toleransi Telat (menit)",
    type: "number",
    defaultValue: 15,
    min: 0,
  },
  {
    name: "crossDay",
    label: "Lintas Hari (Shift Malam)",
    type: "switch",
    defaultValue: false,
  },
];

const COLUMNS: DataViewTableColumn<MasterShift>[] = [
  {
    key: "name",
    th: "Nama Shift",
    accessor: "name",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <>
        <P fontWeight={"medium"}>{row.name}</P>
        <P fontSize={"xs"} color={"fg.subtle"}>
          {row.code}
        </P>
      </>
    ),
  },
  { key: "startTime", th: "Mulai", accessor: "startTime", width: "100px" },
  { key: "endTime", th: "Selesai", accessor: "endTime", width: "100px" },
  {
    key: "breakMinutes",
    th: "Istirahat",
    accessor: "breakMinutes",
    align: "end",
    width: "110px",
    cell: (row) => `${row.breakMinutes} mnt`,
  },
  {
    key: "crossDay",
    th: "Tipe",
    accessor: "crossDay",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.crossDay ? "purple" : "blue"}>
        {row.crossDay ? "Lintas Hari" : "Harian"}
      </Badge>
    ),
  },
];

export function HrMasterShiftsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterShift | null>(null);

  const editModal = usePopDisclosure({ modalKey: "hr-master-shift-edit" });
  const { data, isLoading, isFetching } = useMasterShiftsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterShiftMutation();
  const updateMutation = useUpdateMasterShiftMutation();
  const deleteMutation = useDeleteMasterShiftMutation();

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
          onClick: (row: MasterShift) => {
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
            triggerComponent: (row: MasterShift) => (
              <ConfirmationTrigger
                modalKey={`hr-master-shift-delete-${row.id}`}
                title={"Hapus Shift"}
                description={`Shift ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Shift ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterShift>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Shift"}
        description={"Master jam kerja shift, istirahat, dan toleransi telat."}
        actions={
          <MasterFormModal
            modalKey={"hr-master-shift-create"}
            title={"Tambah Shift"}
            fields={SHIFT_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              await createMutation.mutateAsync({
                code: String(v.code),
                name: String(v.name),
                startTime: String(v.startTime),
                endTime: String(v.endTime),
                breakMinutes: Number(v.breakMinutes),
                lateToleranceMinutes: Number(v.lateToleranceMinutes),
                crossDay: Boolean(v.crossDay),
              });
              toast.success("Shift baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Shift"}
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
              title={"Belum ada shift"}
              description={
                "Tambahkan master shift kerja beserta jam masuk dan pulang."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-shift-create-empty"}
                title={"Tambah Shift"}
                fields={SHIFT_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  await createMutation.mutateAsync({
                    code: String(v.code),
                    name: String(v.name),
                    startTime: String(v.startTime),
                    endTime: String(v.endTime),
                    breakMinutes: Number(v.breakMinutes),
                    lateToleranceMinutes: Number(v.lateToleranceMinutes),
                    crossDay: Boolean(v.crossDay),
                  });
                  toast.success("Shift baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Shift"}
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
        modalKey={"hr-master-shift-edit"}
        title={"Ubah Shift"}
        fields={SHIFT_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (v) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(v.code),
              name: String(v.name),
              startTime: String(v.startTime),
              endTime: String(v.endTime),
              breakMinutes: Number(v.breakMinutes),
              lateToleranceMinutes: Number(v.lateToleranceMinutes),
              crossDay: Boolean(v.crossDay),
            },
          });
          toast.success(`Shift ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
