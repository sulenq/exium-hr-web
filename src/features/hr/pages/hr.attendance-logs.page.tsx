// src/features/hr/pages/hr.attendance-logs.page.tsx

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
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { MasterFormModal } from "@/features/hr/components/master/master-form.modal";
import {
  useAttendanceLogsQuery,
  useCreateManualAttendanceMutation,
} from "@/features/hr/hooks/use-attendance.query";
import type { AttendanceLogRecord } from "@/features/hr/types/attendance.type";
import type { MasterFormFieldDef } from "@/features/hr/types/master/master-ui.type";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_EMPLOYEE_ITEMS } from "@/shared/constants/dummy-data/hr/employees/index.dummy";
import { PlusIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const MANUAL_FIELDS: MasterFormFieldDef[] = [
  {
    name: "employeeId",
    label: "Karyawan",
    type: "select",
    options: DUMMY_EMPLOYEE_ITEMS.map((e) => ({
      value: e.id,
      label: `${e.name} (${e.nip})`,
    })),
  },
  { name: "date", label: "Tanggal", type: "date" },
  {
    name: "clockIn",
    label: "Jam Masuk (HH:mm)",
    type: "text",
    placeholder: "08:00",
  },
  {
    name: "clockOut",
    label: "Jam Pulang (HH:mm)",
    type: "text",
    placeholder: "17:00",
  },
  { name: "reason", label: "Alasan Input Manual", type: "textarea" },
];

const COLUMNS: DataViewTableColumn<AttendanceLogRecord>[] = [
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
  { key: "date", th: "Tanggal", accessor: "date", width: "130px" },
  { key: "clockIn", th: "Masuk", accessor: "clockIn", width: "90px" },
  { key: "clockOut", th: "Pulang", accessor: "clockOut", width: "90px" },
  { key: "duration", th: "Durasi", accessor: "duration", width: "110px" },
  {
    key: "status",
    th: "Status",
    accessor: "status",
    align: "start",
    width: "120px",
    cell: (row) => (
      <Badge variant={"subtle"} colorPalette={row.colorPalette}>
        {row.status}
      </Badge>
    ),
  },
];

export function HrAttendanceLogsPage() {
  // Stores
  const radii = useThemeRadii();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const { data, isLoading, isFetching } = useAttendanceLogsQuery({
    page,
    pageSize,
    search,
  });
  const createManualMutation = useCreateManualAttendanceMutation();
  const items = useMemo(() => data?.items ?? [], [data]);
  const pagination = data?.pagination;
  const dataList = useMemo(
    () => ({
      columns: COLUMNS,
      data: items,
      batchActions: [],
      itemActions: [],
    }),
    [items],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Log Presensi"}
        description={"Catatan mentah clock-in / clock-out dan input manual HR."}
        actions={
          <MasterFormModal
            modalKey={"hr-att-manual-create"}
            title={"Input Presensi Manual"}
            fields={MANUAL_FIELDS}
            isSubmitting={createManualMutation.isPending}
            onSubmitValues={async (v) => {
              const emp = DUMMY_EMPLOYEE_ITEMS.find(
                (e) => e.id === v.employeeId,
              );
              await createManualMutation.mutateAsync({
                employeeId: String(v.employeeId),
                employeeName: emp?.name,
                date: String(v.date),
                clockIn: String(v.clockIn),
                clockOut: String(v.clockOut),
                reason: String(v.reason),
              });
              toast.success("Presensi manual berhasil dicatat.");
            }}
          >
            <Button primary={true} variant={"ghost"}>
              <AppIcon icon={PlusIcon} />
              {"Input Manual"}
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
              title={"Belum ada log presensi"}
              description={
                "Belum ada catatan clock-in/clock-out pada periode ini. Anda bisa menambahkannya secara manual."
              }
            >
              <MasterFormModal
                modalKey={"hr-att-manual-create-empty"}
                title={"Input Presensi Manual"}
                fields={MANUAL_FIELDS}
                isSubmitting={createManualMutation.isPending}
                onSubmitValues={async (v) => {
                  const emp = DUMMY_EMPLOYEE_ITEMS.find(
                    (e) => e.id === v.employeeId,
                  );
                  await createManualMutation.mutateAsync({
                    employeeId: String(v.employeeId),
                    employeeName: emp?.name,
                    date: String(v.date),
                    clockIn: String(v.clockIn),
                    clockOut: String(v.clockOut),
                    reason: String(v.reason),
                  });
                  toast.success("Presensi manual berhasil dicatat.");
                }}
              >
                <Button primary={true}>
                  <AppIcon icon={PlusIcon} />
                  {"Input Manual"}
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
    </AppContentContainer>
  );
}
