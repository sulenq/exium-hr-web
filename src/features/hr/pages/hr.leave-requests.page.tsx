// src/features/hr/pages/hr.leave-requests.page.tsx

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
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useCreateLeaveRequestMutation,
  useDecideLeaveRequestMutation,
  useLeaveRequestsQuery,
} from "@/features/hr/hooks/use-leave.query";
import type { LeaveRequestRecord } from "@/features/hr/types/leave.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { VerificationActionModal } from "@/features/shared/components/verification-action.modal";
import { ApprovalStatusPopover } from "@/features/shared/components/approval-status.popover";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import {
  PlusIcon,
  SealCheckIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const LEAVE_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  {
    name: "type",
    label: "Jenis Cuti",
    type: "text",
    placeholder: "Cuti Tahunan",
  },
  {
    name: "dateRange",
    label: "Rentang Tanggal",
    type: "text",
    placeholder: "12 – 13 Jan 2027",
  },
  {
    name: "days",
    label: "Durasi (hari)",
    type: "number",
    min: 1,
    defaultValue: 1,
  },
];

const COLUMNS: DataViewTableColumn<LeaveRequestRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "type", th: "Jenis Cuti", accessor: "type", width: "180px" },
  { key: "dateRange", th: "Tanggal", accessor: "dateRange", width: "170px" },
  {
    key: "days",
    th: "Durasi",
    accessor: "days",
    align: "end",
    width: "100px",
    cell: (row) => `${row.days} hari`,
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

export function HrLeaveRequestsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<LeaveRequestRecord | null>(null);

  const decideModal = usePopDisclosure({ modalKey: "hr-leave-decide" });
  const { data, isLoading, isFetching } = useLeaveRequestsQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateLeaveRequestMutation();
  const decideMutation = useDecideLeaveRequestMutation();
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
          hidden: (row: LeaveRequestRecord) => row.status !== "pending",
          onClick: (row: LeaveRequestRecord) => {
            setTarget(row);
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<LeaveRequestRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Pengajuan Cuti"}
        description={
          "Input manual oleh HR dan antrean persetujuan cuti / izin."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-leave-create"}
            title={"Input Pengajuan Cuti"}
            fields={LEAVE_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              const emp = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.employeeId,
              );
              await createMutation.mutateAsync({
                employeeId: String(v.employeeId),
                employeeName: emp?.name,
                type: String(v.type),
                dateRange: String(v.dateRange),
                days: Number(v.days),
              });
              toast.success("Pengajuan cuti berhasil dicatat.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Input Cuti"}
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
              title={"Belum ada pengajuan cuti"}
              description={
                "Input pengajuan cuti atau izin secara manual untuk diproses persetujuannya."
              }
            >
              <MasterFormModal
                modalKey={"hr-leave-create-empty"}
                title={"Input Pengajuan Cuti"}
                fields={LEAVE_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  const emp = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.employeeId,
                  );
                  await createMutation.mutateAsync({
                    employeeId: String(v.employeeId),
                    employeeName: emp?.name,
                    type: String(v.type),
                    dateRange: String(v.dateRange),
                    days: Number(v.days),
                  });
                  toast.success("Pengajuan cuti berhasil dicatat.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Input Cuti"}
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
        modalKey={"hr-leave-decide"}
        title={"Verifikasi Pengajuan Cuti"}
        approveLabel={"Setujui"}
        description={
          target
            ? `${target.employeeName} • ${target.type} (${target.days} hari)`
            : undefined
        }
        isSubmitting={decideMutation.isPending}
        onConfirm={async (decision, note) => {
          if (!target) return;
          await decideMutation.mutateAsync({
            id: target.id,
            decision,
            note,
          });
          toast.success(
            decision === "approve" ? "Cuti disetujui." : "Cuti ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
