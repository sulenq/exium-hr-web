// src/features/hr/pages/hr.master-positions.page.tsx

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
  useCreateMasterPositionMutation,
  useDeleteMasterPositionMutation,
  useMasterPositionsQuery,
  useUpdateMasterPositionMutation,
} from "@/features/hr/hooks/master/use-master-positions.query";
import type { MasterPosition } from "@/features/hr/types/master/master-positions.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const POSITION_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Jabatan", type: "text", placeholder: "POS-04" },
  { name: "name", label: "Nama Jabatan", type: "text" },
  {
    name: "level",
    label: "Level",
    type: "text",
    placeholder: "Level Penyelia",
  },
  { name: "grade", label: "Grade", type: "text", placeholder: "Grade 4" },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterPosition>[] = [
  {
    key: "name",
    th: "Jabatan",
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
  { key: "level", th: "Level", accessor: "level", width: "180px" },
  { key: "grade", th: "Grade", accessor: "grade", width: "140px" },
];

export function HrMasterPositionsPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterPosition | null>(null);

  // Hooks
  const editModal = usePopDisclosure({ modalKey: "hr-master-position-edit" });
  const { data, isLoading, isFetching } = useMasterPositionsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterPositionMutation();
  const updateMutation = useUpdateMasterPositionMutation();
  const deleteMutation = useDeleteMasterPositionMutation();

  // Derived Values
  const items = data?.items ?? [];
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
          onClick: (row: MasterPosition) => {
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
            triggerComponent: (row: MasterPosition) => (
              <ConfirmationTrigger
                modalKey={`hr-master-position-delete-${row.id}`}
                title={"Hapus Jabatan"}
                description={`Jabatan ${row.name} akan dihapus dari daftar master.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Jabatan ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterPosition>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Jabatan & Grade"}
        description={"Master jabatan, level organisasi, dan grading."}
        actions={
          <MasterFormModal
            modalKey={"hr-master-position-create"}
            title={"Tambah Jabatan & Grade"}
            fields={POSITION_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (values) => {
              await createMutation.mutateAsync({
                code: String(values.code),
                name: String(values.name),
                level: String(values.level),
                grade: String(values.grade),
                isActive: Boolean(values.isActive),
              });
              toast.success("Jabatan baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Jabatan"}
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
                ((val) => {
                  setSearch(val);
                  setPage(1);
                })(e.target.value);
              }}
              placeholder={"Cari jabatan, level, atau grade..."}
            />

            {Boolean(search.trim()) && (
              <Button
                variant={"ghost"}
                flexShrink={0}
                onClick={() => {
                  ((val) => {
                    setSearch(val);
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
                  ((val) => {
                    setSearch(val);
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
              title={"Belum ada jabatan"}
              description={
                "Tambahkan master jabatan dan grade kepegawaian pertama."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-position-create-empty"}
                title={"Tambah Jabatan & Grade"}
                fields={POSITION_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (values) => {
                  await createMutation.mutateAsync({
                    code: String(values.code),
                    name: String(values.name),
                    level: String(values.level),
                    grade: String(values.grade),
                    isActive: Boolean(values.isActive),
                  });
                  toast.success("Jabatan baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Jabatan"}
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
        modalKey={"hr-master-position-edit"}
        title={"Ubah Jabatan & Grade"}
        fields={POSITION_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              level: String(values.level),
              grade: String(values.grade),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Jabatan ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
