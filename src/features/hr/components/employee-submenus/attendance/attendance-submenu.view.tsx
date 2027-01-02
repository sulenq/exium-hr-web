// src/features/hr/components/employee-submenus/attendance/attendance-submenu.view.tsx

import { Button } from "@/design-system/components/button/button/button";
import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { SegmentedProgress } from "@/design-system/components/feedback/segmented-progress/segmented-progress";
import { AppIcon } from "@/design-system/components/icon/app-icon/app-icon";
import {
  HStack,
  VStack,
} from "@/design-system/components/layout/flex-box/flex-box";
import { SimpleGrid } from "@/design-system/components/layout/grid/grid";
import { Badge } from "@/design-system/components/typography/badge/badge";
import { P } from "@/design-system/components/typography/p/p";
import { useThemeRadii } from "@/design-system/stores/theme-store";
import { CreateAttendanceCorrectionTrigger } from "@/features/hr/components/attendance/create-attendance-correction.trigger";
import { SubmenuHistoryModal } from "@/features/hr/components/employee-submenus/submenu-history.modal";
import {
  SubmenuListItem,
  SubmenuMetricTile,
  SubmenuPanelLayout,
  SubmenuSection,
} from "@/features/hr/components/employee-submenus/submenu-shared";
import type {
  AttendanceSubmenuViewProps,
  EmployeeAttendanceDay,
} from "@/features/hr/types/employee-submenus.type";
import { PlusIcon } from "@phosphor-icons/react";

const ATTENDANCE_COLUMNS: DataViewTableColumn<EmployeeAttendanceDay>[] = [
  {
    key: "dateLabel",
    th: "Tanggal",
    accessor: "dateLabel",
    sortable: true,
    width: "160px",
    cell: (row) => <P fontWeight={"medium"}>{row.dateLabel}</P>,
  },
  {
    key: "shift",
    th: "Shift",
    accessor: "shift",
    width: "140px",
  },
  {
    key: "clockIn",
    th: "Masuk",
    accessor: "clockIn",
    width: "100px",
  },
  {
    key: "clockOut",
    th: "Pulang",
    accessor: "clockOut",
    width: "100px",
  },
  {
    key: "status",
    th: "Status",
    accessor: "statusLabel",
    align: "start",
    width: "130px",
    cell: (row) => (
      <Badge
        variant={"subtle"}
        colorPalette={
          row.status === "present"
            ? "green"
            : row.status === "late"
              ? "orange"
              : row.status === "absent"
                ? "red"
                : "neutral"
        }
      >
        {row.statusLabel}
      </Badge>
    ),
  },
  {
    key: "note",
    th: "Catatan",
    accessor: "note",
    width: "minmax(180px, 1fr)",
  },
];

export const AttendanceSubmenuView = (props: AttendanceSubmenuViewProps) => {
  // Props
  const { employee, menu, data } = props;

  // Stores
  const radii = useThemeRadii();

  // Derived Values
  const rate =
    data.workDays > 0
      ? Math.round((data.presentDays / data.workDays) * 100)
      : 0;

  return (
    <SubmenuPanelLayout
      employee={employee}
      menu={menu}
      footer={
        <VStack gap={2} w={"full"}>
          <CreateAttendanceCorrectionTrigger
            modalKey={`emp-att-corr-create-${employee.id}`}
            defaultEmployeeId={employee.id}
            defaultEmployeeName={employee.name}
            lockEmployee={true}
          >
            <Button primary={true} w={"full"}>
              <AppIcon icon={PlusIcon} />
              {"Buat Koreksi / Anulir"}
            </Button>
          </CreateAttendanceCorrectionTrigger>

          <SubmenuHistoryModal
            modalKey={`emp-att-history-${employee.id}`}
            title={"Riwayat Kehadiran"}
            subtitle={employee.name}
            data={data.logs}
            columns={ATTENDANCE_COLUMNS}
            searchPlaceholder={"Cari tanggal, shift, status..."}
            searchAccessor={(row) =>
              `${row.dateLabel} ${row.shift} ${row.statusLabel} ${row.note ?? ""}`
            }
          >
            <Button variant={"outline"} w={"full"}>
              {"Lihat Semua Presensi"}
            </Button>
          </SubmenuHistoryModal>
        </VStack>
      }
    >
      <SubmenuSection title={"Tingkat Kehadiran Bulan Ini"}>
        <VStack gap={2} w={"full"}>
          <VStack
            gap={3}
            px={3}
            py={3}
            bg={"bg.subtle"}
            rounded={radii.component}
          >
            <HStack justify={"space-between"} align={"center"}>
              <P
                fontWeight={"semibold"}
              >{`${data.presentDays} / ${data.workDays} hari hadir`}</P>

              <Badge
                variant={"subtle"}
                colorPalette={rate >= 95 ? "green" : "orange"}
              >
                {`${rate}%`}
              </Badge>
            </HStack>

            <SegmentedProgress
              value={data.presentDays}
              max={data.workDays}
              colorPalette={rate >= 95 ? "green" : "orange"}
            />
          </VStack>

          <SimpleGrid columns={3} gap={2} w={"full"}>
            <SubmenuMetricTile
              label={"Hadir"}
              value={String(data.presentDays)}
              colorPalette={"green"}
            />

            <SubmenuMetricTile
              label={"Terlambat"}
              value={String(data.lateCount)}
              colorPalette={data.lateCount > 0 ? "orange" : undefined}
            />

            <SubmenuMetricTile
              label={"Alpha"}
              value={String(data.absentCount)}
              colorPalette={data.absentCount > 0 ? "red" : undefined}
            />
          </SimpleGrid>
        </VStack>
      </SubmenuSection>

      <SubmenuSection title={"Riwayat Kehadiran Terbaru"}>
        <VStack gap={2} w={"full"}>
          {data.logs.slice(0, 5).map((log) => (
            <SubmenuListItem
              key={log.id}
              title={log.dateLabel}
              meta={
                log.status === "off"
                  ? "Hari libur terjadwal"
                  : `${log.shift} • ${log.clockIn} – ${log.clockOut}`
              }
              right={
                <Badge
                  variant={"subtle"}
                  colorPalette={
                    log.status === "present"
                      ? "green"
                      : log.status === "late"
                        ? "orange"
                        : log.status === "absent"
                          ? "red"
                          : "neutral"
                  }
                >
                  {log.statusLabel}
                </Badge>
              }
            />
          ))}
        </VStack>
      </SubmenuSection>
    </SubmenuPanelLayout>
  );
};
