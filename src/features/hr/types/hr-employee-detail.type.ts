// src/features/hr/types/hr-employee-detail.type.ts

import type { Icon } from "@phosphor-icons/react";

export type HrEmployeeDetailPageProps = {
  employeeId: string;
};

export type HrEmployeeSummary = {
  id: string;
  nip: string;
  name: string;
  role: string;
  department: string;
  branch: string;
  status: string;
  colorPalette: string;
};

export type HrEmployeeSubmenuItem = {
  key: string;
  icon: Icon;
  colorPalette: string;
  title: string;
  description: string;
};

export type HrEmployeeDetailPanelProps = {
  employee: HrEmployeeSummary;
};

export type HrEmployeeSubmenuViewProps = {
  employee: HrEmployeeSummary;
  menu: HrEmployeeSubmenuItem;
};
