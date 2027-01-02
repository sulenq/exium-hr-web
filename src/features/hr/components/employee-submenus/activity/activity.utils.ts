// src/features/hr/components/employee-submenus/activity/activity.utils.ts

import type { EmployeeActivityItem } from "@/features/hr/types/employee-submenus.type";
import {
  CheckCircleIcon,
  CurrencyCircleDollarIcon,
  FilesIcon,
  UserIcon,
} from "@phosphor-icons/react";

export function getActivityMeta(category: EmployeeActivityItem["category"]) {
  if (category === "document") {
    return { label: "Dokumen", icon: FilesIcon, color: "orange" };
  }
  if (category === "approval") {
    return { label: "Approval", icon: CheckCircleIcon, color: "green" };
  }
  if (category === "payroll") {
    return { label: "Payroll", icon: CurrencyCircleDollarIcon, color: "blue" };
  }
  return { label: "Profil", icon: UserIcon, color: "neutral" };
}
