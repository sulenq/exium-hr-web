// src/features/hr/pages/hr.schedules-roster.page.tsx

import {
  Button,
  IconButton,
} from "@/design-system/components/button/button/button";
import { DEFAULT_PAGE_SIZE_OPTIONS } from "@/design-system/components/data-display/data-view/data-view-page-size";
import { DataViewTable } from "@/design-system/components/data-display/data-view/data-view-table";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { Tabs } from "@/design-system/components/disclosure/tabs/tabs";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import { DateInput } from "@/design-system/components/input/date-input/date-input";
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
import { MasterTableShell } from "@/features/hr/components/master/master-table-shell";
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
} from "@phosphor-icons/react";
import { useMemo, useState } from "react";

const DEFAULT_PAGE_SIZE = DEFAULT_PAGE_SIZE_OPTIONS[0];

const SHIFT_COLOR_PALETTES = ["blue", "orange", "purple", "teal"] as const;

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
        width: "minmax(220px, 260px)",
        cell: (row) => (
          <VStack>
            <P fontWeight={"medium"} lineClamp={1}>
              {row.employeeName}
            </P>

            <P fontSize={"sm"} color={"fg.subtle"} lineClamp={1}>
              {`${row.nip} • ${row.department}`}
            </P>
          </VStack>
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
                editCellModal.open();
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
    [dateColumns, editCellModal, radii.component],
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
      />

      <VStack flex={1} gap={4}>
        <Tabs.Root
          defaultValue={"weekly"}
          variant={"line"}
          display={"flex"}
          flexDir={"column"}
          flex={1}
          w={"full"}
        >
          <Tabs.List gap={2}>
            <Tabs.Trigger value={"weekly"}>
              <HStack gap={2} align={"center"}>
                <AppIcon icon={UsersThreeIcon} />
                {"Penugasan Shift"}
              </HStack>
            </Tabs.Trigger>

            <Tabs.Trigger value={"daily"}>
              <HStack gap={2} align={"center"}>
                <AppIcon icon={CalendarBlankIcon} />
                {"Rekap Harian (1–31)"}
              </HStack>
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value={"weekly"} flex={1} pt={4}>
            <VStack flex={1} h={"full"} gap={4}>
              <MasterTableShell
                search={empSearch}
                onSearchChange={(v) => {
                  setEmpSearch(v);
                  setEmpPage(1);
                }}
                searchPlaceholder={"Cari nama, NIP, divisi, atau cabang..."}
                filters={
                  <HStack
                    gap={2}
                    align={"center"}
                    flexWrap={"wrap"}
                    flexShrink={0}
                  >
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
                      variant={"subtle"}
                      flexShrink={0}
                      onClick={() => {
                        setStartDate(getMondayIso());
                        setEmpPage(1);
                      }}
                    >
                      {"Minggu Ini"}
                    </Button>
                  </HStack>
                }
                isLoading={employeeRosterQuery.isLoading}
                isFetching={employeeRosterQuery.isFetching}
                isError={employeeRosterQuery.isError}
                onRetry={() => {
                  void employeeRosterQuery.refetch();
                }}
                page={empPage}
                pageSize={empPageSize}
                currentDataLength={employeeItems.length}
                totalData={
                  employeePagination?.totalItems ?? employeeItems.length
                }
                totalPage={employeePagination?.totalPages ?? 1}
                onPageChange={setEmpPage}
                onPageSizeChange={setEmpPageSize}
                emptyTitle={"Belum ada penugasan shift"}
                emptyDescription={
                  "Data penugasan shift per karyawan pada rentang tanggal ini belum tersedia."
                }
              >
                <DataViewTable.Root
                  data={employeeDataList.data}
                  columns={employeeDataList.columns}
                  withNumbering={false}
                >
                  <DataViewTable.Header />
                  <DataViewTable.Body />
                </DataViewTable.Root>
              </MasterTableShell>
            </VStack>
          </Tabs.Content>

          <Tabs.Content value={"daily"} flex={1} pt={4}>
            <VStack flex={1} h={"full"} gap={4}>
              <MasterTableShell
                search={summarySearch}
                onSearchChange={(v) => {
                  setSummarySearch(v);
                  setSummaryPage(1);
                }}
                searchPlaceholder={"Cari tanggal..."}
                isLoading={summaryRosterQuery.isLoading}
                isFetching={summaryRosterQuery.isFetching}
                isError={summaryRosterQuery.isError}
                onRetry={() => {
                  void summaryRosterQuery.refetch();
                }}
                page={summaryPage}
                pageSize={summaryPageSize}
                currentDataLength={summaryItems.length}
                totalData={summaryPagination?.totalItems ?? summaryItems.length}
                totalPage={summaryPagination?.totalPages ?? 1}
                onPageChange={setSummaryPage}
                onPageSizeChange={setSummaryPageSize}
                emptyTitle={"Belum ada data roster"}
                emptyDescription={
                  "Matriks jadwal 1–31 akan tampil setelah jadwal shift karyawan ditetapkan."
                }
              >
                <DataViewTable.Root
                  data={summaryDataList.data}
                  columns={summaryDataList.columns}
                >
                  <DataViewTable.Header />
                  <DataViewTable.Body />
                </DataViewTable.Root>
              </MasterTableShell>
            </VStack>
          </Tabs.Content>
        </Tabs.Root>
      </VStack>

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
