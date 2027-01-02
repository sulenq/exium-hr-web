// src/features/hr/components/employee-submenus/attendance/attendance-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { AttendanceStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeAttendanceDay } from "@/features/hr/types/employee-submenus.type";

const ATTENDANCE_STATUS_MAP: Record<
  EmployeeAttendanceDay["status"],
  { label: string; colorPalette: string }
> = {
  present: { label: "Hadir", colorPalette: "green" },
  late: { label: "Terlambat", colorPalette: "orange" },
  absent: { label: "Alpha", colorPalette: "red" },
  off: { label: "Libur", colorPalette: "neutral" },
};

export const AttendanceStatus = (props: AttendanceStatusProps) => {
  // Props
  const { status, label } = props;

  // Derived Values
  const meta = ATTENDANCE_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>
      {label ?? meta.label}
    </StatusLabel>
  );
};
