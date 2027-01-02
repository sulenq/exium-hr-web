// src/features/hr/components/employee-submenus/attendance/attendance.constants.tsx

import type { DataViewTableColumn } from "@/design-system/components/data-display/data-view/data-view-table.type";
import { P } from "@/design-system/components/typography/p/p";
import { AttendanceStatus } from "@/features/hr/components/employee-submenus/attendance/attendance-status";
import type { EmployeeAttendanceDay } from "@/features/hr/types/employee-submenus.type";

export const ATTENDANCE_COLUMNS: DataViewTableColumn<EmployeeAttendanceDay>[] =
  [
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
        <AttendanceStatus status={row.status} label={row.statusLabel} />
      ),
    },
    {
      key: "note",
      th: "Catatan",
      accessor: "note",
      width: "minmax(180px, 1fr)",
    },
  ];
