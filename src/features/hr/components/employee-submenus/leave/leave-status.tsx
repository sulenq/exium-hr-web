// src/features/hr/components/employee-submenus/leave/leave-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { LeaveStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeLeaveItem } from "@/features/hr/types/employee-submenus.type";

const LEAVE_STATUS_MAP: Record<
  EmployeeLeaveItem["status"],
  { label: string; colorPalette: string }
> = {
  approved: { label: "Disetujui", colorPalette: "green" },
  rejected: { label: "Ditolak", colorPalette: "red" },
  pending: { label: "Menunggu", colorPalette: "orange" },
};

export const LeaveStatus = (props: LeaveStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = LEAVE_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
