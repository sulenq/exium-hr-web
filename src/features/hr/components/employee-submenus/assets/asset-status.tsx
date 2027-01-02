// src/features/hr/components/employee-submenus/assets/asset-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import type { AssetStatusProps } from "@/features/hr/types/employee-submenu-items.type";
import type { EmployeeAssetItem } from "@/features/hr/types/employee-submenus.type";

const ASSET_STATUS_MAP: Record<
  EmployeeAssetItem["status"],
  { label: string; colorPalette: string }
> = {
  assigned: { label: "Dipegang", colorPalette: "blue" },
  returned: { label: "Kembali", colorPalette: "neutral" },
};

export const AssetStatus = (props: AssetStatusProps) => {
  // Props
  const { status } = props;

  // Derived Values
  const meta = ASSET_STATUS_MAP[status];

  return (
    <StatusLabel colorPalette={meta.colorPalette}>{meta.label}</StatusLabel>
  );
};
