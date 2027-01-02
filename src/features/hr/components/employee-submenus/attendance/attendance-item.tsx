// src/features/hr/components/employee-submenus/attendance/attendance-item.tsx

import { AttendanceStatus } from "@/features/hr/components/employee-submenus/attendance/attendance-status";
import { EmployeeDetailSubmenuListItem } from "@/features/hr/components/employee-submenus/hr.employee-detail.submenu-shared";
import type { AttendanceItemProps } from "@/features/hr/types/employee-submenu-items.type";

export const AttendanceItem = (props: AttendanceItemProps) => {
  // Props
  const { log } = props;

  return (
    <EmployeeDetailSubmenuListItem
      title={log.dateLabel}
      meta={
        log.status === "off"
          ? "Hari libur terjadwal"
          : `${log.shift} • ${log.clockIn} – ${log.clockOut}`
      }
      right={<AttendanceStatus status={log.status} label={log.statusLabel} />}
    />
  );
};
