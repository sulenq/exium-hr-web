// src/features/hr/pages/hr.schedules-roster.page.tsx

import { ActionHeaderScrollContainer } from "@/design-system/components/layout/action-header-scroll-container/action-header-scroll-container";
import { SearchInput } from "@/design-system/components/input/search-input/search-input";
import { Center } from "@/design-system/components/layout/center/center";
import { StateRetry } from "@/design-system/components/feedback/state-retry/state.retry";
import { StateNoResult } from "@/design-system/components/feedback/state-no-result/state.no-result";
import { StateNoData } from "@/design-system/components/feedback/state-no-data/state.no-data";
import { Skeleton } from "@/design-system/components/feedback/skeleton/skeleton";
import { Loader } from "@/design-system/components/feedback/loader/loader";
import { DataViewFooter } from "@/design-system/components/data-display/data-view/data-view-footer";
import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/design-system/components/data-display/data-view/data-view-page-size";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { DateInput } from "@/design-system/components/input/date-input/date-input";
import { SegmentGroupInput } from "@/design-system/components/input/segment-group/segment-group-input";
import type { SegmentGroupInputOption } from "@/design-system/components/input/segment-group/segmented-control.type";
import Select from "@/design-system/components/input/select-input/select-input";
import { Box } from "@/design-system/components/layout/box/box";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { AppContentContainer } from "@/design-system/components/layout/page-container/page-container";
import { usePopDisclosure } from "@/design-system/components/overlay/hooks/use-pop-disclosure";
import { toast } from "@/design-system/components/toast";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { HrEmployeeUserCell } from "@/features/hr/components/hr.employee-user-cell";
import { RosterCellEditModal } from "@/features/hr/components/schedules/roster-cell-edit.modal";
import {
  useEmployeeRosterQuery,
  useSchedulesRosterQuery,
  useUpsertRosterCellsMutation,
} from "@/features/hr/hooks/use-schedules.query";
import type {
  RosterCellEditTarget,
  RosterDaySummary,
  RosterEmployeeRow,
  RosterShiftOption,
} from "@/features/hr/types/schedules.type";
import {
  addDaysToIso,
  buildRosterDateColumns,
  getMondayIso,
} from "@/features/hr/utils/schedule-date.utils";
import { PageTitle } from "@/features/shared/components/page-title";
import { DUMMY_HR_MASTER_SHIFTS_ITEMS } from "@/shared/constants/dummy-data/hr/master/shifts.dummy";
import {
  CalendarBlankIcon,
  CaretLeftIcon,
  CaretRightIcon,
  UsersThreeIcon,
  ArrowCounterClockwiseIcon,
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const DEFAULT_PAGE_SIZE = DEFAULT_PAGE_SIZE_OPTIONS[0];

const SHIFT_COLOR_PALETTES = ["blue", "orange", "purple", "teal"] as const;

const VIEW_OPTIONS: SegmentGroupInputOption[] = [
  { value: "weekly", label: "Penugasan Shift", leftIcon: UsersThreeIcon },
  { value: "daily", label: "Rekap Harian", leftIcon: CalendarBlankIcon },
];

const RANGE_OPTIONS = [
  { value: "7", label: "7 Hari (1 Minggu)" },
  { value: "14", label: "14 Hari (2 Minggu)" },
];

const SHIFT_OPTIONS: RosterShiftOption[] = DUMMY_HR_MASTER_SHIFTS_ITEMS.map(
  (shift, idx) => ({
    id: shift.id,
    label: shift.name,
    shortLabel: shift.name.replace(/^Shift\s+/i, ""),
    hours: `${shift.clockIn} – ${shift.clockOut}`,
    colorPalette: SHIFT_COLOR_PALETTES[idx % SHIFT_COLOR_PALETTES.length],
  }),
);

const SHIFT_MAP = new Map<string, RosterShiftOption>(
  SHIFT_OPTIONS.map((opt) => [opt.id, opt]),
);

const SUMMARY_COLUMNS: DataViewTableColumn<RosterDaySummary>[] = [
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "date",
    sortable: true,
    width: "minmax(200px, 1fr)",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "morning",
    th: "Shift Pagi",
    accessor: "morning",
    align: "end",
    width: "120px",
  },
  {
    key: "afternoon",
    th: "Shift Siang",
    accessor: "afternoon",
    align: "end",
    width: "120px",
  },
  {
    key: "off",
    th: "Libur / Off",
    accessor: "off",
    align: "end",
    width: "120px",
  },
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

export function HrSchedulesRosterPage() {
  // Stores
  const radii = useThemeRadii();

  // States
  const [activeView, setActiveView] = useState<"weekly" | "daily">("weekly");

  // States — Weekly Per-Employee Assignment Matrix
  const [startDate, setStartDate] = useState<string>(() => getMondayIso());
  const [rangeDays, setRangeDays] = useState<number>(7);
  const [empSearch, setEmpSearch] = useState("");
  const [empPage, setEmpPage] = useState(1);
  const [empPageSize, setEmpPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [editTarget, setEditTarget] = useState<RosterCellEditTarget | null>(
    null,
  );

  // States — Daily Summary Matrix (1–31)
  const [summarySearch, setSummarySearch] = useState("");
  const [summaryPage, setSummaryPage] = useState(1);
  const [summaryPageSize, setSummaryPageSize] = useState(DEFAULT_PAGE_SIZE);

  // Derived Values — Date Range
  const dateColumns = useMemo(
    () => buildRosterDateColumns(startDate, rangeDays),
    [startDate, rangeDays],
  );
  const endDate = dateColumns[dateColumns.length - 1]?.date ?? startDate;

  // Hooks
  const editCellModal = usePopDisclosure({ modalKey: "hr-roster-cell-edit" });
  const { open: openEditCellModal } = editCellModal;
  const employeeRosterQuery = useEmployeeRosterQuery({
    startDate,
    endDate,
    page: empPage,
    pageSize: empPageSize,
    search: empSearch,
  });
  const summaryRosterQuery = useSchedulesRosterQuery({
    page: summaryPage,
    pageSize: summaryPageSize,
    search: summarySearch,
  });
  const upsertCellsMutation = useUpsertRosterCellsMutation();

  // Derived Values — Employee Matrix Table
  const employeeItems = useMemo(
    () => employeeRosterQuery.data?.items ?? [],
    [employeeRosterQuery.data],
  );
  const employeePagination = employeeRosterQuery.data?.pagination;

  const employeeColumns = useMemo<DataViewTableColumn<RosterEmployeeRow>[]>(
    () => [
      {
        key: "employee",
        th: "Karyawan",
        accessor: "employeeName",
        sortable: true,
        width: "minmax(240px, 280px)",
        cell: (row) => (
          <HrEmployeeUserCell
            employeeId={row.employeeId}
            name={row.employeeName}
            subtitle={`${row.nip} • ${row.department}`}
          />
        ),
      },
      ...dateColumns.map((day) => ({
        key: day.date,
        th: (
          <VStack align={"start"}>
            <P
              fontSize={"sm"}
              fontWeight={"medium"}
              color={day.isWeekend ? "orange.fg" : "fg.subtle"}
            >
              {day.weekdayLabel}
            </P>

            <P fontSize={"sm"} color={"fg.muted"}>
              {day.dayMonthLabel}
            </P>
          </VStack>
        ),
        width: "120px",
        align: "start" as const,
        cell: (row: RosterEmployeeRow) => {
          const shiftId = row.shifts[day.date] ?? null;
          const shift = shiftId ? SHIFT_MAP.get(shiftId) : undefined;
          return (
            <Button
              variant={"ghost"}
              px={2}
              py={1}
              h={"auto"}
              rounded={radii.component}
              justifyContent={"flex-start"}
              onClick={() => {
                setEditTarget({
                  employeeId: row.employeeId,
                  employeeName: row.employeeName,
                  date: day.date,
                  dateLabel: `${day.weekdayLabel}, ${day.dayMonthLabel}`,
                  shiftId,
                });
                openEditCellModal();
              }}
            >
              <Badge
                variant={"subtle"}
                colorPalette={shift ? shift.colorPalette : "neutral"}
              >
                {shift ? shift.shortLabel : "Off"}
              </Badge>
            </Button>
          );
        },
      })),
    ],
    [dateColumns, openEditCellModal, radii.component],
  );

  const employeeDataList = useMemo(
    () => ({
      columns: employeeColumns,
      data: employeeItems,
      batchActions: [],
      itemActions: [],
    }),
    [employeeColumns, employeeItems],
  );

  // Derived Values — Daily Summary Table
  const summaryItems = useMemo(
    () => summaryRosterQuery.data?.items ?? [],
    [summaryRosterQuery.data],
  );
  const summaryPagination = summaryRosterQuery.data?.pagination;

  const summaryDataList = useMemo(
    () => ({
      columns: SUMMARY_COLUMNS,
      data: summaryItems,
      batchActions: [],
      itemActions: [],
    }),
    [summaryItems],
  );

  return (
    <AppContentContainer>
      <PageTitle
        title={"Roster Matrix"}
        description={
          "Atur jadwal shift per karyawan secara mingguan dan pantau rekap harian per site."
        }
        actions={
          <SegmentGroupInput
            options={VIEW_OPTIONS}
            value={activeView}
            bg={"bg.body"}
            w={"fit-content"}
            flexShrink={0}
            itemProps={{
              flex: "0 0 auto",
              whiteSpace: "nowrap",
              px: 3,
            }}
            onValueChange={(e) => {
              if (e.value === "weekly" || e.value === "daily") {
                setActiveView(e.value);
              }
            }}
          />
        }
      />

      {activeView === "weekly" && (
        <VStack
          flex={1}
          w={"full"}
          minH={0}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          {(!(
            !employeeRosterQuery.isLoading &&
            !employeeRosterQuery.isError &&
            employeeItems.length === 0
          ) ||
            Boolean(empSearch.trim()) ||
            Boolean(
              <HStack gap={2} align={"center"} flexShrink={0}>
                <IconButton
                  variant={"outline"}
                  aria-label={"Minggu sebelumnya"}
                  onClick={() => {
                    setStartDate((prev) => addDaysToIso(prev, -rangeDays));
                    setEmpPage(1);
                  }}
                >
                  <AppIcon icon={CaretLeftIcon} />
                </IconButton>

                <Box w={"168px"} flexShrink={0}>
                  <DateInput
                    modalKey={"hr-roster-start-date"}
                    value={startDate}
                    floatingLabel={false}
                    onValueChange={(val) => {
                      if (!val) return;
                      setStartDate(val);
                      setEmpPage(1);
                    }}
                  />
                </Box>

                <IconButton
                  variant={"outline"}
                  aria-label={"Minggu berikutnya"}
                  onClick={() => {
                    setStartDate((prev) => addDaysToIso(prev, rangeDays));
                    setEmpPage(1);
                  }}
                >
                  <AppIcon icon={CaretRightIcon} />
                </IconButton>

                <Select
                  modalKey={"hr-roster-range-days"}
                  options={RANGE_OPTIONS}
                  value={String(rangeDays)}
                  floatingLabel={false}
                  clearable={false}
                  w={"180px"}
                  flexShrink={0}
                  onValueChange={(val) => {
                    const parsed = Number(val);
                    if (parsed === 7 || parsed === 14) {
                      setRangeDays(parsed);
                      setEmpPage(1);
                    }
                  }}
                />

                <Button
                  variant={"outline"}
                  flexShrink={0}
                  onClick={() => {
                    setStartDate(getMondayIso());
                    setEmpPage(1);
                  }}
                >
                  {"Minggu Ini"}
                </Button>
              </HStack>,
            )) && (
            <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
              <SearchInput
                value={empSearch}
                onChange={(e) => {
                  ((v) => {
                    setEmpSearch(v);
                    setEmpPage(1);
                  })(e.target.value);
                }}
                placeholder={"Cari nama, NIP, divisi, atau cabang..."}
              />

              <HStack gap={2} align={"center"} flexShrink={0}>
                <IconButton
                  variant={"outline"}
                  aria-label={"Minggu sebelumnya"}
                  onClick={() => {
                    setStartDate((prev) => addDaysToIso(prev, -rangeDays));
                    setEmpPage(1);
                  }}
                >
                  <AppIcon icon={CaretLeftIcon} />
                </IconButton>

                <Box w={"168px"} flexShrink={0}>
                  <DateInput
                    modalKey={"hr-roster-start-date"}
                    value={startDate}
                    floatingLabel={false}
                    onValueChange={(val) => {
                      if (!val) return;
                      setStartDate(val);
                      setEmpPage(1);
                    }}
                  />
                </Box>

                <IconButton
                  variant={"outline"}
                  aria-label={"Minggu berikutnya"}
                  onClick={() => {
                    setStartDate((prev) => addDaysToIso(prev, rangeDays));
                    setEmpPage(1);
                  }}
                >
                  <AppIcon icon={CaretRightIcon} />
                </IconButton>

                <Select
                  modalKey={"hr-roster-range-days"}
                  options={RANGE_OPTIONS}
                  value={String(rangeDays)}
                  floatingLabel={false}
                  clearable={false}
                  w={"180px"}
                  flexShrink={0}
                  onValueChange={(val) => {
                    const parsed = Number(val);
                    if (parsed === 7 || parsed === 14) {
                      setRangeDays(parsed);
                      setEmpPage(1);
                    }
                  }}
                />

                <Button
                  variant={"outline"}
                  flexShrink={0}
                  onClick={() => {
                    setStartDate(getMondayIso());
                    setEmpPage(1);
                  }}
                >
                  {"Minggu Ini"}
                </Button>
              </HStack>

              {Boolean(empSearch.trim()) && (
                <Button
                  variant={"ghost"}
                  flexShrink={0}
                  onClick={() => {
                    ((v) => {
                      setEmpSearch(v);
                      setEmpPage(1);
                    })("");
                    setEmpPage(1);
                  }}
                >
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {"Reset"}
                </Button>
              )}
            </ActionHeaderScrollContainer>
          )}

          {employeeRosterQuery.isLoading && (
            <VStack flex={1} minH={"260px"} p={4} w={"full"}>
              <Skeleton flex={1} minH={"260px"} w={"full"} />
            </VStack>
          )}

          {!employeeRosterQuery.isLoading && employeeRosterQuery.isError && (
            <Center flex={1} p={8} w={"full"}>
              <StateRetry
                onRetry={() => {
                  void employeeRosterQuery.refetch();
                }}
              />
            </Center>
          )}

          {!employeeRosterQuery.isLoading &&
            !employeeRosterQuery.isError &&
            employeeItems.length === 0 &&
            Boolean(empSearch.trim()) && (
              <Center flex={1} pos={"relative"} p={8} w={"full"}>
                <StateNoResult query={empSearch.trim() || "filter"}>
                  <Button
                    variant={"ghost"}
                    onClick={() => {
                      ((v) => {
                        setEmpSearch(v);
                        setEmpPage(1);
                      })("");
                      setEmpPage(1);
                    }}
                  >
                    <AppIcon icon={ArrowCounterClockwiseIcon} />
                    {"Reset Pencarian"}
                  </Button>
                </StateNoResult>

                {employeeRosterQuery.isFetching && (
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

          {!employeeRosterQuery.isLoading &&
            !employeeRosterQuery.isError &&
            employeeItems.length === 0 &&
            !empSearch.trim() && (
              <Center flex={1} pos={"relative"} p={8} w={"full"}>
                <StateNoData
                  title={"Belum ada penugasan shift"}
                  description={
                    "Data penugasan shift per karyawan pada rentang tanggal ini belum tersedia."
                  }
                />

                {employeeRosterQuery.isFetching && (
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

          {!employeeRosterQuery.isLoading &&
            !employeeRosterQuery.isError &&
            employeeItems.length > 0 && (
              <>
                <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
                  <DataViewTable.Root
                    data={employeeDataList.data}
                    columns={employeeDataList.columns}
                    withNumbering={false}
                  >
                    <DataViewTable.Header />
                    <DataViewTable.Body />
                  </DataViewTable.Root>

                  {employeeRosterQuery.isFetching && (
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
                  page={empPage}
                  pageSize={empPageSize}
                  currentDataLength={employeeItems.length}
                  totalData={
                    employeePagination?.totalItems ?? employeeItems.length
                  }
                  totalPage={employeePagination?.totalPages ?? 1}
                  setPage={setEmpPage}
                  setPageSize={(nextSize) => {
                    setEmpPageSize(nextSize);
                    setEmpPage(1);
                  }}
                />
              </>
            )}
        </VStack>
      )}

      {activeView === "daily" && (
        <VStack
          flex={1}
          w={"full"}
          minH={0}
          rounded={radii.container}
          bg={"bg.body"}
          overflow={"hidden"}
        >
          {(!(
            !summaryRosterQuery.isLoading &&
            !summaryRosterQuery.isError &&
            summaryItems.length === 0
          ) ||
            Boolean(summarySearch.trim())) && (
            <ActionHeaderScrollContainer gap={2} p={4} flexShrink={0}>
              <SearchInput
                value={summarySearch}
                onChange={(e) => {
                  ((v) => {
                    setSummarySearch(v);
                    setSummaryPage(1);
                  })(e.target.value);
                }}
                placeholder={"Cari tanggal..."}
              />

              {Boolean(summarySearch.trim()) && (
                <Button
                  variant={"ghost"}
                  flexShrink={0}
                  onClick={() => {
                    ((v) => {
                      setSummarySearch(v);
                      setSummaryPage(1);
                    })("");
                    setSummaryPage(1);
                  }}
                >
                  <AppIcon icon={ArrowCounterClockwiseIcon} />
                  {"Reset"}
                </Button>
              )}
            </ActionHeaderScrollContainer>
          )}

          {summaryRosterQuery.isLoading && (
            <VStack flex={1} minH={"260px"} p={4} w={"full"}>
              <Skeleton flex={1} minH={"260px"} w={"full"} />
            </VStack>
          )}

          {!summaryRosterQuery.isLoading && summaryRosterQuery.isError && (
            <Center flex={1} p={8} w={"full"}>
              <StateRetry
                onRetry={() => {
                  void summaryRosterQuery.refetch();
                }}
              />
            </Center>
          )}

          {!summaryRosterQuery.isLoading &&
            !summaryRosterQuery.isError &&
            summaryItems.length === 0 &&
            Boolean(summarySearch.trim()) && (
              <Center flex={1} pos={"relative"} p={8} w={"full"}>
                <StateNoResult query={summarySearch.trim() || "filter"}>
                  <Button
                    variant={"ghost"}
                    onClick={() => {
                      ((v) => {
                        setSummarySearch(v);
                        setSummaryPage(1);
                      })("");
                      setSummaryPage(1);
                    }}
                  >
                    <AppIcon icon={ArrowCounterClockwiseIcon} />
                    {"Reset Pencarian"}
                  </Button>
                </StateNoResult>

                {summaryRosterQuery.isFetching && (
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

          {!summaryRosterQuery.isLoading &&
            !summaryRosterQuery.isError &&
            summaryItems.length === 0 &&
            !summarySearch.trim() && (
              <Center flex={1} pos={"relative"} p={8} w={"full"}>
                <StateNoData
                  title={"Belum ada data roster"}
                  description={
                    "Matriks jadwal 1–31 akan tampil setelah jadwal shift karyawan ditetapkan."
                  }
                />

                {summaryRosterQuery.isFetching && (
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

          {!summaryRosterQuery.isLoading &&
            !summaryRosterQuery.isError &&
            summaryItems.length > 0 && (
              <>
                <VStack flex={1} minH={0} pos={"relative"} w={"full"}>
                  <DataViewTable.Root
                    data={summaryDataList.data}
                    columns={summaryDataList.columns}
                  >
                    <DataViewTable.Header />
                    <DataViewTable.Body />
                  </DataViewTable.Root>

                  {summaryRosterQuery.isFetching && (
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
                  page={summaryPage}
                  pageSize={summaryPageSize}
                  currentDataLength={summaryItems.length}
                  totalData={
                    summaryPagination?.totalItems ?? summaryItems.length
                  }
                  totalPage={summaryPagination?.totalPages ?? 1}
                  setPage={setSummaryPage}
                  setPageSize={(nextSize) => {
                    setSummaryPageSize(nextSize);
                    setSummaryPage(1);
                  }}
                />
              </>
            )}
        </VStack>
      )}

      <RosterCellEditModal
        modalKey={"hr-roster-cell-edit"}
        target={editTarget}
        shiftOptions={SHIFT_OPTIONS}
        isSubmitting={upsertCellsMutation.isPending}
        onConfirm={async (payload) => {
          await upsertCellsMutation.mutateAsync({ entries: [payload] });
          const label = payload.shiftId
            ? (SHIFT_MAP.get(payload.shiftId)?.label ?? "Shift")
            : "Libur / Off";
          toast.success(
            `Shift ${editTarget?.employeeName ?? "karyawan"} tanggal ${editTarget?.dateLabel ?? payload.date} diubah menjadi ${label}.`,
          );
        }}
        onCloseComplete={() => setEditTarget(null)}
      />
    </AppContentContainer>
  );
}
