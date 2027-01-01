// src/features/hr/pages/hr.employees-transfers.page.tsx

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
  useCreateEmployeeTransferMutation,
  useDecideEmployeeTransferMutation,
  useEmployeeTransfersQuery,
} from "@/features/hr/hooks/use-employee-changes.query";
import type { EmployeeTransferRecord } from "@/features/hr/types/employee-changes.type";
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

const TRANSFER_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "fromUnit", label: "Unit / Cabang Asal", type: "text" },
  { name: "toUnit", label: "Unit / Cabang Tujuan", type: "text" },
  { name: "effectiveDate", label: "Tanggal Efektif", type: "date" },
  { name: "skNumber", label: "Nomor SK", type: "text", optional: true },
];

const COLUMNS: DataViewTableColumn<EmployeeTransferRecord>[] = [
  {
    key: "employeeName",
    th: "Karyawan",
    accessor: "employeeName",
    sortable: true,
    width: "220px",
    cell: (row) => (
      <HrEmployeeUserCell employeeId={row.employeeId} name={row.employeeName} />
    ),
  },
  { key: "fromUnit", th: "Unit Asal", accessor: "fromUnit", width: "210px" },
  { key: "toUnit", th: "Unit Tujuan", accessor: "toUnit", width: "210px" },
  {
    key: "effectiveDate",
    th: "Tanggal Efektif",
    accessor: "effectiveDate",
    width: "140px",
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

export function HrEmployeesTransfersPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [target, setTarget] = useState<EmployeeTransferRecord | null>(null);

  const decideModal = usePopDisclosure({ modalKey: "hr-transfer-decide" });
  const { data, isLoading, isFetching } = useEmployeeTransfersQuery({
    page,
    pageSize,
    search,
  });
  const createMutation = useCreateEmployeeTransferMutation();
  const decideMutation = useDecideEmployeeTransferMutation();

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
          hidden: (row: EmployeeTransferRecord) => row.status !== "pending",
          onClick: (row: EmployeeTransferRecord) => {
            setTarget(row);
            decideModal.open();
          },
        },
      ] as DataViewItemActionsGenerator<EmployeeTransferRecord>[],
    }),
    [items, decideModal],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Transfer & Mutasi"}
        description={
          "Kelola perpindahan unit, divisi, dan lokasi kerja karyawan."
        }
        actions={
          <MasterFormModal
            modalKey={"hr-transfer-create"}
            title={"Buat Mutasi Karyawan"}
            fields={TRANSFER_FIELDS}
            isSubmitting={createMutation.isPending}
            onSubmitValues={async (v) => {
              const emp = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.employeeId,
              );
              await createMutation.mutateAsync({
                employeeId: String(v.employeeId),
                employeeName: emp?.name,
                fromUnit: String(v.fromUnit),
                toUnit: String(v.toUnit),
                effectiveDate: String(v.effectiveDate),
                skNumber: String(v.skNumber || ""),
              });
              toast.success("Pengajuan mutasi berhasil dibuat.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Mutasi"}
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
              placeholder={"Cari karyawan atau unit..."}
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
              title={"Belum ada riwayat mutasi"}
              description={
                "Buat pengajuan transfer atau mutasi jabatan/site pertama."
              }
            >
              <MasterFormModal
                modalKey={"hr-transfer-create-empty"}
                title={"Buat Mutasi Karyawan"}
                fields={TRANSFER_FIELDS}
                isSubmitting={createMutation.isPending}
                onSubmitValues={async (v) => {
                  const emp = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.employeeId,
                  );
                  await createMutation.mutateAsync({
                    employeeId: String(v.employeeId),
                    employeeName: emp?.name,
                    fromUnit: String(v.fromUnit),
                    toUnit: String(v.toUnit),
                    effectiveDate: String(v.effectiveDate),
                    skNumber: String(v.skNumber || ""),
                  });
                  toast.success("Pengajuan mutasi berhasil dibuat.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Buat Mutasi"}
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
        modalKey={"hr-transfer-decide"}
        title={"Verifikasi Mutasi"}
        approveLabel={"Setujui"}
        description={
          target
            ? `${target.employeeName}: ${target.fromUnit} → ${target.toUnit}`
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
            decision === "approve"
              ? "Mutasi berhasil disetujui."
              : "Mutasi berhasil ditolak.",
          );
          setTarget(null);
        }}
      />
    </AppContentContainer>
  );
}
