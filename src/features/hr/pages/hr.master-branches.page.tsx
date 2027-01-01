// src/features/hr/pages/hr.master-branches.page.tsx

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
  useCreateMasterBranchMutation,
  useDeleteMasterBranchMutation,
  useMasterBranchesQuery,
  useUpdateMasterBranchMutation,
} from "@/features/hr/hooks/master/use-master-branches.query";
import type { MasterBranch } from "@/features/hr/types/master/master-branches.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { PageTitle } from "@/features/shared/components/page-title";
import {
  NotePencilIcon,
  PlusIcon,
  TrashIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const BRANCH_FIELDS: MasterFormFieldDef[] = [
  { name: "code", label: "Kode Cabang", type: "text", placeholder: "BR-03" },
  {
    name: "name",
    label: "Nama Cabang",
    type: "text",
    placeholder: "Cabang Surabaya",
  },
  { name: "city", label: "Kota", type: "text", placeholder: "Surabaya" },
  { name: "address", label: "Alamat", type: "textarea", optional: true },
  {
    name: "geofenceRadiusMeters",
    label: "Radius Geofence (m)",
    type: "number",
    defaultValue: 100,
    min: 10,
  },
  {
    name: "timezone",
    label: "Zona Waktu",
    type: "select",
    defaultValue: "Asia/Jakarta",
    options: [
      { value: "Asia/Jakarta", label: "WIB (Asia/Jakarta)" },
      { value: "Asia/Makassar", label: "WITA (Asia/Makassar)" },
      { value: "Asia/Jayapura", label: "WIT (Asia/Jayapura)" },
    ],
  },
  {
    name: "isActive",
    label: "Status Aktif",
    type: "switch",
    defaultValue: true,
  },
];

const COLUMNS: DataViewTableColumn<MasterBranch>[] = [
  {
    key: "name",
    th: "Nama Cabang",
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
  { key: "city", th: "Kota", accessor: "city", width: "170px" },
  {
    key: "radius",
    th: "Radius GPS",
    accessor: "geofenceRadiusMeters",
    align: "end",
    width: "120px",
    cell: (row) => `${row.geofenceRadiusMeters}m`,
  },
  {
    key: "status",
    th: "Status",
    accessor: "isActive",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={row.isActive ? "green" : "neutral"}
      >
        {row.isActive ? "Aktif" : "Nonaktif"}
      </Badge>
    ),
  },
];

export function HrMasterBranchesPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterBranch | null>(null);

  // Hooks
  const editModal = usePopDisclosure({ modalKey: "hr-master-branch-edit" });
  const { data, isLoading, isFetching } = useMasterBranchesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterBranchMutation();
  const updateMutation = useUpdateMasterBranchMutation();
  const deleteMutation = useDeleteMasterBranchMutation();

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
          onClick: (row: MasterBranch) => {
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
            triggerComponent: (row: MasterBranch) => (
              <ConfirmationTrigger
                modalKey={`hr-master-branch-delete-${row.id}`}
                title={"Hapus Cabang"}
                description={`Cabang ${row.name} akan dihapus dari daftar master.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Cabang ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterBranch>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Cabang & Lokasi"}
        description={"Master lokasi kerja dan geofence presensi."}
        actions={
          <MasterFormModal
            modalKey={"hr-master-branch-create"}
            title={"Tambah Cabang & Lokasi"}
            fields={BRANCH_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (values) => {
              await createMutation.mutateAsync({
                code: String(values.code),
                name: String(values.name),
                city: String(values.city),
                address: String(values.address || ""),
                geofenceRadiusMeters: Number(values.geofenceRadiusMeters),
                timezone: String(values.timezone),
                isActive: Boolean(values.isActive),
              });
              toast.success("Cabang baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Cabang"}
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
              placeholder={"Cari kode, nama, atau kota..."}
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
              title={"Belum ada cabang"}
              description={
                "Tambahkan cabang atau lokasi kerja pertama perusahaan."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-branch-create-empty"}
                title={"Tambah Cabang & Lokasi"}
                fields={BRANCH_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (values) => {
                  await createMutation.mutateAsync({
                    code: String(values.code),
                    name: String(values.name),
                    city: String(values.city),
                    address: String(values.address || ""),
                    geofenceRadiusMeters: Number(values.geofenceRadiusMeters),
                    timezone: String(values.timezone),
                    isActive: Boolean(values.isActive),
                  });
                  toast.success("Cabang baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Cabang"}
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
        modalKey={"hr-master-branch-edit"}
        title={"Ubah Cabang & Lokasi"}
        fields={BRANCH_FIELDS}
        initialValues={editing ?? undefined}
        isSubmitting={updateMutation.isPending}
        onSubmitValues={async (values) => {
          if (!editing) return;
          await updateMutation.mutateAsync({
            id: editing.id,
            payload: {
              code: String(values.code),
              name: String(values.name),
              city: String(values.city),
              address: String(values.address || ""),
              geofenceRadiusMeters: Number(values.geofenceRadiusMeters),
              timezone: String(values.timezone),
              isActive: Boolean(values.isActive),
            },
          });
          toast.success(`Cabang ${String(values.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
