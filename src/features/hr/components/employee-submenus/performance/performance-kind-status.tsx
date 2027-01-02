// src/features/hr/components/employee-submenus/performance/performance-kind-status.tsx

import { StatusLabel } from "@/design-system/components/feedback/status-label/status-label";
import { getPerformanceMeta } from "@/features/hr/components/employee-submenus/performance/performance.utils";
import type { PerformanceKindStatusProps } from "@/features/hr/types/employee-submenu-items.type";

export const PerformanceKindStatus = (props: PerformanceKindStatusProps) => {
  // Props
  const { kind } = props;

  // Derived Values
  const meta = getPerformanceMeta(kind);

  return (
    <StatusLabel
      colorPalette={meta.colorPalette}
      variant={"icon"}
      icon={meta.icon}
    >
      {meta.label}
    </StatusLabel>
  );
};
