// src/features/hr/components/employee-submenus/reimbursements/reimbursement-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { ReimbursementStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeReimbursementItem } from "@/features/hr/types/employee-submenus.type";

const REIMBURSEMENT_STATUS_MAP: Record<
  EmployeeReimbursementItem["status"],
  { label: string; colorPalette: string }
> = {
  approved: { label: "Dicairkan", colorPalette: "green" },
  rejected: { label: "Ditolak", colorPalette: "red" },
  pending: { label: "Menunggu", colorPalette: "orange" },
};

export const ReimbursementStatus = (props: ReimbursementStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = REIMBURSEMENT_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
