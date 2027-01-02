// src/features/hr/components/employee-submenus/performance/performance.utils.ts

import type { EmployeePerformanceItem } from "@/features/hr/types/employee-submenus.type";
import { MedalIcon, TrendUpIcon, WarningIcon } from "@phosphor-icons/react";

export function getPerformanceMeta(kind: EmployeePerformanceItem["kind"]) {
  if (kind === "warning") {
    return { label: "SP / Teguran", colorPalette: "red", icon: WarningIcon };
  }
  if (kind === "appreciation") {
    return { label: "Apresiasi", colorPalette: "green", icon: MedalIcon };
  }
  return { label: "Evaluasi", colorPalette: "blue", icon: TrendUpIcon };
}
