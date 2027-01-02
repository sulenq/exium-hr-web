// src/features/hr/components/employee-submenus/licenses/license-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { LicenseStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeLicenseItem } from "@/features/hr/types/employee-submenus.type";

const LICENSE_STATUS_MAP: Record<
  EmployeeLicenseItem["status"],
  { label: string; colorPalette: string }
> = {
  active: { label: "Aktif", colorPalette: "green" },
  expiring_soon: { label: "Segera Habis", colorPalette: "orange" },
  expired: { label: "Expired", colorPalette: "red" },
};

export const LicenseStatus = (props: LicenseStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = LICENSE_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
