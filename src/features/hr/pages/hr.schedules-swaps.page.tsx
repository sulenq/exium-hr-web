// src/features/hr/pages/hr.schedules-swaps.page.tsx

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
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { P } from "@/design-system/components/typography/p/p";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreateShiftSwapMutation,
  useDecideShiftSwapMutation,
  useShiftSwapsQuery,
} from "@/features/hr/hooks/use-schedules.query";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import type { ShiftSwapRecord } from "@/features/hr/types/schedules.type";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { isConflictError } from "@/shared/utils/api/api-response.utils";
import {
  PlusIcon,
  SealCheckIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const EMPLOYEE_OPTIONS = DUMMY_EMPLOYEE_ITEMS.map((e) => ({
  value: e.id,
  label: `${e.name} (${e.nip})`,
}));

const SWAP_FIELDS: MasterFormFieldDef[] = [
  {
    name: "requesterId",
    label: "Pengaju",
    type: "select",
    options: EMPLOYEE_OPTIONS,
  },
  {
    name: "partnerId",
    label: "Rekan Pengganti",
    type: "select",
    options: EMPLOYEE_OPTIONS,
  },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "detail",
    label: "Perubahan Shift",
    type: "text",
    placeholder: "Pagi ↔ Siang",
  },
];

const COLUMNS: DataViewTableColumn<ShiftSwapRecord>[] = [
  {
    key: "requesterName",
    th: "Pengaju",
    accessor: "requesterName",
    sortable: true,
    width: "170px",
    cell: (row) => <P fontWeight={"medium"}>{row.requesterName}</P>,
  },
  {
    key: "partnerName",
    th: "Pengganti",
    accessor: "partnerName",
    width: "170px",
  },
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  {
    key: "detail",
    th: "Perubahan",
    accessor: "detail",
    width: "minmax(160px, 1fr)",
  },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "150px",
    cell: (row) => <ApprovalStatusPopover summary={row.approvalSummary} />,
  },
];

export function HrSchedulesSwapsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<ShiftSwapRecord | null>(null);

  const decideModal = usePopDisclosure({ modalKey: "hr-swap-decide" });
  const { data, isLoading, isFetching } = useShiftSwapsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateShiftSwapMutation();
  const decideMutation = useDecideShiftSwapMutation();
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;

  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [
        {
          key: "verify",
          label: "Verifikasi",
          icon: SealCheckIcon,
          iconWeight: "regular",
          colorPalette: "green",
          hidden: (row: ShiftSwapRecord) => row.status !== "pending",
          onClick: (row: ShiftSwapRecord) => {
            setTarget(row);
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<ShiftSwapRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Tukar Shift"}
        description={
          "Input dan persetujuan tukar shift antar karyawan (aman dari bentrok 409 Conflict)."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-swap-create"}
            title={"Input Tukar Shift"}
            fields={SWAP_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              const req = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.requesterId,
              );
              const part = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.partnerId,
              );
              await createMutation.mutateAsync({
                requesterId: String(v.requesterId),
                requesterName: req?.name,
                partnerId: String(v.partnerId),
                partnerName: part?.name,
                date: String(v.date),
                detail: String(v.detail),
              });
              toast.success("Pengajuan tukar shift berhasil dibuat.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Input Tukar Shift"}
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
              title={"Belum ada pengajuan tukar shift"}
              description={
                "Input permintaan tukar shift antar karyawan agar tercatat dan bebas bentrok jadwal."
              }
            >
              <MasterFormModal
                modalKey={"hr-swap-create-empty"}
                title={"Input Tukar Shift"}
                fields={SWAP_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  const req = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.requesterId,
                  );
                  const part = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.partnerId,
                  );
                  await createMutation.mutateAsync({
                    requesterId: String(v.requesterId),
                    requesterName: req?.name,
                    partnerId: String(v.partnerId),
                    partnerName: part?.name,
                    date: String(v.date),
                    detail: String(v.detail),
                  });
                  toast.success("Pengajuan tukar shift berhasil dibuat.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Input Tukar Shift"}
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
      <VerificationActionModal
        modalKey={"hr-swap-decide"}
        title={"Verifikasi Tukar Shift"}
        approveLabel={"Setujui"}
        description={
          target
            ? `${target.requesterName} ↔ ${target.partnerName} (${target.date})`
            : undefined
        }
        isSubmitting={decideMutation.isPending}
        onConfirm={async (decision, note) => {
          if (!target) return;
          try {
            await decideMutation.mutateAsync({
              id: target.id,
              decision,
              note,
            });
            toast.success(
              decision === "approve"
                ? "Tukar shift disetujui."
                : "Tukar shift ditolak.",
            );
            setTarget(null);
          } catch (error) {
            if (isConflictError(error)) {
              toast.error(
                "Konflik: slot shift ini sudah lebih dulu disetujui untuk pengajuan lain.",
              );
              return;
            }
            throw error;
          }
        }}
      />
    </AppContentContainer>
  );
}
