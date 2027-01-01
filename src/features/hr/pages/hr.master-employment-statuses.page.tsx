// src/features/hr/pages/hr.master-employment-statuses.page.tsx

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
  useCreateMasterEmploymentStatusMutation,
  useDeleteMasterEmploymentStatusMutation,
  useMasterEmploymentStatusesQuery,
  useUpdateMasterEmploymentStatusMutation,
} from "@/features/hr/hooks/master/use-master-employment-statuses.query";
import type { MasterEmploymentStatus } from "@/features/hr/types/master/master-employment-statuses.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const STATUS_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Status", type: "text", placeholder: "PKWT" },
  {
    name: "name",
    label: "Nama Status",
    type: "text",
    placeholder: "Kontrak (PKWT)",
  },
  {
    name: "description",
    label: "Keterangan",
    type: "textarea",
    optional: true,
  },
  {
    name: "isContractBased",
    label: "Berbasis Kontrak",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "requiresEndDate",
    label: "Wajib Tanggal Akhir",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterEmploymentStatus>[] = [
  {
    key: "name",
    th: "Status Kerja",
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
  {
    key: "description",
    th: "Keterangan",
    accessor: "description",
    width: "260px",
  },
  {
    key: "employees",
    th: "Jumlah",
    accessor: "employeeCount",
    align: "end",
    width: "100px",
  },
];

export function HrMasterEmploymentStatusesPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterEmploymentStatus | null>(null);

  // Hooks
  const editModal = usePopDisclosure({ modalKey: "hr-master-emp-status-edit" });
  const { data, isLoading, isFetching } = useMasterEmploymentStatusesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterEmploymentStatusMutation();
  const updateMutation = useUpdateMasterEmploymentStatusMutation();
  const deleteMutation = useDeleteMasterEmploymentStatusMutation();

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
          onClick: (row: MasterEmploymentStatus) => {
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
            triggerComponent: (row: MasterEmploymentStatus) => (
              <ConfirmationTrigger
                modalKey={`hr-master-emp-status-delete-${row.id}`}
                title={"Hapus Status Karyawan"}
                description={`Status ${row.name} akan dihapus dari daftar master.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Status ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterEmploymentStatus>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Status Karyawan"}
        description={"Referensi status hubungan kerja (PKWTT, PKWT, Magang)."}
        actions={
          <MasterFormModal
            modalKey={"hr-master-emp-status-create"}
            title={"Tambah Status Karyawan"}
            fields={STATUS_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (values) => {
              await createMutation.mutateAsync({
                code: String(values.code),
                name: String(values.name),
                description: String(values.description || ""),
                isContractBased: Boolean(values.isContractBased),
                requiresEndDate: Boolean(values.requiresEndDate),
                isActive: Boolean(values.isActive),
              });
              toast.success("Status karyawan baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Status"}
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
              placeholder={"Cari kode atau status kerja..."}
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
              title={"Belum ada status karyawan"}
              description={
                "Tambahkan master status kepegawaian seperti PKWT, PKWTT, atau Probation."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-emp-status-create-empty"}
                title={"Tambah Status Karyawan"}
                fields={STATUS_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (values) => {
                  await createMutation.mutateAsync({
                    code: String(values.code),
                    name: String(values.name),
                    description: String(values.description || ""),
                    isContractBased: Boolean(values.isContractBased),
                    requiresEndDate: Boolean(values.requiresEndDate),
                    isActive: Boolean(values.isActive),
                  });
                  toast.success("Status karyawan baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Status"}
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
        modalKey={"hr-master-emp-status-edit"}
        title={"Ubah Status Karyawan"}
        fields={STATUS_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              description: String(values.description || ""),
              isContractBased: Boolean(values.isContractBased),
              requiresEndDate: Boolean(values.requiresEndDate),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Status ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
