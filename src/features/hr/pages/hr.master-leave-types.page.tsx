// src/features/hr/pages/hr.master-leave-types.page.tsx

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
  useCreateMasterLeaveTypeMutation,
  useDeleteMasterLeaveTypeMutation,
  useMasterLeaveTypesQuery,
  useUpdateMasterLeaveTypeMutation,
} from "@/features/hr/hooks/master/use-master-leave-types.query";
import type { MasterLeaveType } from "@/features/hr/types/master/master-leave-types.type";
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
  { name: "code", label: "Kode Tipe", type: "text", placeholder: "ANNUAL" },
  { name: "name", label: "Nama Tipe Cuti", type: "text" },
  {
    name: "ruleDescription",
    label: "Ketentuan",
    type: "textarea",
    optional: true,
  },
  {
    name: "defaultQuotaDays",
    label: "Kuota Default (hari)",
    type: "number",
    defaultValue: 12,
    min: 0,
  },
  {
    name: "isPaid",
    label: "Berbayar (Tidak Potong Gaji)",
    type: "switch",
    defaultValue: true,
  },
  {
    name: "deductsAnnualQuota",
    label: "Potong Kuota Tahunan",
    type: "switch",
    defaultValue: false,
  },
  {
    name: "requiresAttachment",
    label: "Wajib Lampiran",
    type: "switch",
    defaultValue: false,
  },
];

const COLUMNS: DataViewTableColumn<MasterLeaveType>[] = [
  {
    key: "name",
    th: "Tipe Cuti",
    accessor: "name",
    sortable: true,
    width: "200px",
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
    key: "ruleDescription",
    th: "Ketentuan",
    accessor: "ruleDescription",
    width: "minmax(220px, 1fr)",
  },
  {
    key: "isPaid",
    th: "Kompensasi",
    accessor: "isPaid",
    align: "start",
    width: "140px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.isPaid ? "blue" : "orange"}>
        {row.isPaid ? "Berbayar" : "Potong Gaji"}
      </Badge>
    ),
  },
];

export function HrMasterLeaveTypesPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editing, setEditing] = useState<MasterLeaveType | null>(null);

  const editModal = usePopDisclosure({ modalKey: "hr-master-leave-type-edit" });
  const { data, isLoading, isFetching } = useMasterLeaveTypesQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateMasterLeaveTypeMutation();
  const updateMutation = useUpdateMasterLeaveTypeMutation();
  const deleteMutation = useDeleteMasterLeaveTypeMutation();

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
          onClick: (row: MasterLeaveType) => {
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
            triggerComponent: (row: MasterLeaveType) => (
              <ConfirmationTrigger
                modalKey={`hr-master-leave-type-delete-${row.id}`}
                title={"Hapus Tipe Cuti"}
                description={`Tipe cuti ${row.name} akan dihapus.`}
                confirmLabel={"Hapus"}
                colorPalette={"red"}
                onConfirm={async () => {
                  await deleteMutation.mutateAsync(row.id);
                  toast.success(`Tipe cuti ${row.name} berhasil dihapus.`);
                }}
              />
            ),
          },
        },
      ] as DataViewItemActionsGenerator<MasterLeaveType>[],
    }),
    [items, editModal, deleteMutation],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Tipe Cuti"}
        description={"Master jenis cuti, kuota default, dan aturan pemotongan."}
        actions={
          <MasterFormModal
            modalKey={"hr-master-leave-type-create"}
            title={"Tambah Tipe Cuti"}
            fields={FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              await createMutation.mutateAsync({
                code: String(v.code),
                name: String(v.name),
                ruleDescription: String(v.ruleDescription || ""),
                defaultQuotaDays: Number(v.defaultQuotaDays),
                isPaid: Boolean(v.isPaid),
                deductsAnnualQuota: Boolean(v.deductsAnnualQuota),
                requiresAttachment: Boolean(v.requiresAttachment),
              });
              toast.success("Tipe cuti baru berhasil ditambahkan.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Tambah Tipe"}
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
              title={"Belum ada tipe cuti"}
              description={
                "Tambahkan jenis cuti beserta aturan kuota dan pemotongan saldo."
              }
            >
              <MasterFormModal
                modalKey={"hr-master-leave-type-create-empty"}
                title={"Tambah Tipe Cuti"}
                fields={FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  await createMutation.mutateAsync({
                    code: String(v.code),
                    name: String(v.name),
                    ruleDescription: String(v.ruleDescription || ""),
                    defaultQuotaDays: Number(v.defaultQuotaDays),
                    isPaid: Boolean(v.isPaid),
                    deductsAnnualQuota: Boolean(v.deductsAnnualQuota),
                    requiresAttachment: Boolean(v.requiresAttachment),
                  });
                  toast.success("Tipe cuti baru berhasil ditambahkan.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Tambah Tipe"}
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
        modalKey={"hr-master-leave-type-edit"}
        title={"Ubah Tipe Cuti"}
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
              ruleDescription: String(v.ruleDescription || ""),
              defaultQuotaDays: Number(v.defaultQuotaDays),
              isPaid: Boolean(v.isPaid),
              deductsAnnualQuota: Boolean(v.deductsAnnualQuota),
              requiresAttachment: Boolean(v.requiresAttachment),
            },
          });
          toast.success(`Tipe cuti ${String(v.name)} berhasil diperbarui.`);
          setEditing(null);
        }}
      />
    </AppContentContainer>
  );
}
