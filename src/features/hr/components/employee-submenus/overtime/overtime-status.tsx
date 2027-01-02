// src/features/hr/components/employee-submenus/overtime/overtime-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { OvertimeStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeOvertimeItem } from "@/features/hr/types/employee-submenus.type";

const OVERTIME_STATUS_MAP: Record<
  EmployeeOvertimeItem["status"],
  { label: string; colorPalette: string }
> = {
  approved: { label: "Disetujui", colorPalette: "green" },
  rejected: { label: "Ditolak", colorPalette: "red" },
  pending: { label: "Menunggu", colorPalette: "orange" },
};

export const OvertimeStatus = (props: OvertimeStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = OVERTIME_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
