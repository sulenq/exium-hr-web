// src/features/hr/components/employee-submenus/payroll/payroll-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { PayrollStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeePayrollHistoryItem } from "@/features/hr/types/employee-submenus.type";

const PAYROLL_STATUS_MAP: Record<
  EmployeePayrollHistoryItem["status"],
  { label: string; colorPalette: string }
> = {
  paid: { label: "Dibayar", colorPalette: "green" },
  processing: { label: "Diproses", colorPalette: "orange" },
};

export const PayrollStatus = (props: PayrollStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = PAYROLL_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
