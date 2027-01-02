// src/features/hr/components/employee-submenus/loans/loan-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { LoanStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeLoanItem } from "@/features/hr/types/employee-submenus.type";

const LOAN_STATUS_MAP: Record<
  EmployeeLoanItem["status"],
  { label: string; colorPalette: string }
> = {
  paid: { label: "Lunas", colorPalette: "green" },
  active: { label: "Berjalan", colorPalette: "orange" },
};

export const LoanStatus = (props: LoanStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = LOAN_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
